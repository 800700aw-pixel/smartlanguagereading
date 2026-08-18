import React from 'react';
import { READING_STAGES } from '../data/readingStages';
import { ReadingStageId, UserProgress } from '../types';
import { CheckCircle2, Lock, ArrowRight, Play, Sparkles, Gamepad2, Layers } from 'lucide-react';
import { LANGUAGES } from '../data/languages';

interface ReadingStageMapProps {
  progress: UserProgress;
  onSelectStage: (stageId: ReadingStageId) => void;
  onOpenGulzar?: () => void;
  onOpenBarakhadi?: () => void;
  onOpenGames?: () => void;
}

export const ReadingStageMap: React.FC<ReadingStageMapProps> = ({
  progress,
  onSelectStage,
  onOpenGulzar,
  onOpenBarakhadi,
  onOpenGames
}) => {
  const currentLang = LANGUAGES[progress.selectedLanguage] || LANGUAGES.urdu;
  const gulzarCompletedCount = progress.gulzarCompletedLessons?.length || 0;

  return (
    <div className="space-y-6">
      
      {/* Featured Banner: Noor-e-Urdu (ONLY for Urdu) */}
      {progress.selectedLanguage === 'urdu' && onOpenGulzar && (
        <div 
          onClick={onOpenGulzar}
          className="cursor-pointer rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-emerald-700 via-teal-800 to-indigo-900 text-white shadow-lg border-2 border-amber-400/40 hover:scale-[1.01] transition duration-300 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-amber-950 flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  کتابی نصاب (Book Curriculum)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                  ۶۰ اسباق (60 Lessons)
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-300">
                نورِ اردو (Noor-e-Urdu)
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right rtl:text-left hidden sm:block">
                <div className="text-xs text-amber-200 font-bold">تکمیل شدہ اسباق:</div>
                <div className="text-lg font-black text-white">{gulzarCompletedCount} / 60</div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenGulzar();
                }}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-sm shadow-md flex items-center gap-2 transition"
              >
                <span>کتاب کھولیں (Open Noor-e-Urdu)</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Featured Banner: Marathi Barakhadi & Matras (ONLY for Marathi) */}
      {progress.selectedLanguage === 'marathi' && onOpenBarakhadi && (
        <div 
          onClick={onOpenBarakhadi}
          className="cursor-pointer rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-orange-600 via-amber-700 to-rose-700 text-white shadow-lg border-2 border-amber-300/50 hover:scale-[1.01] transition duration-300 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-300 text-amber-950 flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  स्वरचिन्हे व उच्चार (Phonetics & Matras)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                  १२-खडी चार्ट (12-Khadi)
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                मराठी बाराखडी व स्वरचिन्हे
              </h2>
              <p className="text-xs text-amber-100 font-medium">
                काना (ा), वेलांटी (ि, ी), उकार (ु, ू), मात्रा (े, ै), काना-मात्रा (ो, ौ), अनुस्वार (ं) आणि विसर्ग (ः) चे संपूर्ण नियम व आवाज.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBarakhadi();
                }}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-amber-50 text-orange-950 font-black text-sm shadow-md flex items-center gap-2 transition"
              >
                <span>बाराखडी उघडा (Open 12-Khadi)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Featured Banner: Hindi Barakhadi & Matras (for Hindi) */}
      {progress.selectedLanguage === 'hindi' && onOpenBarakhadi && (
        <div 
          onClick={onOpenBarakhadi}
          className="cursor-pointer rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-rose-600 via-amber-600 to-orange-600 text-white shadow-lg border-2 border-amber-300/50 hover:scale-[1.01] transition duration-300 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-300 text-amber-950 flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  स्वर मात्राएँ व ध्वनियाँ (Hindi Matras & Phonetics)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                  १२-खड़ी चार्ट (Barakhadi)
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                हिंदी बारहखड़ी व स्वर मात्राएँ
              </h2>
              <p className="text-xs text-amber-100 font-medium">
                आ (ा), इ (ि), ई (ी), उ (ु), ऊ (ू), ऋ (ृ), ए (े), ऐ (ै), ओ (ो), औ (ौ), अं (ं), अः (ः), अँ (ँ) के नियम और उच्चारण।
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBarakhadi();
                }}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-amber-50 text-rose-950 font-black text-sm shadow-md flex items-center gap-2 transition"
              >
                <span>बारहखड़ी खोलें (Open Barakhadi)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Featured Banner: English Phonics & Sound Matrix (for English) */}
      {progress.selectedLanguage === 'english' && onOpenBarakhadi && (
        <div 
          onClick={onOpenBarakhadi}
          className="cursor-pointer rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-lg border-2 border-cyan-300/50 hover:scale-[1.01] transition duration-300 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-300 text-amber-950 flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Vowel Rules & Phonetics (English Phonics)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                  Sound Matrix (Barakhadi Equivalent)
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                English Phonics & Sound Matrix (इंग्रजी बाराखडी)
              </h2>
              <p className="text-xs text-blue-100 font-medium max-w-xl">
                Short Vowels, Long Vowels, Digraphs (sh, ch, th, ph), and Consonant Blends with interactive pronunciations for all consonants (Ba, Be, Bi, Bo, Bu...).
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBarakhadi();
                }}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-cyan-50 text-blue-950 font-black text-sm shadow-md flex items-center gap-2 transition active:scale-95"
              >
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Open Phonics Matrix ➔</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Roadmap Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
            <span className="text-2xl">{currentLang.flag}</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {progress.selectedLanguage === 'urdu' ? 'اردو پڑھنا سیکھیں (ترقیاتی نقشہ)' :
               progress.selectedLanguage === 'hindi' ? 'हिंदी वाचन पथ (चरणबद्ध)' :
               progress.selectedLanguage === 'marathi' ? 'मराठी वाचन टप्पे' : 'Reading Progression Path'}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {progress.selectedLanguage === 'urdu' ? 'حروف سے لے کر دو حرفی، تین حرفی الفاظ، جملوں اور کہانیوں تک قدم بہ قدم پڑھائی:' :
             progress.selectedLanguage === 'hindi' ? 'वर्णमाला से लेकर २-अक्षर, ३-अक्षर, वाक्य और कहानियों तक सीखें:' :
             'Step-by-step reading progression from phonics letters to short stories:'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onOpenGames && (
            <button
              onClick={onOpenGames}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-xs shadow-md flex items-center gap-2 transition active:scale-95 border border-purple-300/30"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>
                {progress.selectedLanguage === 'urdu' ? '🎮 تعلیمی کھیل (Games Arena)' :
                 progress.selectedLanguage === 'marathi' ? '🎮 शैक्षणिक खेळ (Games)' :
                 progress.selectedLanguage === 'hindi' ? '🎮 शैक्षणिक खेल (Games)' : '🎮 Games Arena'}
              </span>
            </button>
          )}

          {/* Total Progress Badge */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse bg-emerald-50 dark:bg-emerald-950/50 p-2.5 rounded-2xl border border-emerald-200 dark:border-emerald-800">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-base">
              {progress.totalWordsRead}
            </div>
            <div>
              <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                Total Words Read
              </div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                {progress.completedStages.length} of {READING_STAGES.length} Stages Completed
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Reading Stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {READING_STAGES.map((stage, idx) => {
          const isActive = progress.currentStage === stage.id;
          const isCompleted = progress.completedStages.includes(stage.id);

          const stageGradients = [
            'from-emerald-500/10 via-teal-500/10 to-amber-500/10 border-emerald-500/30',
            'from-blue-500/10 via-sky-500/10 to-indigo-500/10 border-blue-500/30',
            'from-purple-500/10 via-pink-500/10 to-rose-500/10 border-purple-500/30',
            'from-amber-500/10 via-orange-500/10 to-yellow-500/10 border-amber-500/30',
            'from-teal-500/10 via-emerald-500/10 to-cyan-500/10 border-teal-500/30',
            'from-rose-500/10 via-pink-500/10 to-orange-500/10 border-rose-500/30'
          ];
          const colorClass = stageGradients[idx % stageGradients.length];

          return (
            <div
              key={stage.id}
              onClick={() => onSelectStage(stage.id)}
              className={`relative rounded-3xl p-6 cursor-pointer transition-all duration-300 border-2 bg-gradient-to-br ${colorClass} hover:scale-[1.02] shadow-sm hover:shadow-md ${
                isActive
                  ? 'ring-4 ring-amber-400 dark:ring-amber-500 shadow-lg'
                  : ''
              }`}
            >
              {/* Level Badge Number */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="text-4xl animate-bounce-slow">{stage.badgeIcon}</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-xs">
                    Level {stage.levelNumber}
                  </span>
                </div>

                {isCompleted ? (
                  <span className="inline-flex items-center text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4 mr-1 rtl:ml-1 text-emerald-600" />
                    Completed
                  </span>
                ) : isActive ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm animate-pulse">
                    ★ Active Stage
                  </span>
                ) : null}
              </div>

              {/* Title & Language Translations */}
              <div className="mb-2">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {progress.selectedLanguage === 'urdu' ? stage.titleUrdu :
                   progress.selectedLanguage === 'hindi' || progress.selectedLanguage === 'marathi' ? stage.titleHindi :
                   stage.titleEnglish}
                </h3>
                <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                  {stage.titleEnglish}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 line-clamp-2 leading-relaxed">
                {stage.description}
              </p>

              {/* Action Button */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs font-black">
                <span className={isActive ? 'text-amber-800 dark:text-amber-300' : 'text-slate-600 dark:text-slate-400'}>
                  {isActive ? 'Continue Lesson' : 'Practice Stage'}
                </span>
                <div className={`p-2 rounded-xl ${isActive ? 'bg-amber-500 text-white shadow-sm' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      </div>
    </div>
  );
};
