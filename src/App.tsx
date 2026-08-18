import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LanguageEntryDashboard } from './components/LanguageEntryDashboard';
import { ReadingStageMap } from './components/ReadingStageMap';
import { HurufPhonicsView } from './components/HurufPhonicsView';
import { WordReadingPractice } from './components/WordReadingPractice';
import { SentenceReadingView } from './components/SentenceReadingView';
import { StoryReadingView } from './components/StoryReadingView';
import { WritingPracticePad } from './components/WritingPracticePad';
import { GulzarUrduView } from './components/GulzarUrduView';
import { MarathiBarakhadiView } from './components/MarathiBarakhadiView';
import { HindiBarakhadiView } from './components/HindiBarakhadiView';
import { EnglishPhonicsView } from './components/EnglishPhonicsView';
import { EducationalGamesHub } from './components/EducationalGamesHub';
import { TeacherAssessmentModal } from './components/TeacherAssessmentModal';
import { OfflineManagerModal } from './components/OfflineManagerModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { UserProgress, ReadingStageId, LanguageId } from './types';
import { getUserProgress, saveUserProgress } from './utils/storage';
import { fontMap } from './data/readingStages';
import { LANGUAGES } from './data/languages';
import { GraduationCap, BookOpen, PenTool, Library, ArrowLeft, Gamepad2 } from 'lucide-react';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(getUserProgress);
  const [viewMode, setViewMode] = useState<'dashboard' | 'map' | 'gulzar' | 'barakhadi' | 'lesson' | 'writing' | 'games'>('dashboard');
  const [englishPhonicsTab, setEnglishPhonicsTab] = useState<'rules' | 'matrix'>('matrix');
  const [writingCustomWord, setWritingCustomWord] = useState<string>('');
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Catch PWA beforeinstallprompt event
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    if (progress.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveUserProgress(progress);
  }, [progress]);

  // If user switches away from Urdu while in Urdu book view, switch to roadmap
  useEffect(() => {
    if (progress.selectedLanguage !== 'urdu' && viewMode === 'gulzar') {
      setViewMode('map');
    }
    if (progress.selectedLanguage !== 'marathi' && progress.selectedLanguage !== 'hindi' && progress.selectedLanguage !== 'english' && viewMode === 'barakhadi') {
      setViewMode('map');
    }
  }, [progress.selectedLanguage, viewMode]);

  const handleUpdateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveUserProgress(next);
      return next;
    });
  };

  const handleSelectLanguageAndEnter = (langId: LanguageId, targetView: 'map' | 'gulzar' | 'barakhadi' = 'map') => {
    handleUpdateProgress((prev) => ({
      ...prev,
      selectedLanguage: langId,
      pronunciationLanguage: prev.pronunciationLanguage === langId
        ? (langId === 'urdu' ? 'marathi' : langId === 'marathi' ? 'urdu' : 'english')
        : (prev.pronunciationLanguage || 'marathi')
    }));
    setViewMode(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStage = (stageId: ReadingStageId) => {
    handleUpdateProgress((prev) => ({ ...prev, currentStage: stageId }));
    setViewMode('lesson');
  };

  const handleMarkCurrentStageComplete = () => {
    handleUpdateProgress((prev) => {
      const completed = prev.completedStages || [];
      const updated = completed.includes(prev.currentStage)
        ? completed
        : [...completed, prev.currentStage];
      return { ...prev, completedStages: updated };
    });
    setViewMode('map');
  };

  const handleOpenWritingPad = (customText?: string) => {
    if (customText) {
      setWritingCustomWord(customText);
    }
    setViewMode('writing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentLang = LANGUAGES[progress.selectedLanguage] || LANGUAGES.urdu;
  const currentFontFamily = fontMap[progress.selectedLanguage] || fontMap.urdu;

  return (
    <div 
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200"
      style={{ fontFamily: currentFontFamily }}
    >
      {/* Header Bar */}
      <Header
        progress={progress}
        onUpdateProgress={handleUpdateProgress}
        onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
        onOpenOfflineModal={() => setIsOfflineModalOpen(true)}
        onOpenDashboard={() => setViewMode('dashboard')}
        onSelectLanguage={handleSelectLanguageAndEnter}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Navigation Tabs - ONLY SHOWN WHEN INSIDE A LANGUAGE SECTION */}
        {viewMode !== 'dashboard' && (
          <div className="flex flex-wrap items-center justify-between bg-white dark:bg-slate-900 p-2.5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm gap-2 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center space-x-2 rtl:space-x-reverse gap-y-2">
              
              {/* Back to All Languages / Dashboard */}
              <button
                onClick={() => setViewMode('dashboard')}
                className="px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-1.5 rtl:space-x-reverse text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400 rtl:rotate-180" />
                <span>All Languages</span>
              </button>

              {/* General Roadmap Tab */}
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                  viewMode === 'map'
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md ring-2 ring-emerald-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {progress.selectedLanguage === 'urdu' ? '🗺️ نقشہ (Roadmap)' :
                   progress.selectedLanguage === 'marathi' ? '🗺️ वाचन पथ (Roadmap)' :
                   progress.selectedLanguage === 'hindi' ? '🗺️ वाचन पथ (Roadmap)' : '🗺️ Roadmap'}
                </span>
              </button>

              {/* Noor-e-Urdu Book Tab - ONLY shown when Urdu is selected */}
              {progress.selectedLanguage === 'urdu' && (
                <button
                  onClick={() => setViewMode('gulzar')}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                    viewMode === 'gulzar'
                      ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-md ring-2 ring-emerald-500/30'
                      : 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100'
                  }`}
                >
                  <Library className="w-4 h-4" />
                  <span>📚 نورِ اردو (Noor-e-Urdu: 60 Lessons)</span>
                </button>
              )}

              {/* Marathi Barakhadi & Matras Tab */}
              {progress.selectedLanguage === 'marathi' && (
                <button
                  onClick={() => setViewMode('barakhadi')}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                    viewMode === 'barakhadi'
                      ? 'bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 text-white shadow-md ring-2 ring-orange-500/30'
                      : 'text-orange-700 dark:text-orange-400 bg-orange-50/70 dark:bg-orange-950/40 hover:bg-orange-100'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-orange-500" />
                  <span>✨ बाराखडी व मात्रा (12-Khadi)</span>
                </button>
              )}

              {/* Hindi Barakhadi & Matras Tab */}
              {progress.selectedLanguage === 'hindi' && (
                <button
                  onClick={() => setViewMode('barakhadi')}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                    viewMode === 'barakhadi'
                      ? 'bg-gradient-to-r from-rose-600 via-amber-600 to-orange-600 text-white shadow-md ring-2 ring-rose-500/30'
                      : 'text-rose-700 dark:text-rose-400 bg-rose-50/70 dark:bg-rose-950/40 hover:bg-rose-100'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-rose-500" />
                  <span>✨ बारहखड़ी व मात्राएँ (Barakhadi)</span>
                </button>
              )}

              {/* English Phonics & Sound Matrix Tab */}
              {progress.selectedLanguage === 'english' && (
                <button
                  onClick={() => {
                    setEnglishPhonicsTab('matrix');
                    setViewMode('barakhadi');
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                    viewMode === 'barakhadi'
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-md ring-2 ring-blue-500/30'
                      : 'text-blue-700 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/40 hover:bg-blue-100'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <span>🔤 Phonics & Sound Matrix</span>
                </button>
              )}

              {/* Reading Stages Tab */}
              <button
                onClick={() => setViewMode('lesson')}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                  viewMode === 'lesson'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>
                  {progress.selectedLanguage === 'urdu' ? '🎓 مراحل (Stages)' :
                   progress.selectedLanguage === 'marathi' ? '🎓 टप्पे (Stages)' :
                   progress.selectedLanguage === 'hindi' ? '🎓 स्तर (Stages)' : '🎓 Stages'}
                </span>
              </button>

              {/* Educational Games Tab */}
              <button
                onClick={() => setViewMode('games')}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                  viewMode === 'games'
                    ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white shadow-md ring-2 ring-purple-400/40'
                    : 'text-purple-700 dark:text-purple-300 hover:text-purple-900 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100'
                }`}
              >
                <Gamepad2 className="w-4 h-4 text-pink-500 animate-bounce" />
                <span>
                  {progress.selectedLanguage === 'urdu' ? '🎮 تعلیمی کھیل (Games)' :
                   progress.selectedLanguage === 'marathi' ? '🎮 शैक्षणिक खेळ (Games)' :
                   progress.selectedLanguage === 'hindi' ? '🎮 शैक्षणिक खेल (Games)' : '🎮 Educational Games'}
                </span>
              </button>

              {/* Digital Slate & Writing Pad */}
              <button
                onClick={() => setViewMode('writing')}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center space-x-2 rtl:space-x-reverse ${
                  viewMode === 'writing'
                    ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-md'
                    : 'text-amber-700 dark:text-amber-400 hover:text-amber-900 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100'
                }`}
              >
                <PenTool className="w-4 h-4 text-amber-500" />
                <span>
                  {progress.selectedLanguage === 'urdu' ? '✍️ تختی مشق (Slate)' :
                   progress.selectedLanguage === 'marathi' ? '✍️ पाटी लेखन (Slate)' :
                   progress.selectedLanguage === 'hindi' ? '✍️ स्लेट अभ्यास (Slate)' : '✍️ Writing Slate'}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {progress.selectedLanguage === 'urdu' && (
                <div className="hidden sm:flex items-center space-x-2 rtl:space-x-reverse text-xs font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-3.5 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <span>نورِ اردو:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{progress.gulzarCompletedLessons?.length || 0} / 60 مکمل</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* View Switcher */}
        {viewMode === 'dashboard' ? (
          <LanguageEntryDashboard
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onSelectLanguageAndEnter={handleSelectLanguageAndEnter}
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
          />
        ) : viewMode === 'games' ? (
          <EducationalGamesHub
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onBackToDashboard={() => setViewMode('dashboard')}
          />
        ) : viewMode === 'gulzar' && progress.selectedLanguage === 'urdu' ? (
          <GulzarUrduView
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onOpenWritingPad={handleOpenWritingPad}
          />
        ) : viewMode === 'barakhadi' && progress.selectedLanguage === 'marathi' ? (
          <MarathiBarakhadiView
            progress={progress}
            onOpenWritingPad={handleOpenWritingPad}
            onBackToMap={() => setViewMode('map')}
          />
        ) : viewMode === 'barakhadi' && progress.selectedLanguage === 'hindi' ? (
          <HindiBarakhadiView
            progress={progress}
            onOpenWritingPad={handleOpenWritingPad}
            onBackToMap={() => setViewMode('map')}
          />
        ) : viewMode === 'barakhadi' && progress.selectedLanguage === 'english' ? (
          <EnglishPhonicsView
            progress={progress}
            initialTab={englishPhonicsTab}
            onOpenWritingPad={handleOpenWritingPad}
            onBackToMap={() => setViewMode('map')}
          />
        ) : viewMode === 'map' ? (
          <ReadingStageMap
            progress={progress}
            onSelectStage={handleSelectStage}
            onOpenGulzar={progress.selectedLanguage === 'urdu' ? () => setViewMode('gulzar') : undefined}
            onOpenBarakhadi={
              progress.selectedLanguage === 'marathi' || progress.selectedLanguage === 'hindi'
                ? () => setViewMode('barakhadi')
                : progress.selectedLanguage === 'english'
                ? () => {
                    setEnglishPhonicsTab('matrix');
                    setViewMode('barakhadi');
                  }
                : undefined
            }
            onOpenGames={() => setViewMode('games')}
          />
        ) : viewMode === 'writing' ? (
          <WritingPracticePad
            progress={progress}
            initialWord={writingCustomWord}
            onBackToMap={() => setViewMode('map')}
          />
        ) : (
          <div>
            {progress.currentStage === 'huruf' && (
              <HurufPhonicsView
                progress={progress}
                onBackToMap={() => setViewMode('map')}
                onMarkStageComplete={handleMarkCurrentStageComplete}
                onOpenWritingPad={handleOpenWritingPad}
              />
            )}

            {(progress.currentStage === 'do_hurufi' ||
              progress.currentStage === 'teen_hurufi' ||
              progress.currentStage === 'char_hurufi') && (
              <WordReadingPractice
                stageId={progress.currentStage}
                progress={progress}
                onUpdateProgress={handleUpdateProgress}
                onBackToMap={() => setViewMode('map')}
                onOpenWritingPad={handleOpenWritingPad}
              />
            )}

            {progress.currentStage === 'jumlay' && (
              <SentenceReadingView
                progress={progress}
                onUpdateProgress={handleUpdateProgress}
                onBackToMap={() => setViewMode('map')}
                onMarkStageComplete={handleMarkCurrentStageComplete}
                onOpenWritingPad={handleOpenWritingPad}
              />
            )}

            {progress.currentStage === 'stories' && (
              <StoryReadingView
                progress={progress}
                onUpdateProgress={handleUpdateProgress}
                onBackToMap={() => setViewMode('map')}
              />
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 dark:text-slate-400 space-y-1">
          <p className="font-bold text-slate-700 dark:text-slate-300">
            SmartLanguage • Primary Reading & Multilingual Learning Portal
          </p>
          <p>
            Created by <span className="font-bold text-slate-800 dark:text-slate-200">Abdul Wajid Abdul Mukhit</span> (رابطہ: 9271537433)
          </p>
        </div>
      </footer>

      {/* Modals */}
      <TeacherAssessmentModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        progress={progress}
        onUpdateProgress={handleUpdateProgress}
      />

      <OfflineManagerModal
        isOpen={isOfflineModalOpen}
        onClose={() => setIsOfflineModalOpen(false)}
        progress={progress}
        onUpdateProgress={handleUpdateProgress}
      />

      <PWAInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
      />
    </div>
  );
}

export default App;

