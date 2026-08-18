import React, { useState } from 'react';
import { Volume2, Mic, Check, ArrowLeft, ArrowRight, Sparkles, Grid, LayoutList, Languages, PenTool } from 'lucide-react';
import { ReadingWord, ReadingStageId, UserProgress, LanguageId } from '../types';
import { WORDS_DATA } from '../data/readingData';
import { speakText, playSuccessSound, startSpeechRecognition } from '../utils/speech';
import { markWordAsRead } from '../utils/storage';
import { getWordDisplay, PRONUNCIATION_LANGUAGES } from '../utils/transliteration';

interface WordReadingPracticeProps {
  stageId: 'do_hurufi' | 'teen_hurufi' | 'char_hurufi';
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onBackToMap: () => void;
  onOpenWritingPad?: (word?: string) => void;
}

export const WordReadingPractice: React.FC<WordReadingPracticeProps> = ({
  stageId,
  progress,
  onUpdateProgress,
  onBackToMap,
  onOpenWritingPad,
}) => {
  const filteredWords = WORDS_DATA.filter(
    (w) => w.language === progress.selectedLanguage && w.stage === stageId
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'card' | 'grid'>('card');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);

  const stageTitle = 
    stageId === 'do_hurufi' ? 'دو حرفی الفاظ (2-Letter Words)' :
    stageId === 'teen_hurufi' ? 'تین حرفی الفاظ (3-Letter Words)' : 'چار حرفی الفاظ (4-Letter Words)';

  const currentWord: ReadingWord = filteredWords[currentIndex] || filteredWords[0] || {
    id: 'fallback',
    language: progress.selectedLanguage,
    stage: stageId,
    native: stageId === 'do_hurufi' ? 'اب' : 'سبق',
    roman: 'Ab',
    englishMeaning: 'Now',
    breakdown: ['ا', 'ب'],
    breakdownRoman: ['Alif', 'Bay']
  };

  const isWordRead = progress.readWordIds.includes(currentWord.id);
  const activePronLang = progress.pronunciationLanguage || 'marathi';
  const wordDisplay = getWordDisplay(currentWord, progress.selectedLanguage, activePronLang);

  const handlePlayWordSound = async (text: string) => {
    setIsPlayingAudio(true);
    await speakText(text, progress.selectedLanguage, 0.75); // Slightly slower for primary school learners
    setIsPlayingAudio(false);
  };

  const handlePlayLetterSound = async (letter: string) => {
    await speakText(letter, progress.selectedLanguage, 0.9);
  };

  const handleRecordVoice = () => {
    if (isRecording) return;
    setIsRecording(true);
    setVoiceFeedback(null);

    startSpeechRecognition(
      progress.selectedLanguage,
      (transcript) => {
        setIsRecording(false);
        setVoiceFeedback(`You read: "${transcript}"`);
        playSuccessSound();
        handleMarkAsRead();
      },
      (err) => {
        setIsRecording(false);
        setVoiceFeedback(`Microphone finished (${err})`);
      }
    );
  };

  const handleMarkAsRead = () => {
    const updated = markWordAsRead(currentWord.id);
    onUpdateProgress((prev) => ({
      ...prev,
      readWordIds: updated.readWordIds,
      totalWordsRead: updated.totalWordsRead
    }));
  };

  const fontClass = 
    progress.fontSize === 'extra_large' ? 'text-8xl md:text-9xl' :
    progress.fontSize === 'large' ? 'text-7xl md:text-8xl' : 'text-6xl md:text-7xl';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
          Back to Progression Map
        </button>

        <div className="text-center">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            {stageTitle}
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Word {currentIndex + 1} of {filteredWords.length}
          </h2>
        </div>

        {/* View Toggle (Single Card vs Classroom Grid) */}
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('card')}
            className={`p-1.5 rounded-lg text-xs font-bold transition ${viewMode === 'card' ? 'bg-white dark:bg-slate-700 shadow-sm text-emerald-600' : 'text-slate-500'}`}
            title="Single Focused Card View"
          >
            <LayoutList className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg text-xs font-bold transition ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm text-emerald-600' : 'text-slate-500'}`}
            title="Classroom Grid View"
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>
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

      {viewMode === 'card' ? (
        /* SINGLE CARD FOCUSED VIEW */
        <div className="max-w-3xl mx-auto text-center py-2">
          
          {/* Main Word Display Card */}
          <div className="relative bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-slate-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-8 md:p-12 border-2 border-emerald-500/30 shadow-xl mb-6">
            
            {/* Mark as Read Badge */}
            <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto">
              <button
                onClick={handleMarkAsRead}
                className={`px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 rtl:space-x-reverse transition ${
                  isWordRead
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isWordRead ? 'Read Mastered' : 'Mark Read'}</span>
              </button>
            </div>

            {/* Native Word Display with Generous Vertical Space for Nuqtas/Dots */}
            <div className={`font-bold text-slate-900 dark:text-white select-none leading-[1.8] pt-2 pb-6 my-2 ${fontClass}`}>
              {currentWord.native}
            </div>

            {/* Pronunciation & Meaning Box (Distinctive & High Separation) */}
            <div className="inline-block bg-white dark:bg-slate-800/90 rounded-2xl px-6 py-3.5 border border-amber-200 dark:border-amber-900/60 shadow-md mb-6">
              <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1 flex items-center justify-center space-x-1.5 rtl:space-x-reverse">
                <span>{wordDisplay.langConfig.flag}</span>
                <span>{wordDisplay.langConfig.pronLabel}</span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-amber-900 dark:text-amber-200">
                {wordDisplay.pronunciation}
              </div>
              {wordDisplay.meaning && (
                <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1">
                  <span className="text-slate-400 dark:text-slate-500 mr-1">{wordDisplay.langConfig.meaningLabel}</span>
                  <span>{wordDisplay.meaning}</span>
                </div>
              )}
            </div>

            {/* Interactive Phonics Letter Breakdown (Hafz / Spelling) */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                {wordDisplay.langConfig.breakdownLabel}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3" dir={progress.selectedLanguage === 'urdu' ? 'rtl' : 'ltr'}>
                {currentWord.breakdown.map((letter, idx) => {
                  const colors = [
                    'bg-rose-500 text-white border-rose-600',
                    'bg-amber-500 text-white border-amber-600',
                    'bg-emerald-500 text-white border-emerald-600',
                    'bg-sky-500 text-white border-sky-600',
                    'bg-indigo-500 text-white border-indigo-600',
                    'bg-pink-500 text-white border-pink-600'
                  ];
                  const colorClass = colors[idx % colors.length];
                  const letterPronLabel = wordDisplay.breakdownLabels[idx] || letter;

                  return (
                    <button
                      key={idx}
                      onClick={() => handlePlayLetterSound(letter)}
                      className={`group px-4 py-2.5 rounded-2xl ${colorClass} hover:opacity-90 shadow-md transition transform active:scale-95 flex items-center space-x-2 rtl:space-x-reverse font-black`}
                      title={`Click to hear sound of letter '${letter}'`}
                    >
                      <span className="text-2xl">{letter}</span>
                      <span className="text-xs font-bold opacity-90">
                        ({letterPronLabel})
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-2">
                Tap any letter box above to hear its individual phonics sound!
              </p>
            </div>

          </div>

          {/* Controls: Sound & Mic & Slate */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <button
              onClick={() => handlePlayWordSound(currentWord.native)}
              disabled={isPlayingAudio}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-base flex items-center space-x-2 rtl:space-x-reverse shadow-md shadow-emerald-600/20 transition"
            >
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
              <span>Read Word Aloud</span>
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
              <span>{isRecording ? 'Listening...' : 'Read Into Mic'}</span>
            </button>

            {onOpenWritingPad && (
              <button
                onClick={() => onOpenWritingPad(currentWord.native)}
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

          {voiceFeedback && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 animate-fadeIn mb-6">
              {voiceFeedback}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm disabled:opacity-40 transition flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
              Previous Word
            </button>

            <span className="text-xs font-bold text-slate-500">
              {currentIndex + 1} / {filteredWords.length}
            </span>

            <button
              onClick={() => setCurrentIndex((prev) => Math.min(filteredWords.length - 1, prev + 1))}
              disabled={currentIndex === filteredWords.length - 1}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm disabled:opacity-40 transition flex items-center shadow-sm"
            >
              Next Word
              <ArrowRight className="w-4 h-4 ml-1.5 rtl:mr-1.5 rtl:rotate-180" />
            </button>
          </div>

        </div>
      ) : (
        /* CLASSROOM GRID VIEW */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-4">
          {filteredWords.map((word, idx) => {
            const wDisp = getWordDisplay(word, progress.selectedLanguage, activePronLang);
            return (
              <div
                key={word.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setViewMode('card');
                }}
                className="group p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-center cursor-pointer transition shadow-sm"
              >
                <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2 leading-relaxed">
                  {word.native}
                </div>
                <div className="text-sm font-bold text-amber-700 dark:text-amber-400">
                  {wDisp.pronunciation}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {wDisp.meaning}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

