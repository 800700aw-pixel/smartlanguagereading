import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Award,
  Layers,
  Search,
  PenTool,
  Printer,
  RotateCcw,
  Check,
  Star,
  Languages
} from 'lucide-react';
import { UserProgress, GulzarLesson, GulzarSectionId, LanguageId } from '../types';
import { GULZAR_SECTIONS, GULZAR_LESSONS } from '../data/gulzarUrduData';
import { speakText, playSuccessSound } from '../utils/speech';
import { PRONUNCIATION_LANGUAGES, WORD_PRONUNCIATIONS, LETTER_PRONUNCIATIONS } from '../utils/transliteration';

interface GulzarUrduViewProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenWritingPad: (customText?: string) => void;
}

export function GulzarUrduView({
  progress,
  onUpdateProgress,
  onOpenWritingPad
}: GulzarUrduViewProps) {
  const [selectedSection, setSelectedSection] = useState<GulzarSectionId | 'all'>('all');
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetailMode, setIsDetailMode] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [studentName, setStudentName] = useState('طالب علم');

  const activePronLang = progress.pronunciationLanguage || 'marathi';
  const pronConfig = PRONUNCIATION_LANGUAGES[activePronLang] || PRONUNCIATION_LANGUAGES.marathi;

  const completedLessonNumbers = progress.gulzarCompletedLessons || [];

  const filteredLessons = GULZAR_LESSONS.filter((lesson) => {
    const matchesSection = selectedSection === 'all' || lesson.sectionId === selectedSection;
    const matchesSearch =
      lesson.titleUrdu.includes(searchQuery) ||
      lesson.titleEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.lessonNumber.toString() === searchQuery;
    return matchesSection && matchesSearch;
  });

  const currentLesson = GULZAR_LESSONS[activeLessonIndex] || GULZAR_LESSONS[0];
  const isCurrentCompleted = completedLessonNumbers.includes(currentLesson.lessonNumber);

  const handlePlayAudio = (text: string) => {
    speakText(text, 'urdu');
  };

  const handleToggleCompleteLesson = (lessonNum: number) => {
    onUpdateProgress((prev) => {
      const current = prev.gulzarCompletedLessons || [];
      const updated = current.includes(lessonNum)
        ? current.filter((id) => id !== lessonNum)
        : [...current, lessonNum];
      playSuccessSound();
      return {
        ...prev,
        gulzarCompletedLessons: updated,
        totalWordsRead: prev.totalWordsRead + 10
      };
    });
  };

  const handleSelectLesson = (index: number) => {
    setActiveLessonIndex(index);
    setIsDetailMode(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextLesson = () => {
    if (activeLessonIndex < GULZAR_LESSONS.length - 1) {
      setActiveLessonIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevLesson = () => {
    if (activeLessonIndex > 0) {
      setActiveLessonIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6 transition-colors duration-200" dir="rtl">
      
      {/* Top Banner: Noor-e-Urdu Special Edition */}
      <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-r from-emerald-800 via-teal-900 to-indigo-950 text-white shadow-xl relative overflow-hidden border-2 border-amber-400/30">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-amber-400 text-amber-950 shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                کتابی نصاب (School Qaida & Reader)
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-200 border border-white/10">
                ۶۰ منظم اسباق (60 Lessons)
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight flex items-center gap-3">
              <span>نورِ اردو (Noor-e-Urdu)</span>
              <BookOpen className="w-8 h-8 text-amber-400 hidden sm:inline-block" />
            </h1>
          </div>

          {/* Stats & Certificate Trigger */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col items-center justify-center min-w-[200px] text-center gap-2">
            <div className="text-xs font-bold text-amber-200">تکمیل شدہ اسباق</div>
            <div className="text-3xl font-black text-white">
              {completedLessonNumbers.length} <span className="text-sm font-bold text-slate-300">/ {GULZAR_LESSONS.length}</span>
            </div>
            <button
              onClick={() => setShowCertificateModal(true)}
              className="mt-1 w-full py-2 px-3 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-amber-950 rounded-xl text-xs font-black shadow-md transition flex items-center justify-center gap-1.5"
            >
              <Award className="w-4 h-4 text-amber-950" />
              <span>سند / تصدیق نامہ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sections Filter & Controls Bar */}
      {!isDetailMode && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          
          {/* Quick Pronunciation Language Selector Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60">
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

          {/* Search Box & Summary */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="سبق تلاش کریں (مثلاً: الف، زبر، واؤ، بازار)..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
            </div>

            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              دستیاب اسباق: <span className="text-emerald-600 font-extrabold">{filteredLessons.length}</span>
            </div>
          </div>

          {/* Section Pills */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedSection('all')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
                selectedSection === 'all'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>تمام اسباق (All)</span>
            </button>

            {GULZAR_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id as GulzarSectionId)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
                  selectedSection === sec.id
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{sec.icon}</span>
                <span>{sec.titleUrdu}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* VIEW MODE: List / Grid of Lessons */}
      {!isDetailMode ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLessons.map((lesson) => {
            const isCompleted = completedLessonNumbers.includes(lesson.lessonNumber);
            const globalIndex = GULZAR_LESSONS.findIndex((l) => l.lessonNumber === lesson.lessonNumber);

            return (
              <div
                key={lesson.lessonNumber}
                onClick={() => handleSelectLesson(globalIndex)}
                className={`p-5 rounded-3xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between hover:scale-[1.02] shadow-sm hover:shadow-md ${
                  isCompleted
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      صفحہ {lesson.pageNumber}
                    </span>

                    {isCompleted ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        مکمل
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-slate-400">
                        {lesson.sectionNameUrdu}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1.5 leading-snug">
                    {lesson.titleUrdu}
                  </h3>

                  <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-3">
                    {lesson.titleEnglish}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {lesson.instructionUrdu}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-black text-emerald-600 dark:text-emerald-400">
                  <span>سبق پڑھیں اور مشق کریں</span>
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* DETAIL VIEW: Interactive Lesson Study View */
        <div className="space-y-6">
          
          {/* Back Bar and Lesson Navigation */}
          <div className="flex flex-wrap items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm gap-3">
            <button
              onClick={() => setIsDetailMode(false)}
              className="px-4 py-2 rounded-xl text-xs font-black bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition"
            >
              <ArrowRight className="w-4 h-4" />
              <span>تمام اسباق کی فہرست (Back)</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevLesson}
                disabled={activeLessonIndex === 0}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 disabled:opacity-40 hover:bg-slate-200 text-slate-800 dark:text-slate-200 flex items-center gap-1"
              >
                <span>پچھلا سبق</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <span className="text-xs font-black text-slate-600 dark:text-slate-300 px-2">
                {activeLessonIndex + 1} / {GULZAR_LESSONS.length}
              </span>

              <button
                onClick={handleNextLesson}
                disabled={activeLessonIndex === GULZAR_LESSONS.length - 1}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 disabled:opacity-40 hover:bg-slate-200 text-slate-800 dark:text-slate-200 flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>اگلا سبق</span>
              </button>
            </div>

            <button
              onClick={() => handleToggleCompleteLesson(currentLesson.lessonNumber)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 shadow-sm ${
                isCurrentCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-95'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCurrentCompleted ? 'سبق مکمل ہے ✓' : 'سبق مکمل مارک کریں'}</span>
            </button>
          </div>

          {/* Lesson Main Canvas Box */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-slate-200 dark:border-slate-800 shadow-md space-y-8">
            
            {/* Quick Pronunciation Language Selector Strip inside Lesson */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60">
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

            {/* Header / Title */}
            <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-800 space-y-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                گلزارِ اردو • صفحہ {currentLesson.pageNumber}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white pt-2">
                {currentLesson.titleUrdu}
              </h2>
              <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                {currentLesson.titleEnglish}
              </p>

              {currentLesson.ruleExplanationUrdu && (
                <div className="mt-4 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-bold leading-relaxed max-w-2xl mx-auto">
                  💡 {currentLesson.ruleExplanationUrdu}
                </div>
              )}
            </div>

            {/* Content Rendering based on contentType */}

            {/* 1. Letters Grid (سبق ۱، ۲، ۷) */}
            {currentLesson.letters && (
              <div className="space-y-6">
                <div className="text-center text-xs font-extrabold text-slate-500 dark:text-slate-400">
                  کسی بھی حرف پر کلک کر کے اس کی درست آواز سنیں:
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-3">
                  {currentLesson.letters.map((letter, idx) => {
                    const colors = [
                      'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500',
                      'bg-indigo-500', 'bg-violet-500', 'bg-pink-500', 'bg-teal-500'
                    ];
                    const colorClass = colors[idx % colors.length];
                    const letterEntry = LETTER_PRONUNCIATIONS[letter];
                    const pron = letterEntry?.sound?.[activePronLang] || letterEntry?.name?.[activePronLang] || '';

                    return (
                      <button
                        key={idx}
                        onClick={() => handlePlayAudio(letter)}
                        className={`h-20 rounded-2xl ${colorClass} text-white font-black text-3xl flex flex-col items-center justify-center shadow-md hover:scale-105 active:scale-95 transition transform pt-1 pb-1`}
                        title={`Click to hear '${letter}'`}
                      >
                        <span className="leading-tight">{letter}</span>
                        {pron && (
                          <span className="text-[10px] font-bold opacity-90 tracking-tight">
                            {pron}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Random Practice (بے ترتیب مشق) */}
                {currentLesson.randomPracticeLetters && (
                  <div className="mt-8 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span>بے ترتیب مشق (Random Recognition Drill)</span>
                      </h4>
                      <span className="text-[11px] text-slate-400 font-semibold">بغیر دیکھے جلدی سے پہچانیں</span>
                    </div>
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2.5">
                      {currentLesson.randomPracticeLetters.map((l, i) => (
                        <button
                          key={i}
                          onClick={() => handlePlayAudio(l)}
                          className="h-12 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-amber-400 font-black text-2xl text-slate-900 dark:text-white shadow-xs hover:bg-amber-50 dark:hover:bg-amber-950 transition"
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. Illustrated Alphabet Examples (سبق ۳، ۴، ۵) */}
            {currentLesson.alphabetExamples && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentLesson.alphabetExamples.map((item, idx) => {
                  const itemPron = WORD_PRONUNCIATIONS[item.word]?.pronunciation?.[activePronLang] || item.roman;
                  const itemMeaning = WORD_PRONUNCIATIONS[item.word]?.meaning?.[activePronLang] || item.meaning;

                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 flex flex-col justify-between hover:border-emerald-400 transition"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-3xl font-black flex items-center justify-center shadow-md">
                          {item.letter}
                        </div>

                        <button
                          onClick={() => handlePlayAudio(item.word)}
                          className="p-2 rounded-xl bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm hover:bg-emerald-50"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="text-2xl font-black text-slate-900 dark:text-white">
                          {item.word}
                        </div>
                        <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                          {itemPron} {itemMeaning ? `• ${itemMeaning}` : ''}
                        </div>
                      </div>

                      {item.extraWords && item.extraWords.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700/60">
                          <div className="text-[11px] font-bold text-slate-400 mb-1.5">مزید الفاظ:</div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.extraWords.map((ew, i) => (
                              <button
                                key={i}
                                onClick={() => handlePlayAudio(ew)}
                                className="px-2.5 py-1 rounded-lg text-xs font-black bg-white dark:bg-slate-700 hover:bg-emerald-100 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
                              >
                                {ew}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* 3. Word Groups (سبق ۶، ۱۰، ۱۴ وغیرہ) */}
            {currentLesson.wordGroups && (
              <div className="space-y-6">
                {currentLesson.wordGroups.map((group, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                    <h4 className="text-base font-black text-emerald-700 dark:text-emerald-300 mb-4 pb-2 border-b border-slate-200 dark:border-slate-700">
                      {group.title}
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {group.words.map((w, i) => {
                        const wordPron = WORD_PRONUNCIATIONS[w.text]?.pronunciation?.[activePronLang];
                        return (
                          <button
                            key={i}
                            onClick={() => handlePlayAudio(w.text)}
                            className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 border-2 border-slate-200 dark:border-slate-700 hover:border-emerald-400 font-black text-xl text-slate-900 dark:text-white shadow-xs transition transform active:scale-95 flex items-center gap-2"
                          >
                            <span>{w.text}</span>
                            {wordPron && (
                              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                                ({wordPron})
                              </span>
                            )}
                            {w.meaning && (
                              <span className="text-[10px] font-bold text-slate-400">
                                ({w.meaning})
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4. Words Grid (سبق ۸، ۹، ۱۱، ۱۲، ۱۶، ۱۷، ۱۸، ۲۰، ۲۱، ۲۲ وغیرہ) */}
            {currentLesson.words && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">
                    کل الفاظ: {currentLesson.words.length}
                  </span>
                  <button
                    onClick={() => onOpenWritingPad(currentLesson.words?.[0]?.text)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 hover:bg-amber-200 flex items-center gap-1"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>تختی پر لکھیں (Write on Slate)</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {currentLesson.words.map((w, idx) => {
                    const wordPron = WORD_PRONUNCIATIONS[w.text]?.pronunciation?.[activePronLang] || w.roman;
                    const wordMeaning = WORD_PRONUNCIATIONS[w.text]?.meaning?.[activePronLang] || w.meaning;

                    return (
                      <button
                        key={idx}
                        onClick={() => handlePlayAudio(w.text)}
                        className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 border-2 border-slate-200 dark:border-slate-700 hover:border-emerald-500 shadow-sm transition transform active:scale-95 text-center flex flex-col items-center justify-center gap-1 group"
                      >
                        <span className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-emerald-600">
                          {w.text}
                        </span>
                        {wordPron && (
                          <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                            {wordPron}
                          </span>
                        )}
                        {wordMeaning && (
                          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                            {wordMeaning}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. Sentences (سبق ۱۳، ۱۵، ۱۹، ۳۵، ۳۸ وغیرہ) */}
            {currentLesson.sentences && (
              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-100 dark:border-slate-800">
                  مشقی جملے (Rhythmic Sentence Practice):
                </h4>

                <div className="space-y-3">
                  {currentLesson.sentences.map((sent, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-emerald-400 transition"
                    >
                      <div className="space-y-1">
                        <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-relaxed">
                          {sent.text}
                        </div>
                        {sent.roman && (
                          <div className="text-xs font-semibold text-slate-400">
                            {sent.roman}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          onClick={() => handlePlayAudio(sent.text)}
                          className="p-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition"
                          title="آواز سنیں"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOpenWritingPad(sent.text)}
                          className="p-2.5 rounded-xl bg-amber-500 text-white hover:bg-amber-600 shadow-sm transition"
                          title="تختی پر لکھیں"
                        >
                          <PenTool className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Poems / Nazm (سبق ۲۴، ۳۲، ۳۳، ۳۷، ۵۹، ۶۰) */}
            {currentLesson.poemStanzas && (
              <div className="space-y-6">
                {currentLesson.poemStanzas.map((stanza, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-gradient-to-br from-amber-50/70 via-rose-50/40 to-indigo-50/40 dark:from-slate-800/80 dark:to-slate-800/40 border-2 border-amber-200 dark:border-amber-800/50 space-y-4 text-center"
                  >
                    {stanza.title && (
                      <h4 className="text-lg font-black text-amber-800 dark:text-amber-300 pb-2 border-b border-amber-200/60 dark:border-amber-800/50">
                        {stanza.title}
                      </h4>
                    )}

                    <div className="space-y-3 py-2">
                      {stanza.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          onClick={() => handlePlayAudio(line)}
                          className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition py-1"
                        >
                          {line}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePlayAudio(stanza.lines.join(' . '))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:from-emerald-700"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>مکمل نظم سنیں</span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* 7. Stories / Essays (سبق ۵۱ تا ۵۸) */}
            {currentLesson.storyParagraphs && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {currentLesson.storyParagraphs.map((para, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200 leading-loose flex items-start justify-between gap-4"
                    >
                      <span>{para}</span>
                      <button
                        onClick={() => handlePlayAudio(para)}
                        className="p-2 rounded-xl bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-xs hover:bg-emerald-50 shrink-0 mt-1"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-2">
                  <button
                    onClick={() => handlePlayAudio(currentLesson.storyParagraphs?.join(' ') || '')}
                    className="px-6 py-3 rounded-2xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:from-emerald-700 transition flex items-center gap-2 mx-auto"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>مکمل مضمون سنیں (Listen Complete Essay)</span>
                  </button>
                </div>
              </div>
            )}

            {/* Exercise Practice Words Footer (If available) */}
            {currentLesson.exercisePracticeWords && (
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs font-black text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>مشقی ذخیرہ الفاظ (Vocabulary Bank):</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentLesson.exercisePracticeWords.map((pw, i) => (
                    <button
                      key={i}
                      onClick={() => handlePlayAudio(pw)}
                      className="px-3.5 py-1.5 rounded-xl text-sm font-black bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 transition"
                    >
                      {pw}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Graduation Certificate Modal (تصدیق نامہ) */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full border-4 border-amber-400 shadow-2xl space-y-6 text-center relative overflow-hidden">
            
            {/* Corner Badges */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="text-xs font-black text-amber-600">SmartLanguage • نورِ اردو</div>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-slate-200"
              >
                ✕ بند کریں
              </button>
            </div>

            {/* Certificate Body */}
            <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border-2 border-dashed border-amber-400 space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Award className="w-8 h-8 text-amber-500" />
                <h3 className="text-2xl font-black text-amber-900 dark:text-amber-300">
                  تصدیق نامہ (Certificate of Completion)
                </h3>
              </div>

              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
                تصدیق کی جاتی ہے کہ <span className="underline font-black text-emerald-600 dark:text-emerald-400 text-base">{studentName}</span> نے کتاب <span className="font-black">"نورِ اردو"</span> کے ۶۰ اسباق کو خوش اسلوبی سے مکمل کر لیا ہے۔ ادارہ طالب علم اور اس کے والدین کو مبارکباد پیش کرتا ہے۔
              </p>

              {/* Student Name Input */}
              <div className="pt-2 max-w-xs mx-auto">
                <label className="text-[11px] font-bold text-slate-500 block mb-1">
                  طالب علم کا نام درج کریں:
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full text-center py-2 px-3 rounded-xl border border-amber-300 bg-white dark:bg-slate-800 text-sm font-black text-slate-900 dark:text-white"
                  placeholder="طالب علم کا نام"
                />
              </div>

              {/* Signatures */}
              <div className="pt-6 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 border-t border-amber-200/60 dark:border-amber-800/60">
                <div>
                  <div className="font-black text-slate-800 dark:text-slate-200">عبدالواجد عبدالمقیت</div>
                  <div className="text-[10px] text-slate-400">ناشر و مصنف (9271537433)</div>
                </div>
                <div>
                  <div className="font-black text-slate-800 dark:text-slate-200">دستخط صدر مدرس</div>
                  <div className="text-[10px] text-slate-400">تاریخ: {new Date().toLocaleDateString('ur-PK')}</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>پرنٹ کریں (Print)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
