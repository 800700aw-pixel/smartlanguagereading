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
  MARATHI_MATRAS, 
  MARATHI_CONSONANTS, 
  generateMarathiBarakhadi, 
  MarathiMatraInfo 
} from '../data/marathiBarakhadiData';
import { speakText, playSuccessSound } from '../utils/speech';

interface MarathiBarakhadiViewProps {
  progress: UserProgress;
  onBackToMap: () => void;
  onOpenWritingPad?: (char: string) => void;
}

export const MarathiBarakhadiView: React.FC<MarathiBarakhadiViewProps> = ({
  progress,
  onBackToMap,
  onOpenWritingPad
}) => {
  const [activeTab, setActiveTab] = useState<'matras' | 'generator'>('matras');
  const [selectedMatraIndex, setSelectedMatraIndex] = useState(1); // Default to Kana (ा)
  const [selectedConsonant, setSelectedConsonant] = useState('क');
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);

  const selectedMatra = MARATHI_MATRAS[selectedMatraIndex] || MARATHI_MATRAS[0];
  const barakhadiList = generateMarathiBarakhadi(selectedConsonant);

  const handlePlaySound = (text: string) => {
    speakText(text, 'marathi', 0.8);
  };

  const handlePlayFullBarakhadi = async () => {
    if (isPlayingSequence) return;
    setIsPlayingSequence(true);

    for (let i = 0; i < barakhadiList.length; i++) {
      const item = barakhadiList[i];
      await speakText(item.charCombined, 'marathi', 0.85);
      // Small pause between letters
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    setIsPlayingSequence(false);
    playSuccessSound();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 lg:p-8 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200 space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5" />
          Back to Progression Map
        </button>

        <div className="text-center">
          <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest">
            मराठी बाराखडी व स्वरचिन्हे (Matra & Sounds)
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            मराठी मात्रा आणि १२-खडी आवाज
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('matras')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === 'matras'
                ? 'bg-amber-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>स्वरचिन्हे / मात्रा (All Matras)</span>
          </button>

          <button
            onClick={() => setActiveTab('generator')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === 'generator'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>बाराखडी चार्ट (12-Khadi Grid)</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ALL MATRAS & SOUND EXPLANATIONS */}
      {activeTab === 'matras' && (
        <div className="space-y-6">
          
          {/* Matra Selector Horizontal Ribbon */}
          <div className="overflow-x-auto pb-2">
            <div className="flex items-center gap-2 min-w-max">
              {MARATHI_MATRAS.map((m, idx) => {
                const isSelected = idx === selectedMatraIndex;
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMatraIndex(idx)}
                    className={`px-3.5 py-2.5 rounded-2xl font-black text-sm transition transform flex flex-col items-center gap-0.5 border ${
                      isSelected
                        ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg scale-105 border-amber-400 ring-2 ring-amber-300'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-xl leading-none">{m.symbol}</span>
                    <span className="text-[10px] opacity-90">{m.vowelBase}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Matra Detailed Showcase Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-teal-500/10 border-2 border-amber-500/30">
            
            {/* Left Big Matra Symbol & Audio Button */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 rounded-3xl border border-amber-200 dark:border-slate-700 shadow-md text-center space-y-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center text-5xl sm:text-6xl font-black shadow-lg shadow-amber-500/30">
                {selectedMatra.symbol}
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {selectedMatra.nameMarathi}
                </h3>
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  स्वर: {selectedMatra.vowelBase} • आवाज: {selectedMatra.soundIpa}
                </p>
                <p className="text-xs font-urdu font-medium text-slate-600 dark:text-slate-300 mt-1" dir="rtl">
                  {selectedMatra.soundUrdu}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full pt-2">
                <button
                  onClick={() => handlePlaySound(selectedMatra.audioExample)}
                  className="flex-1 py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition active:scale-95"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>आवाज ऐका ({selectedMatra.audioExample})</span>
                </button>

                {onOpenWritingPad && (
                  <button
                    onClick={() => onOpenWritingPad(selectedMatra.audioExample)}
                    className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 transition"
                    title="Write on Slate"
                  >
                    <PenTool className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Explanation & Examples */}
            <div className="lg:col-span-8 space-y-5">
              
              {/* Formula Banner */}
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  नियम व जोडणी (Phonetic Rule):
                </span>
                <span className="text-2xl font-black bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
                  {selectedMatra.formulaExample}
                </span>
              </div>

              {/* Explanations in 3 Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Marathi */}
                <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[11px] font-black text-amber-700 dark:text-amber-300">
                    मराठी स्पष्टीकरण (Marathi Rule)
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    {selectedMatra.explanationMarathi}
                  </p>
                </div>

                {/* Urdu */}
                <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1" dir="rtl">
                  <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-300">
                    اردو میں وضاحت (Urdu Explanation)
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-urdu font-medium">
                    {selectedMatra.explanationUrdu}
                  </p>
                </div>
              </div>

              {/* Example Words with this Matra */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  या मात्रेचे सोपे शब्द (Sample Words):
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {selectedMatra.exampleWords.map((ex, i) => (
                    <div
                      key={i}
                      onClick={() => handlePlaySound(ex.word)}
                      className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 hover:border-amber-400 cursor-pointer shadow-xs transition group text-center space-y-1"
                    >
                      <div className="text-xl font-black text-slate-900 dark:text-white group-hover:text-amber-600 transition">
                        {ex.word}
                      </div>
                      <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {ex.roman}
                      </div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                        {ex.meaning} ({ex.urdu})
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Quick Summary Grid of All 12 Matras */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              सर्व १२ स्वरचिन्हे आणि त्यांचे आवाज (Quick Overview):
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {MARATHI_MATRAS.map((m, idx) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMatraIndex(idx)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition text-center space-y-1 ${
                    idx === selectedMatraIndex
                      ? 'bg-amber-500/15 border-amber-500 shadow-md ring-2 ring-amber-400'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
                    {m.symbol}
                  </div>
                  <div className="text-xs font-black text-slate-900 dark:text-white truncate">
                    {m.nameMarathi.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">
                    {m.formulaExample}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: INTERACTIVE 12-KHADI GENERATOR & SEQUENCER */}
      {activeTab === 'generator' && (
        <div className="space-y-6">
          
          {/* Consonant Selector Ribbon */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                व्यंजन निवडा (Select Consonant):
              </span>
              <button
                onClick={handlePlayFullBarakhadi}
                disabled={isPlayingSequence}
                className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white shadow-md flex items-center gap-1.5 transition active:scale-95 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isPlayingSequence ? 'वाचत आहे...' : `संपूर्ण बाराखडी ऐका (${selectedConsonant})`}</span>
              </button>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="flex items-center gap-1.5 min-w-max">
                {MARATHI_CONSONANTS.map((c) => {
                  const isSelected = c.char === selectedConsonant;
                  return (
                    <button
                      key={c.char}
                      onClick={() => setSelectedConsonant(c.char)}
                      className={`w-10 h-10 rounded-2xl text-base font-black transition transform flex items-center justify-center border ${
                        isSelected
                          ? 'bg-emerald-600 text-white shadow-md scale-110 border-emerald-500 ring-2 ring-emerald-400'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      {c.char}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Generated 12-Khadi Letter Grid */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  '{selectedConsonant}' ची बाराखडी (Barakhadi for {selectedConsonant})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  प्रत्येक अक्षरावर क्लिक करून उच्चार व जोडणी ऐका.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {barakhadiList.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handlePlaySound(item.charCombined)}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 hover:border-emerald-500 hover:shadow-lg cursor-pointer transition text-center space-y-2 group"
                >
                  <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
                    {item.charCombined}
                  </div>
                  
                  <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    {item.signName}
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {item.formula}
                  </div>

                  <div className="pt-1 flex items-center justify-center gap-1.5 border-t border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600 group-hover:animate-bounce" />
                    <span>{item.romanSound}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
