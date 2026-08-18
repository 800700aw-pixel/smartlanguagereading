import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  Sparkles, 
  ArrowLeft, 
  BookOpen, 
  PenTool, 
  Layers, 
  HelpCircle,
  Play,
  CheckCircle2,
  VolumeX,
  Languages
} from 'lucide-react';
import { UserProgress } from '../types';
import { 
  ENGLISH_PHONICS_RULES, 
  ENGLISH_CONSONANTS_LIST, 
  generateEnglishPhonicsRow, 
  EnglishPhonicsFamily 
} from '../data/englishPhonicsData';
import { speakText, playSuccessSound } from '../utils/speech';

interface EnglishPhonicsViewProps {
  progress: UserProgress;
  initialTab?: 'rules' | 'matrix';
  onBackToMap: () => void;
  onOpenWritingPad?: (char: string) => void;
  onOpenGames?: () => void;
}

export const EnglishPhonicsView: React.FC<EnglishPhonicsViewProps> = ({
  progress,
  initialTab = 'matrix',
  onBackToMap,
  onOpenWritingPad,
  onOpenGames
}) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'matrix'>(initialTab);
  const [selectedRuleIndex, setSelectedRuleIndex] = useState(0);
  const [selectedConsonant, setSelectedConsonant] = useState('B');
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [activeSpeakingWord, setActiveSpeakingWord] = useState<string | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const selectedRule = ENGLISH_PHONICS_RULES[selectedRuleIndex] || ENGLISH_PHONICS_RULES[0];
  const phonicsList = generateEnglishPhonicsRow(selectedConsonant);

  const handlePlaySound = async (text: string) => {
    setActiveSpeakingWord(text);
    await speakText(text, 'english', 0.85);
    setActiveSpeakingWord(null);
  };

  const handlePlayFullPhonicsRow = async () => {
    if (isPlayingSequence) return;
    setIsPlayingSequence(true);

    for (let i = 0; i < phonicsList.length; i++) {
      const item = phonicsList[i];
      setActiveSpeakingWord(item.combination);
      await speakText(`${item.combination}, as in ${item.exampleWord}`, 'english', 0.85);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    setActiveSpeakingWord(null);
    setIsPlayingSequence(false);
    playSuccessSound();
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 lg:p-8 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200 space-y-6">
      
      {/* Top Navigation & Primary Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-4 py-2.5 rounded-2xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition active:scale-95 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5" />
          <span>Back to Roadmap (मुख्य रोडमॅप)</span>
        </button>

        {/* Big Dual Tab Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black transition flex items-center gap-2 ${
              activeTab === 'matrix'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 scale-102'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>📊 Sound Matrix Grid (इंग्रजी बाराखडी)</span>
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black transition flex items-center gap-2 ${
              activeTab === 'rules'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 scale-102'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>✨ Phonics Rules & Sounds (ध्वनि नियम)</span>
          </button>
        </div>
      </div>

      {/* Hero Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-cyan-300 text-cyan-950 flex items-center gap-1 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" />
                English Phonics & Sound System
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 text-white">
                {activeTab === 'matrix' ? 'Sound Matrix Grid (Barakhadi)' : 'Vowel & Blend Rules'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">
              {activeTab === 'matrix' ? 'English Consonant-Vowel Sound Matrix' : 'English Phonics Rules & Phonetics Guide'}
            </h1>
            <p className="text-xs text-blue-100 max-w-2xl leading-relaxed">
              {activeTab === 'matrix' 
                ? 'Practice English sounds for every consonant letter (Ba, Be, Bi, Bo, Bu...) across Short Vowels, Long Vowels, and Magic E patterns with clear pronunciation audio and slate writing.'
                : 'Master phonics patterns: Short Vowels (a, e, i, o, u), Magic E rules, Consonant Digraphs (sh, ch, th, ph), and Blends with Marathi/Hindi and Urdu phonetic explanations.'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {onOpenGames && (
              <button
                onClick={onOpenGames}
                className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 transition active:scale-95 shadow-md"
              >
                <span>🎵 Rhyming Words Game</span>
              </button>
            )}
            <button
              onClick={() => handlePlaySound(activeTab === 'matrix' ? `Consonant ${selectedConsonant} Sound Matrix` : selectedRule.title)}
              className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-xs font-black backdrop-blur-xs flex items-center gap-1.5 border border-white/20 transition active:scale-95 shadow-sm"
            >
              <Volume2 className="w-4 h-4 text-cyan-300" />
              <span>Listen Title</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW 1: FULL SOUND MATRIX GENERATOR (Ba, Be, Bi, Bo, Bu...) */}
      {/* ========================================================================= */}
      {activeTab === 'matrix' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Consonant Selector Section */}
          <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                  Step 1: Select English Consonant Letter (व्यंजन अक्षर निवडा):
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Click any consonant below to view its complete 11-sound barakhadi grid:
                </p>
              </div>

              <button
                onClick={handlePlayFullPhonicsRow}
                disabled={isPlayingSequence}
                className="px-4 py-2 rounded-2xl text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md flex items-center gap-2 transition active:scale-95 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isPlayingSequence ? `Playing "${selectedConsonant}" Sounds...` : `▶ Play All "${selectedConsonant}" Sounds Series`}</span>
              </button>
            </div>

            {/* Consonants Ribbon / Grid */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ENGLISH_CONSONANTS_LIST.map((c) => {
                const isSelected = selectedConsonant === c;
                return (
                  <button
                    key={c}
                    onClick={() => {
                      setSelectedConsonant(c);
                      handlePlaySound(c);
                    }}
                    className={`h-10 min-w-10 px-3.5 rounded-2xl font-black text-sm transition flex items-center justify-center border shadow-xs ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-700 shadow-md shadow-blue-600/30 scale-108 ring-2 ring-blue-400'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sound Matrix Grid for the Selected Consonant */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black text-base flex items-center justify-center shadow-sm">
                  {selectedConsonant}
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Letter "{selectedConsonant}" Phonics Matrix (बाराखडी तक्ता)
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Click any sound card to hear native English audio pronunciation
                  </span>
                </div>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                11 Sound Variations
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
              {phonicsList.map((item, idx) => {
                const isSpeaking = activeSpeakingWord === item.combination;
                return (
                  <div
                    key={idx}
                    onClick={() => handlePlaySound(`${item.combination}, ${item.exampleWord}`)}
                    className={`cursor-pointer p-4 rounded-3xl bg-white dark:bg-slate-900 border-2 transition text-center space-y-2 group relative shadow-sm hover:shadow-lg active:scale-96 ${
                      isSpeaking
                        ? 'border-blue-500 ring-4 ring-blue-500/20 bg-blue-50/50 dark:bg-blue-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-extrabold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate">
                        {item.vowel}
                      </span>
                      <Volume2 className={`w-3.5 h-3.5 transition ${isSpeaking ? 'text-blue-600 animate-pulse' : 'text-slate-400 group-hover:text-blue-500'}`} />
                    </div>

                    <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition tracking-wide py-1">
                      {item.combination}
                    </div>

                    <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {item.ipaSound}
                    </div>

                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {item.hindiSound}
                    </div>

                    <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 py-1.5 px-2 rounded-xl border border-emerald-200 dark:border-emerald-900/60 flex items-center justify-center gap-1">
                      <span>eg: <strong>{item.exampleWord}</strong></span>
                    </div>

                    {onOpenWritingPad && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenWritingPad(item.exampleWord);
                        }}
                        className="mt-2 w-full py-1.5 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-300 text-[10px] font-extrabold flex items-center justify-center gap-1 transition shadow-xs"
                        title="Write on Slate"
                      >
                        <PenTool className="w-3 h-3" />
                        <span>Write on Slate</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: PHONICS RULES EXPLORER (Short/Long Vowels, Digraphs, Blends) */}
      {/* ========================================================================= */}
      {activeTab === 'rules' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Rules Selector Grid */}
          <div>
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2.5">
              Select Phonics Rule to Master (नियम निवडा):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-2.5">
              {ENGLISH_PHONICS_RULES.map((rule, idx) => {
                const isSelected = selectedRuleIndex === idx;
                return (
                  <button
                    key={rule.id}
                    onClick={() => {
                      setSelectedRuleIndex(idx);
                      handlePlaySound(rule.exampleWords[0]?.word || rule.title);
                    }}
                    className={`p-3 rounded-2xl font-black text-left transition flex flex-col justify-between border ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-700 shadow-md shadow-blue-600/30 scale-102 ring-2 ring-blue-400/50'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-xs font-black truncate">{rule.symbolOrPattern}</span>
                    <span className={`text-[10px] font-semibold mt-1 truncate ${isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                      {rule.ipaSound}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Rule Detail Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Big Card: Symbol, Formula & Sounds */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/80 border-2 border-blue-200 dark:border-slate-700 space-y-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full text-xs font-black bg-blue-600 text-white shadow-xs">
                  {selectedRule.symbolOrPattern}
                </span>
                <button
                  onClick={() => handlePlaySound(selectedRule.exampleWords[0]?.word || selectedRule.title)}
                  className="p-2.5 rounded-2xl bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm hover:scale-105 transition"
                  title="Play Sound"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Big Sound Visual */}
              <div className="text-center py-5 bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-inner">
                <div className="text-5xl sm:text-6xl font-black text-blue-600 dark:text-blue-400 font-sans mb-1">
                  {selectedRule.symbolOrPattern.split(' ')[0]}
                </div>
                <div className="text-base font-black text-slate-800 dark:text-slate-100">
                  {selectedRule.title}
                </div>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-0.5">
                  Sound: {selectedRule.ipaSound}
                </div>
              </div>

              {/* Formula & Equivalent */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Phonics Pattern Formula</div>
                  <div className="text-sm font-black text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {selectedRule.ruleFormula}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">हिंदी / मराठी समतुल्य आवाज</div>
                  <div className="text-sm font-bold text-amber-700 dark:text-amber-400 mt-0.5">
                    {selectedRule.hindiSound}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">اردو مساوی تلفظ</div>
                  <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mt-0.5" dir="rtl">
                    {selectedRule.urduSound}
                  </div>
                </div>
              </div>

              {/* Slate Practice Trigger */}
              {onOpenWritingPad && (
                <button
                  onClick={() => onOpenWritingPad(selectedRule.exampleWords[0]?.word || 'cat')}
                  className="w-full py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition active:scale-98"
                >
                  <PenTool className="w-4 h-4" />
                  <span>Practice on Slate ("{selectedRule.exampleWords[0]?.word}")</span>
                </button>
              )}
            </div>

            {/* Right Card: Multi-language Explanation & Real Example Words */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Detailed Explanations */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-500" />
                  <span>Phonics Rule Breakdown (नियम व स्पष्टीकरण)</span>
                </h3>

                {/* English Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-blue-600 dark:text-blue-400">English Rule:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {selectedRule.explanationEnglish}
                  </p>
                </div>

                {/* Hindi Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400">हिंदी / मराठी नियम:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {selectedRule.explanationHindi}
                  </p>
                </div>

                {/* Urdu Explanation */}
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1" dir="rtl">
                  <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 text-right">اردو میں وضاحت:</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-right">
                    {selectedRule.explanationUrdu}
                  </p>
                </div>
              </div>

              {/* Real Word Examples for this Phonics Rule */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Example Words (क्लिक करून उच्चार ऐका):
                  </span>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-bold">
                    Click to hear audio
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedRule.exampleWords.map((ex, idx) => (
                    <div
                      key={idx}
                      onClick={() => handlePlaySound(ex.word)}
                      className="cursor-pointer p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 shadow-sm hover:shadow-md transition text-center space-y-1 group active:scale-95"
                    >
                      <div className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition lowercase">
                        {ex.word}
                      </div>
                      <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {ex.phonetics}
                      </div>
                      <div className="text-[11px] text-amber-700 dark:text-amber-400 truncate">
                        {ex.meaningHindi}
                      </div>
                      <div className="text-xs text-emerald-600 font-medium font-serif" dir="rtl">
                        {ex.meaningUrdu}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
