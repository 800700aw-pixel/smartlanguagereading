import React from 'react';
import { 
  BookOpen, 
  Type, 
  Monitor, 
  Moon, 
  Sun, 
  Award, 
  WifiOff, 
  Globe, 
  GraduationCap,
  Sparkles,
  Download
} from 'lucide-react';
import { UserProgress, LanguageId } from '../types';
import { LANGUAGES } from '../data/languages';
import { PRONUNCIATION_LANGUAGES } from '../utils/transliteration';

interface HeaderProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenTeacherModal: () => void;
  onOpenOfflineModal: () => void;
  onOpenDashboard?: () => void;
  onSelectLanguage?: (lang: LanguageId) => void;
  onOpenInstallModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  progress,
  onUpdateProgress,
  onOpenTeacherModal,
  onOpenOfflineModal,
  onOpenDashboard,
  onSelectLanguage,
  onOpenInstallModal,
}) => {
  const currentLang = LANGUAGES[progress.selectedLanguage] || LANGUAGES.urdu;

  const cycleFontSize = () => {
    onUpdateProgress((prev) => {
      const nextSize = 
        prev.fontSize === 'normal' ? 'large' :
        prev.fontSize === 'large' ? 'extra_large' : 'normal';
      return { ...prev, fontSize: nextSize };
    });
  };

  const toggleDarkMode = () => {
    onUpdateProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const toggleClassroomMode = () => {
    onUpdateProgress((prev) => ({ ...prev, classroomMode: !prev.classroomMode }));
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Logo & App Branding */}
          <div 
            onClick={onOpenDashboard}
            className={`flex items-center space-x-3 rtl:space-x-reverse ${onOpenDashboard ? 'cursor-pointer hover:opacity-90 transition' : ''}`}
            title={onOpenDashboard ? "Go to Language Entry Dashboard" : undefined}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <h1 className="text-2xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent tracking-tight">
                  SmartLanguage
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  <GraduationCap className="w-3 h-3 mr-1 rtl:ml-1" />
                  School Reader
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {currentLang.nativeName} • Created by <span className="font-bold text-slate-700 dark:text-slate-200">Abdul Wajid Abdul Mukhit</span> (<a href="tel:9271537433" onClick={(e) => e.stopPropagation()} className="text-emerald-600 dark:text-emerald-400 hover:underline">9271537433</a>)
              </p>
            </div>
          </div>

          {/* Language Selector Dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 1. Target Learning Language */}
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Learning (पढाई / शिकणे)
                </span>
                <select
                  value={progress.selectedLanguage}
                  onChange={(e) => {
                    const newLang = e.target.value as LanguageId;
                    if (onSelectLanguage) {
                      onSelectLanguage(newLang);
                    } else {
                      onUpdateProgress((prev) => ({ 
                        ...prev, 
                        selectedLanguage: newLang,
                        pronunciationLanguage: prev.pronunciationLanguage === newLang 
                          ? (newLang === 'urdu' ? 'marathi' : newLang === 'marathi' ? 'urdu' : 'english')
                          : prev.pronunciationLanguage
                      }));
                    }
                  }}
                  className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
                  aria-label="Select Learning Language"
                >
                  {Object.values(LANGUAGES).map((lang) => (
                    <option key={lang.id} value={lang.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                      [{lang.scriptIcon}] {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Pronunciation & Meaning Auxiliary Language */}
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1.5 rounded-xl border border-amber-200 dark:border-amber-800/60 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[9px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  उच्चार / Pronunciation In:
                </span>
                <select
                  value={progress.pronunciationLanguage || 'marathi'}
                  onChange={(e) => onUpdateProgress((prev) => ({ ...prev, pronunciationLanguage: e.target.value as LanguageId }))}
                  className="bg-transparent text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100 focus:outline-none cursor-pointer"
                  aria-label="Select Pronunciation and Auxiliary Language"
                >
                  {(Object.keys(PRONUNCIATION_LANGUAGES) as LanguageId[]).map((pLang) => {
                    const cfg = PRONUNCIATION_LANGUAGES[pLang];
                    return (
                      <option key={pLang} value={pLang} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                        [{cfg.flag}] {cfg.name} ({cfg.badgeLabel})
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>

          {/* Teacher, PWA Install & Quick Controls */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            
            {/* PWA App Install Button */}
            {onOpenInstallModal && (
              <button
                onClick={async () => {
                  const prompt = (window as any).deferredPWAInstallPrompt;
                  if (prompt) {
                    try {
                      prompt.prompt();
                      const res = await prompt.userChoice;
                      if (res.outcome === 'accepted') {
                        (window as any).deferredPWAInstallPrompt = null;
                        return;
                      }
                    } catch (e) {
                      console.log('Direct install trigger error', e);
                    }
                  }
                  onOpenInstallModal();
                }}
                title="Install SmartLanguage PWA App on Phone or PC"
                className="px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-700 hover:to-indigo-700 text-white shadow-md flex items-center space-x-1.5 rtl:space-x-reverse transition active:scale-95 border border-emerald-400/30"
              >
                <Download className="w-3.5 h-3.5 animate-bounce" />
                <span>Install App</span>
              </button>
            )}

            {/* Font Size Toggle Button */}
            <button
              onClick={cycleFontSize}
              title={`Font Size: ${progress.fontSize}. Click to change.`}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center space-x-1.5 rtl:space-x-reverse transition"
            >
              <Type className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">Font:</span>
              <span className="font-bold capitalize">{progress.fontSize.replace('_', ' ')}</span>
            </button>

            {/* Classroom Projector Mode Toggle */}
            <button
              onClick={toggleClassroomMode}
              title="Classroom / Board Mode: Enlarges cards for screen display"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition flex items-center space-x-1.5 rtl:space-x-reverse ${
                progress.classroomMode 
                  ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Monitor className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span className="hidden md:inline">Classroom View</span>
            </button>

            {/* Teacher Assessment Portal Button */}
            <button
              onClick={onOpenTeacherModal}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center space-x-1.5 rtl:space-x-reverse shadow-sm transition"
            >
              <Award className="w-4 h-4" />
              <span>Teacher Mode</span>
            </button>

            {/* Offline PWA Status */}
            <button
              onClick={onOpenOfflineModal}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition"
              title="Offline PWA Downloads"
            >
              <WifiOff className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition"
              title="Toggle Theme"
            >
              {progress.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

