import React, { useState } from 'react';
import { Volume2, Mic, Check, ArrowLeft, ArrowRight, Sparkles, Languages, PenTool } from 'lucide-react';
import { LetterPhonics, UserProgress, LanguageId } from '../types';
import { LETTERS_DATA } from '../data/readingData';
import { speakText, playSuccessSound, startSpeechRecognition } from '../utils/speech';
import { getLetterDisplay, PRONUNCIATION_LANGUAGES } from '../utils/transliteration';

interface HurufPhonicsViewProps {
  progress: UserProgress;
  onBackToMap: () => void;
  onMarkStageComplete: () => void;
  onUpdateProgress?: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenWritingPad?: (letter?: string) => void;
}

export const HurufPhonicsView: React.FC<HurufPhonicsViewProps> = ({
  progress,
  onBackToMap,
  onMarkStageComplete,
  onUpdateProgress,
  onOpenWritingPad,
}) => {
  const letters = LETTERS_DATA.filter((l) => l.language === progress.selectedLanguage);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceResult, setVoiceResult] = useState<string | null>(null);

  const currentLetter = letters[currentIndex] || letters[0];
  const activePronLang = progress.pronunciationLanguage || 'marathi';
  const letterDisplay = getLetterDisplay(currentLetter, progress.selectedLanguage, activePronLang);

  const handlePlayLetterAudio = async (textToSpeak: string) => {
    setIsPlayingAudio(true);
    await speakText(textToSpeak, progress.selectedLanguage, 0.8);
    setIsPlayingAudio(false);
  };

  const handleRecordVoice = () => {
    if (isRecording) return;
    setIsRecording(true);
    setVoiceResult(null);

    startSpeechRecognition(
      progress.selectedLanguage,
      (transcript) => {
        setIsRecording(false);
        setVoiceResult(`Recognized: "${transcript}"`);
        playSuccessSound();
      },
      (err) => {
        setIsRecording(false);
        setVoiceResult(`Listening finished (${err})`);
      }
    );
  };

  const fontClass = 
    progress.fontSize === 'extra_large' ? 'text-8xl md:text-9xl' :
    progress.fontSize === 'large' ? 'text-7xl md:text-8xl' : 'text-6xl md:text-7xl';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* Top Bar Navigation */}
      <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 gap-2">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
          Back to Stages
        </button>

        <div className="text-center">
          <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Level 1: Phonics & Alphabet (मुळाक्षरे / حروف شناسی)
          </span>
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            Letter {currentIndex + 1} of {letters.length}: <span className="text-emerald-600 dark:text-emerald-400">{currentLetter.letterName}</span>
          </h2>
        </div>

        <button
          onClick={onMarkStageComplete}
          className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md transition"
        >
          <Check className="w-4 h-4 mr-1 rtl:ml-1" />
          Complete Level
        </button>
      </div>

      {/* Quick Pronunciation Language Selector Strip */}
      {onUpdateProgress && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 mb-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60">
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-bold text-amber-900 dark:text-amber-200">
            <Languages className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>उच्चार / تلفظ کی زبان (Pronunciation In):</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PRONUNCIATION_LANGUAGES) as LanguageId[]).map((pLang) => {
              const pCfg = PRONUNCIATION_LANGUAGES[pLang];
              const isSelected = activePronLang === pLang;
              return (
                <button
                  key={pLang}
                  onClick={() => onUpdateProgress((prev) => ({ ...prev, pronunciationLanguage: pLang }))}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition shadow-xs ${
                    isSelected
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-amber-200 dark:border-slate-700 hover:bg-amber-100/50'
                  }`}
                >
                  {pCfg.flag} {pCfg.badgeLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Colorful Quick-Select Letter Ribbon */}
      <div className="mb-6 overflow-x-auto pb-2">
        <div className="flex items-center space-x-2 rtl:space-x-reverse min-w-max" dir={progress.selectedLanguage === 'urdu' ? 'rtl' : 'ltr'}>
          {letters.map((l, idx) => {
            const isSelected = idx === currentIndex;
            const colors = [
              'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500', 
              'bg-indigo-500', 'bg-violet-500', 'bg-pink-500', 'bg-teal-500'
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <button
                key={l.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded-2xl text-lg font-black transition transform flex items-center justify-center shadow-sm ${
                  isSelected
                    ? `${colorClass} text-white scale-110 ring-4 ring-offset-2 ring-amber-400 dark:ring-amber-500`
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200'
                }`}
              >
                {l.letterNative}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Phonics Display Box */}
      <div className="max-w-3xl mx-auto text-center py-6 px-4">
        
        {/* Large Alphabet Letter Card */}
        <div className="relative bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-10 border-2 border-emerald-500/30 shadow-lg mb-8 flex flex-col items-center justify-center">
          
          {/* Main Native Letter with High Vertical Padding */}
          <div className={`font-bold text-emerald-800 dark:text-emerald-300 pt-4 pb-8 my-2 select-none leading-[1.8] ${fontClass}`}>
            {currentLetter.letterNative}
          </div>

          {/* Pronunciation & Sound Pill */}
          <div className="inline-flex flex-col items-center px-6 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-900/60 shadow-md mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1 flex items-center space-x-1.5 rtl:space-x-reverse">
              <span>{letterDisplay.langConfig.flag}</span>
              <span>{letterDisplay.langConfig.pronLabel}</span>
            </span>
            <div className="text-xl md:text-2xl font-extrabold text-amber-900 dark:text-amber-200">
              {letterDisplay.letterName}
            </div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-0.5">
              ध्वनी / Sound: <span className="font-bold text-emerald-600 dark:text-emerald-400">"{letterDisplay.sound}"</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tap speaker button below to hear clear teacher pronunciation
          </p>
        </div>

        {/* Audio Speaker & Speech Practice Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <button
            onClick={() => handlePlayLetterAudio(currentLetter.letterNative)}
            disabled={isPlayingAudio}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-base flex items-center space-x-2 rtl:space-x-reverse shadow-md shadow-emerald-600/20 transition"
          >
            <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
            <span>Listen Letter Sound</span>
          </button>

          <button
            onClick={handleRecordVoice}
            disabled={isRecording}
            className={`px-6 py-3 rounded-xl font-bold text-base flex items-center space-x-2 rtl:space-x-reverse shadow-md transition ${
              isRecording 
                ? 'bg-rose-600 text-white animate-pulse' 
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Mic className="w-5 h-5 text-rose-500" />
            <span>{isRecording ? 'Listening now...' : 'Say Sound (Mic)'}</span>
          </button>

          {onOpenWritingPad && (
            <button
              onClick={() => onOpenWritingPad(currentLetter.letterNative)}
              className="px-6 py-3 rounded-xl font-bold text-base flex items-center space-x-2 rtl:space-x-reverse shadow-md transition bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white active:scale-95"
            >
              <PenTool className="w-5 h-5" />
              <span>
                {progress.selectedLanguage === 'urdu' ? 'تختی پر لکھیں (Slate)' :
                 progress.selectedLanguage === 'marathi' ? 'पाटीवर लिहा (Slate)' :
                 progress.selectedLanguage === 'hindi' ? 'स्लेट पर लिखें (Slate)' : 'Write on Slate'}
              </span>
            </button>
          )}
        </div>

        {voiceResult && (
          <div className="mb-6 p-3 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-200 text-xs font-semibold border border-teal-200 dark:border-teal-800 animate-fadeIn">
            {voiceResult}
          </div>
        )}

        {/* Example Word Card with Multi-language Pronunciation */}
        <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-left rtl:text-right">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Example Word for '{letterDisplay.letterName}':
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1 leading-relaxed">
                {currentLetter.exampleWordNative}
              </div>
              <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="font-bold">{letterDisplay.exampleWordPron}</span> • <span className="text-slate-600 dark:text-slate-300 font-normal">{letterDisplay.exampleMeaning}</span>
              </div>
            </div>

            <button
              onClick={() => handlePlayLetterAudio(currentLetter.exampleWordNative)}
              className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-200 transition"
              title="Play Example Word Sound"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Next & Previous Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm disabled:opacity-40 transition flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
            Previous Letter
          </button>

          <span className="text-xs font-bold text-slate-500">
            {currentIndex + 1} / {letters.length}
          </span>

          <button
            onClick={() => setCurrentIndex((prev) => Math.min(letters.length - 1, prev + 1))}
            disabled={currentIndex === letters.length - 1}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm disabled:opacity-40 transition flex items-center shadow-sm"
          >
            Next Letter
            <ArrowRight className="w-4 h-4 ml-1.5 rtl:mr-1.5 rtl:rotate-180" />
          </button>
        </div>

      </div>

    </div>
  );
};

