import React, { useState } from 'react';
import { Volume2, Mic, Check, ArrowLeft, ArrowRight, Play, Sparkles, Languages, PenTool } from 'lucide-react';
import { ReadingSentence, UserProgress, LanguageId } from '../types';
import { SENTENCES_DATA } from '../data/readingData';
import { speakText, playSuccessSound, startSpeechRecognition } from '../utils/speech';
import { markSentenceAsRead } from '../utils/storage';
import { getSentenceDisplay, PRONUNCIATION_LANGUAGES } from '../utils/transliteration';

interface SentenceReadingViewProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onBackToMap: () => void;
  onMarkStageComplete: () => void;
  onOpenWritingPad?: (sentence?: string) => void;
}

export const SentenceReadingView: React.FC<SentenceReadingViewProps> = ({
  progress,
  onUpdateProgress,
  onBackToMap,
  onMarkStageComplete,
  onOpenWritingPad,
}) => {
  const sentences = SENTENCES_DATA.filter((s) => s.language === progress.selectedLanguage);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceResult, setVoiceResult] = useState<string | null>(null);

  const currentSentence: ReadingSentence = sentences[currentIndex] || sentences[0] || {
    id: 'fallback-s',
    language: progress.selectedLanguage,
    nativeText: 'رب کا نام لو۔',
    romanText: 'Rab ka naam lo.',
    englishMeaning: 'Remember the name of Creator.',
    words: [
      { native: 'رب', roman: 'Rab' },
      { native: 'کا', roman: 'ka' },
      { native: 'نام', roman: 'naam' },
      { native: 'لو۔', roman: 'lo.' }
    ]
  };

  const activePronLang = progress.pronunciationLanguage || 'marathi';
  const sentenceDisplay = getSentenceDisplay(currentSentence, progress.selectedLanguage, activePronLang);
  const isRead = progress.readSentenceIds.includes(currentSentence.id);

  const handlePlayWord = async (wordText: string, idx: number) => {
    setActiveWordIndex(idx);
    await speakText(wordText, progress.selectedLanguage, 0.85);
    setActiveWordIndex(null);
  };

  const handlePlayFullSentence = async () => {
    setIsPlayingAudio(true);
    // Highlight word by word sequentially for visual tracking
    for (let i = 0; i < currentSentence.words.length; i++) {
      setActiveWordIndex(i);
      await speakText(currentSentence.words[i].native, progress.selectedLanguage, 0.75);
    }
    setActiveWordIndex(null);
    setIsPlayingAudio(false);
    handleMarkSentenceRead();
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
        handleMarkSentenceRead();
      },
      (err) => {
        setIsRecording(false);
        setVoiceResult(`Microphone finished (${err})`);
      }
    );
  };

  const handleMarkSentenceRead = () => {
    const updated = markSentenceAsRead(currentSentence.id);
    onUpdateProgress((prev) => ({
      ...prev,
      readSentenceIds: updated.readSentenceIds,
      totalWordsRead: updated.totalWordsRead
    }));
  };

  const sentenceFontClass = 
    progress.fontSize === 'extra_large' ? 'text-5xl md:text-7xl' :
    progress.fontSize === 'large' ? 'text-4xl md:text-6xl' : 'text-3xl md:text-5xl';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
          Back to Stages
        </button>

        <div className="text-center">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Level 5: Sentence Reading (सोपी वाक्ये / سادہ جملے)
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Sentence {currentIndex + 1} of {sentences.length}
          </h2>
        </div>

        <button
          onClick={onMarkStageComplete}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition"
        >
          <Check className="w-4 h-4 mr-1 rtl:ml-1" />
          Complete Stage
        </button>
      </div>

      {/* Quick Pronunciation Language Selector Strip */}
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

      {/* Main Interactive Sentence Card */}
      <div className="max-w-3xl mx-auto text-center py-4">
        
        <div className="relative bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-slate-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-8 md:p-12 border-2 border-emerald-500/30 shadow-lg mb-8">
          
          <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-6">
            Tap any word below to hear individual audio:
          </div>

          {/* Word-by-Word Interactive Sentence Renderer */}
          <div className={`flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-8 font-bold leading-[1.8] pt-2 pb-6 ${sentenceFontClass}`} dir={progress.selectedLanguage === 'urdu' ? 'rtl' : 'ltr'}>
            {currentSentence.words.map((w, idx) => {
              const isHighlighted = activeWordIndex === idx;

              return (
                <button
                  key={idx}
                  onClick={() => handlePlayWord(w.native, idx)}
                  className={`px-4 py-2 rounded-2xl transition duration-150 transform active:scale-95 leading-relaxed ${
                    isHighlighted
                      ? 'bg-emerald-600 text-white shadow-lg scale-110 ring-4 ring-emerald-300 dark:ring-emerald-800'
                      : 'hover:bg-emerald-100 dark:hover:bg-emerald-950 text-slate-900 dark:text-white bg-white/60 dark:bg-slate-800/60 shadow-xs'
                  }`}
                  title={`Tap to pronounce '${w.native}'`}
                >
                  {w.native}
                </button>
              );
            })}
          </div>

          {/* Pronunciation & Translation Box */}
          <div className="inline-block bg-white dark:bg-slate-800/90 rounded-2xl px-6 py-3.5 border border-amber-200 dark:border-amber-900/60 shadow-md">
            <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1 flex items-center justify-center space-x-1.5 rtl:space-x-reverse">
              <span>{sentenceDisplay.langConfig.flag}</span>
              <span>{sentenceDisplay.langConfig.pronLabel}</span>
            </div>
            <div className="text-xl md:text-2xl font-extrabold text-amber-900 dark:text-amber-200">
              {sentenceDisplay.pronunciation}
            </div>
            {sentenceDisplay.meaning && (
              <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1">
                <span className="text-slate-400 dark:text-slate-500 mr-1">{sentenceDisplay.langConfig.meaningLabel}</span>
                <span>"{sentenceDisplay.meaning}"</span>
              </div>
            )}
          </div>

        </div>

        {/* Full Sentence Audio & Voice Practice */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          <button
            onClick={handlePlayFullSentence}
            disabled={isPlayingAudio}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-base flex items-center space-x-2 rtl:space-x-reverse shadow-md shadow-emerald-600/20 transition"
          >
            <Play className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
            <span>Play Full Sentence Slow</span>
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
            <span>{isRecording ? 'Listening...' : 'Read Sentence (Mic)'}</span>
          </button>

          {onOpenWritingPad && (
            <button
              onClick={() => onOpenWritingPad(currentSentence.nativeText)}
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
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 animate-fadeIn mb-6">
            {voiceResult}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm disabled:opacity-40 transition flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
            Previous Sentence
          </button>

          <span className="text-xs font-bold text-slate-500">
            {currentIndex + 1} / {sentences.length}
          </span>

          <button
            onClick={() => setCurrentIndex((prev) => Math.min(sentences.length - 1, prev + 1))}
            disabled={currentIndex === sentences.length - 1}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm disabled:opacity-40 transition flex items-center shadow-sm"
          >
            Next Sentence
            <ArrowRight className="w-4 h-4 ml-1.5 rtl:mr-1.5 rtl:rotate-180" />
          </button>
        </div>

      </div>

    </div>
  );
};

