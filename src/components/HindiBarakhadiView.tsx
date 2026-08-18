import React, { useState } from 'react';
import { 
  Volume2, 
  Sparkles, 
  ArrowLeft, 
  BookOpen, 
  PenTool, 
  Layers, 
  CheckCircle2, 
  HelpCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { UserProgress } from '../types';
import { 
  HINDI_MATRAS, 
  HINDI_CONSONANTS, 
  generateHindiBarakhadi, 
  HindiMatraInfo 
} from '../data/hindiBarakhadiData';
import { speakText, playSuccessSound } from '../utils/speech';

interface HindiBarakhadiViewProps {
  progress: UserProgress;
  onBackToMap: () => void;
  onOpenWritingPad?: (char: string) => void;
}

export const HindiBarakhadiView: React.FC<HindiBarakhadiViewProps> = ({
  progress,
  onBackToMap,
  onOpenWritingPad
}) => {
  const [activeTab, setActiveTab] = useState<'matras' | 'generator'>('matras');
  const [selectedMatraIndex, setSelectedMatraIndex] = useState(1); // Default to Aa ki Matra (ा)
  const [selectedConsonant, setSelectedConsonant] = useState('क');
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);

  const selectedMatra = HINDI_MATRAS[selectedMatraIndex] || HINDI_MATRAS[0];
  const barakhadiList = generateHindiBarakhadi(selectedConsonant);

  const handlePlaySound = (text: string) => {
    speakText(text, 'hindi', 0.85);
  };

  const handlePlayFullBarakhadi = async () => {
    if (isPlayingSequence) return;
    setIsPlayingSequence(true);

    for (let i = 0; i < barakhadiList.length; i++) {
      const item = barakhadiList[i];
      await speakText(item.charCombined, 'hindi', 0.85);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    setIsPlayingSequence(false);
    playSuccessSound();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 lg:p-8 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200 space-y-6">
      
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5" />
          <span>मुख्य रोडमॅपवर परत जा (Back to Map)</span>
        </button>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('matras')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === 'matras'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>हिंदी मात्राएँ व ध्वनि नियम (Matras)</span>
          </button>
          
          <button
            onClick={() => setActiveTab('generator')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === 'generator'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>संपूर्ण बारहखड़ी चार्ट (Barakhadi Grid)</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-600 via-amber-600 to-orange-600 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-300 text-amber-950 flex items-center gap-1 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" />
                हिंदी व्याकरण व ध्वनिविज्ञान (Hindi Phonetics)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                १२-खड़ी व मात्राएँ
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">
              हिंदी बारहखड़ी व स्वर मात्राएँ (Hindi Barakhadi)
            </h1>
            <p className="text-xs text-amber-100 max-w-2xl leading-relaxed">
              हिंदी भाषा में सही उच्चारण और शुद्ध लेखन के लिए प्रत्येक स्वर की मात्रा (ा, ि, ी, ु, ू, ृ, े, ै, ो, ौ, ं, ः, ँ) का प्रयोग व नियम सीखें।
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePlaySound('हिंदी बारहखड़ी और मात्राएं')}
              className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-xs font-black backdrop-blur-xs flex items-center gap-1.5 border border-white/20 transition active:scale-95"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>Listen Title</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: MATRA EXPLORER */}
      {activeTab === 'matras' && (
        <div className="space-y-6">
          {/* Matra Selection Grid */}
          <div>
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2.5">
              मात्रा चुनें (Select Matra to Learn):
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-14 gap-2">
              {HINDI_MATRAS.map((m, idx) => {
                const isSelected = selectedMatraIndex === idx;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedMatraIndex(idx);
                      handlePlaySound(m.audioExample);
                    }}
                    className={`py-3 px-2 rounded-2xl font-black text-center transition flex flex-col items-center justify-center gap-1 border ${
                      isSelected
                        ? 'bg-rose-600 text-white border-rose-700 shadow-md scale-105 ring-2 ring-rose-400/50'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-xl sm:text-2xl font-bold font-serif">{m.symbol}</span>
                    <span className={`text-[10px] font-bold ${isSelected ? 'text-amber-200' : 'text-slate-500 dark:text-slate-400'}`}>
                      {m.vowelBase}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Matra Detail Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Big Card: Symbol, Formula & Sounds */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-gradient-to-br from-rose-50 to-amber-50 dark:from-slate-800 dark:to-slate-800/80 border-2 border-rose-200 dark:border-slate-700 space-y-5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-600 text-white">
                  स्वर: {selectedMatra.vowelBase}
                </span>
                <button
                  onClick={() => handlePlaySound(selectedMatra.audioExample)}
                  className="p-2.5 rounded-2xl bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-sm hover:scale-105 transition"
                  title="Play Sound"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Big Matra Visual */}
              <div className="text-center py-4 bg-white dark:bg-slate-900 rounded-2xl border border-rose-100 dark:border-slate-800 shadow-inner">
                <div className="text-6xl sm:text-7xl font-black text-rose-600 dark:text-rose-400 font-serif mb-1">
                  {selectedMatra.symbol}
                </div>
                <div className="text-lg font-black text-slate-800 dark:text-slate-100">
                  {selectedMatra.nameHindi}
                </div>
                <div className="text-xs text-rose-600 dark:text-rose-400 font-bold mt-0.5">
                  ध्वनि (Sound): {selectedMatra.soundIpa}
                </div>
              </div>

              {/* Formula & Equivalent */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">निर्माण सूत्र (Formula)</div>
                  <div className="text-lg font-black text-amber-600 dark:text-amber-400 mt-0.5">
                    {selectedMatra.formulaExample}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">उर्दू समतुल्य आवाज (Urdu Equivalent)</div>
                  <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-0.5" dir="rtl">
                    {selectedMatra.soundUrdu}
                  </div>
                </div>
              </div>

              {/* Slate Practice Trigger */}
              {onOpenWritingPad && (
                <button
                  onClick={() => onOpenWritingPad(selectedMatra.audioExample)}
                  className="w-full py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs shadow-md shadow-rose-600/30 flex items-center justify-center gap-2 transition active:scale-98"
                >
                  <PenTool className="w-4 h-4" />
                  <span>डिजिटल स्लेटवर सराव करा (Practice "{selectedMatra.audioExample}" on Slate)</span>
                </button>
              )}
            </div>

            {/* Right Card: Multi-language Explanation & Real Example Words */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Detailed Explanations */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-rose-500" />
                  <span>मात्रा के नियम व उच्चारण (Rules & Explanation)</span>
                </h3>

                {/* Hindi Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400">हिंदी नियम:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {selectedMatra.explanationHindi}
                  </p>
                </div>

                {/* Urdu Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1" dir="rtl">
                  <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 text-right">اردو میں وضاحت:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-right">
                    {selectedMatra.explanationUrdu}
                  </p>
                </div>

                {/* English Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">English Guide:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {selectedMatra.explanationEnglish}
                  </p>
                </div>
              </div>

              {/* Real Word Examples for this Matra */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    उदाहरणे (Example Words with this Matra):
                  </span>
                  <span className="text-xs text-rose-600 dark:text-rose-400 font-bold">
                    क्लिक करून आवाज ऐका
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedMatra.exampleWords.map((ex, idx) => (
                    <div
                      key={idx}
                      onClick={() => handlePlaySound(ex.word)}
                      className="cursor-pointer p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-500 shadow-sm hover:shadow-md transition text-center space-y-1 group active:scale-95"
                    >
                      <div className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-rose-600 transition">
                        {ex.word}
                      </div>
                      <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                        {ex.roman}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {ex.meaning}
                      </div>
                      <div className="text-xs text-emerald-600 font-medium font-serif" dir="rtl">
                        {ex.urdu}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: FULL BARAKHADI GENERATOR (क ➔ ज्ञ) */}
      {activeTab === 'generator' && (
        <div className="space-y-6">
          {/* Consonant Selector Grid */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                व्यंजन निवडा (Select Consonant from क to ज्ञ):
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePlayFullBarakhadi}
                  disabled={isPlayingSequence}
                  className="px-3 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1.5 transition active:scale-95 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isPlayingSequence ? 'वाचत आहे...' : `पूर्ण '${selectedConsonant}' ची बाराखडी ऐका`}</span>
                </button>
              </div>
            </div>

            {/* Consonants list */}
            <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 max-h-36 overflow-y-auto">
              {HINDI_CONSONANTS.map((c) => {
                const isSelected = selectedConsonant === c.char;
                return (
                  <button
                    key={c.char}
                    onClick={() => {
                      setSelectedConsonant(c.char);
                      handlePlaySound(c.char);
                    }}
                    className={`w-9 h-9 rounded-xl font-black text-sm transition flex items-center justify-center ${
                      isSelected
                        ? 'bg-rose-600 text-white shadow-md scale-110 ring-2 ring-rose-400'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-rose-50'
                    }`}
                  >
                    {c.char}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Barakhadi Grid for the Selected Consonant */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-600"></span>
                <span>अक्षर "{selectedConsonant}" ची संपूर्ण बाराखडी (Full Barakhadi Table)</span>
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                प्रत्येक अक्षरावर क्लिक करून आवाज ऐका
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {barakhadiList.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handlePlaySound(item.charCombined)}
                  className="cursor-pointer p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-rose-500 dark:hover:border-rose-400 shadow-sm hover:shadow-lg transition text-center space-y-1.5 group active:scale-95 relative"
                >
                  <div className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate">
                    {item.signName}
                  </div>

                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 font-serif my-1 transition">
                    {item.charCombined}
                  </div>

                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    {item.romanSound}
                  </div>

                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium" dir="rtl">
                    {item.urduSound}
                  </div>

                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    {item.formula}
                  </div>

                  {onOpenWritingPad && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenWritingPad(item.charCombined);
                      }}
                      className="mt-2 w-full py-1.5 px-2 rounded-xl bg-rose-50 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-700 dark:text-rose-300 text-[10px] font-extrabold flex items-center justify-center gap-1 transition"
                      title="Write this letter on Slate"
                    >
                      <PenTool className="w-3 h-3" />
                      <span>Write / लिहा</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
