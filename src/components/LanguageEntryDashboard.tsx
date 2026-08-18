import React from 'react';
import { 
  Sparkles, 
  Volume2, 
  ArrowRight, 
  CheckCircle2, 
  Library, 
  Compass, 
  Download,
  GraduationCap
} from 'lucide-react';
import { LanguageId, UserProgress } from '../types';
import { LANGUAGES } from '../data/languages';
import { PRONUNCIATION_LANGUAGES } from '../utils/transliteration';
import { speakText } from '../utils/speech';

interface LanguageEntryDashboardProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onSelectLanguageAndEnter: (langId: LanguageId, targetView?: 'map' | 'gulzar' | 'barakhadi') => void;
  onOpenWritingPad?: () => void;
  onOpenTeacherModal?: () => void;
  onOpenGames?: () => void;
  onOpenInstallModal?: () => void;
}

export const LanguageEntryDashboard: React.FC<LanguageEntryDashboardProps> = ({
  progress,
  onUpdateProgress,
  onSelectLanguageAndEnter,
  onOpenWritingPad,
  onOpenTeacherModal,
  onOpenGames,
  onOpenInstallModal,
}) => {
  const activePronLang = progress.pronunciationLanguage || 'marathi';

  const handlePlayGreeting = (langId: LanguageId, greetingText: string) => {
    speakText(greetingText, langId);
  };

  const handleDirectInstall = async () => {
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
        console.log('Direct install error', e);
      }
    }
    if (onOpenInstallModal) onOpenInstallModal();
  };

  return (
    <div className="space-y-6 transition-colors duration-200">
      
      {/* Compact Standard Hero Welcome Banner */}
      <div className="relative rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white shadow-md overflow-hidden border border-emerald-500/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-amber-400 text-amber-950 shadow-xs flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Primary Portal
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Choose Your Learning Language
              </h1>
            </div>

            {/* PWA Install shortcut in hero if available */}
            {onOpenInstallModal && (
              <button
                onClick={handleDirectInstall}
                className="px-3 py-1 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs flex items-center gap-1.5 transition border border-white/20 active:scale-95 shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-amber-300" />
                <span>Install App</span>
              </button>
            )}
          </div>

          {/* Pronunciation Language Selector Strip inside Hero */}
          <div className="p-2.5 rounded-xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-amber-200">
              <span className="font-extrabold text-amber-400">Pronunciation & Meaning In:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(PRONUNCIATION_LANGUAGES) as LanguageId[]).map((pLang) => {
                const pCfg = PRONUNCIATION_LANGUAGES[pLang];
                const isSelected = activePronLang === pLang;
                return (
                  <button
                    key={pLang}
                    onClick={() => onUpdateProgress((prev) => ({ ...prev, pronunciationLanguage: pLang }))}
                    className={`px-2.5 py-1 rounded-lg text-xs font-black transition shadow-xs flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-amber-400 text-amber-950 shadow-sm ring-1 ring-amber-300'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                    }`}
                  >
                    <span className="w-4 h-4 rounded bg-black/20 flex items-center justify-center text-[10px] font-black">
                      {pCfg.flag}
                    </span>
                    <span>{pCfg.badgeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* 4 Language Entry Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Select Language Section</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any language below to enter directly into its Reading Roadmap and Lessons.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* 1. URDU (اردو) Card - Configured for Indian Urdu Primary Curriculum */}
          <div className="group rounded-3xl p-6 sm:p-7 bg-white dark:bg-slate-900 border-2 border-emerald-500/40 hover:border-emerald-500 dark:border-emerald-900/60 dark:hover:border-emerald-500 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full blur-2xl group-hover:scale-125 transition duration-500" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white text-2xl font-black flex items-center justify-center shadow-md shadow-emerald-600/30">
                    ا
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                        Urdu (اردو)
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                        مستند قاعدہ
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Nastaliq Script • Letters, Aeraab (اعراب), Words & Stories
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handlePlayGreeting('urdu', 'خوش آمدید! آؤ اردو پڑھنا سیکھیں')}
                  title="Listen to Urdu Greeting"
                  className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 hover:scale-105 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Highlights & Features */}
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>6-Stage Reading Roadmap</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Noor-e-Urdu (60 Lessons)</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Pronunciation in Marathi & Hindi</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Digital Slate Handwriting</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 relative z-10 flex flex-col sm:flex-row items-center gap-2.5">
              <button
                onClick={() => onSelectLanguageAndEnter('urdu', 'map')}
                className="w-full flex-1 py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <span>Enter Urdu Reading ➔</span>
              </button>

              <button
                onClick={() => onSelectLanguageAndEnter('urdu', 'gulzar')}
                className="w-full sm:w-auto py-3.5 px-4 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 dark:text-amber-300 font-extrabold text-xs border border-amber-300/60 dark:border-amber-800 flex items-center justify-center gap-1.5 transition"
              >
                <Library className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>کتاب "نورِ اردو"</span>
              </button>
            </div>
          </div>

          {/* 2. MARATHI (मराठी) Card */}
          <div className="group rounded-3xl p-6 sm:p-7 bg-white dark:bg-slate-900 border-2 border-orange-500/40 hover:border-orange-500 dark:border-orange-900/60 dark:hover:border-orange-500 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-orange-500/10 dark:bg-orange-500/20 rounded-full blur-2xl group-hover:scale-125 transition duration-500" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white text-2xl font-black flex items-center justify-center shadow-md shadow-orange-500/30">
                    म
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                        Marathi (मराठी)
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border border-orange-300 dark:border-orange-800">
                        वाचन पाठ
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                      Devanagari Script • Aksharmala, Barakhadi, Words & Stories
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handlePlayGreeting('marathi', 'नमस्कार! चला मराठी वाचायला शिकूया')}
                  title="Listen to Marathi Greeting"
                  className="p-2.5 rounded-2xl bg-orange-50 dark:bg-slate-800 text-orange-600 dark:text-orange-400 hover:bg-orange-100 hover:scale-105 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Highlights & Features */}
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>6-Stage Reading Roadmap</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Akshar & Word Breakdown</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Pronunciation in Urdu & English</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Digital Slate Practice</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 relative z-10 space-y-2">
              <button
                onClick={() => onSelectLanguageAndEnter('marathi', 'map')}
                className="w-full py-3.5 px-4 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-black text-sm shadow-md shadow-orange-600/30 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <span>Enter Marathi Reading ➔</span>
              </button>

              <button
                onClick={() => onSelectLanguageAndEnter('marathi', 'barakhadi')}
                className="w-full py-2.5 px-4 rounded-2xl bg-orange-50 dark:bg-slate-800 hover:bg-orange-100 dark:hover:bg-slate-700 text-orange-700 dark:text-orange-300 font-extrabold text-xs border border-orange-200 dark:border-orange-900 flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>बाराखडी व मात्रा चार्ट (12-Khadi)</span>
              </button>
            </div>
          </div>

          {/* 3. HINDI (हिंदी) Card */}
          <div className="group rounded-3xl p-6 sm:p-7 bg-white dark:bg-slate-900 border-2 border-amber-500/40 hover:border-amber-500 dark:border-amber-900/60 dark:hover:border-amber-500 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-500/10 dark:bg-amber-500/20 rounded-full blur-2xl group-hover:scale-125 transition duration-500" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-500 text-white text-2xl font-black flex items-center justify-center shadow-md shadow-amber-500/30">
                    अ
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                        Hindi (हिंदी)
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                        बालकोश
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Devanagari Script • Varnamala, Matra Gyan & Stories
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handlePlayGreeting('hindi', 'नमस्ते! आइए हिंदी पढ़ना सीखें')}
                  title="Listen to Hindi Greeting"
                  className="p-2.5 rounded-2xl bg-amber-50 dark:bg-slate-800 text-amber-600 dark:text-amber-400 hover:bg-amber-100 hover:scale-105 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Highlights & Features */}
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>6-Stage Reading Roadmap</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Varna & Matra Practice</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Pronunciation in Urdu & Marathi</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Digital Slate Practice</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 relative z-10 space-y-2">
              <button
                onClick={() => onSelectLanguageAndEnter('hindi', 'map')}
                className="w-full py-3.5 px-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-sm shadow-md shadow-amber-600/30 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <span>Enter Hindi Reading ➔</span>
              </button>

              <button
                onClick={() => onSelectLanguageAndEnter('hindi', 'barakhadi')}
                className="w-full py-2.5 px-4 rounded-2xl bg-amber-50 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 text-amber-700 dark:text-amber-300 font-extrabold text-xs border border-amber-200 dark:border-amber-900 flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>बारहखड़ी व मात्रा चार्ट (Barakhadi)</span>
              </button>
            </div>
          </div>

          {/* 4. ENGLISH Card */}
          <div className="group rounded-3xl p-6 sm:p-7 bg-white dark:bg-slate-900 border-2 border-blue-500/40 hover:border-blue-500 dark:border-blue-900/60 dark:hover:border-blue-500 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-2xl group-hover:scale-125 transition duration-500" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white text-2xl font-black flex items-center justify-center shadow-md shadow-blue-500/30">
                    Aa
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                        English
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-300 dark:border-blue-800">
                        Phonics Reader
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      Latin Script • ABC Phonics, CVC Words & Stories
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handlePlayGreeting('english', 'Welcome! Let\'s learn to read English')}
                  title="Listen to English Greeting"
                  className="p-2.5 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-100 hover:scale-105 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Highlights & Features */}
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>6 Phonics Stages (Roadmap)</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>CVC & Sight Words Breakdown</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>Pronunciation in Urdu & Marathi</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>Digital Slate Practice</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 relative z-10 space-y-2">
              <button
                onClick={() => onSelectLanguageAndEnter('english', 'map')}
                className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <span>Enter English Reading ➔</span>
              </button>

              <button
                onClick={() => onSelectLanguageAndEnter('english', 'barakhadi')}
                className="w-full py-2.5 px-4 rounded-2xl bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-blue-700 dark:text-blue-300 font-extrabold text-xs border border-blue-200 dark:border-blue-900 flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>Phonics & Sound Matrix (Barakhadi Chart)</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Primary School Educator & Student Footer Note */}
      <div className="p-6 rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
              Prepared for Primary Schools Curriculum
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Full offline PWA support, classroom projector mode, teacher assessments, and interactive digital slate.
            </p>
          </div>
        </div>

        {onOpenInstallModal && (
          <button
            onClick={onOpenInstallModal}
            className="w-full md:w-auto px-5 py-2.5 rounded-2xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-black text-xs transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>Install App on Device</span>
          </button>
        )}
      </div>

    </div>
  );
};
