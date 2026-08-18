import React, { useState, useEffect, useMemo } from 'react';
import { UserProgress, LanguageId, ReadingWord } from '../types';
import { WORDS_DATA, LETTERS_DATA } from '../data/readingData';
import { RHYMING_DATA, RhymingFamilyGroup, RhymingWordItem } from '../data/rhymingWordsData';
import { LANGUAGES } from '../data/languages';
import { fontMap } from '../data/readingStages';
import { 
  speakText, 
  playPopSound, 
  playWrongSound, 
  playVictorySound, 
  playSuccessSound, 
  playCardFlipSound, 
  playXpSound 
} from '../utils/speech';
import { 
  Gamepad2, 
  Volume2, 
  Sparkles, 
  RotateCcw, 
  Trophy, 
  Flame, 
  Star, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  Layers, 
  Puzzle, 
  Timer,
  Zap,
  Music,
  HelpCircle,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface EducationalGamesHubProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onBackToDashboard: () => void;
}

type GameMode = 'listen_match' | 'word_builder' | 'rhyming_match' | 'balloon_pop' | 'memory_flip' | 'speed_reader';

export function EducationalGamesHub({
  progress,
  onUpdateProgress,
  onBackToDashboard
}: EducationalGamesHubProps) {
  const currentLang = progress.selectedLanguage || 'urdu';
  const langConfig = LANGUAGES[currentLang] || LANGUAGES.urdu;
  const currentFont = fontMap[currentLang] || fontMap.urdu;

  const [activeGame, setActiveGame] = useState<GameMode>(
    currentLang === 'english' ? 'rhyming_match' : 'listen_match'
  );
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [roundKey, setRoundKey] = useState<number>(0);

  // Available words and letters for selected language
  const availableWords = useMemo(() => {
    const list = WORDS_DATA.filter((w) => w.language === currentLang);
    return list.length > 0 ? list : WORDS_DATA.filter((w) => w.language === 'urdu');
  }, [currentLang]);

  const availableLetters = useMemo(() => {
    const list = LETTERS_DATA.filter((l) => l.language === currentLang);
    return list.length > 0 ? list : LETTERS_DATA.filter((l) => l.language === 'urdu');
  }, [currentLang]);

  // Award XP and score helper
  const addGamePoints = (points: number) => {
    setScore((prev) => prev + points);
    setStreak((prev) => {
      const next = prev + 1;
      if (next > bestStreak) setBestStreak(next);
      return next;
    });
    playXpSound();
    onUpdateProgress((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + points,
    }));
  };

  const resetStreak = () => {
    setStreak(0);
    playWrongSound();
  };

  const handleNextRound = () => {
    setRoundKey((k) => k + 1);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6" style={{ fontFamily: currentFont }}>
      {/* Top Game Bar */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white p-5 rounded-3xl shadow-xl border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <button
            onClick={onBackToDashboard}
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-2xl transition flex items-center gap-1.5 text-xs font-bold text-slate-200"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>ڈیش بورڈ</span>
          </button>

          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-2xl shadow-inner">
              🎮
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-wide text-white">
                  {currentLang === 'urdu' ? 'تعلیمی کھیل و مشق گاہ' :
                   currentLang === 'marathi' ? 'शैक्षणिक खेळ व सराव' :
                   currentLang === 'hindi' ? 'शैक्षणिक खेल व अभ्यास' : 'Language Games Arena'}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-white/20 text-amber-300">
                  {langConfig.flag} {langConfig.name}
                </span>
              </div>
              <p className="text-xs text-indigo-200 mt-0.5">
                {currentLang === 'urdu' ? 'کھیل ہی کھیل میں حروف و الفاظ کی روانی سیکھیں' :
                 currentLang === 'marathi' ? 'खेळता खेळता शब्द व अक्षरांची अचूक ओळख शिका' :
                 currentLang === 'hindi' ? 'खेल-खेल में शब्द व अक्षर पहचान सीखें' : 'Interactive Phonics & Reading Games'}
              </p>
            </div>
          </div>
        </div>

        {/* Score & Streak Stats */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-black/30 backdrop-blur px-3.5 py-2 rounded-2xl border border-white/10">
            <Trophy className="w-4 h-4 text-amber-400" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-300">پوائنٹس (Score)</div>
              <div className="text-sm font-black text-amber-300">{score} XP</div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-black/30 backdrop-blur px-3.5 py-2 rounded-2xl border border-white/10">
            <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-300">مسلسل درست (Streak)</div>
              <div className="text-sm font-black text-orange-300">🔥 {streak}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Game Mode Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <button
          onClick={() => { setActiveGame('rhyming_match'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'rhyming_match'
              ? 'bg-gradient-to-br from-amber-500 via-orange-500 to-pink-600 text-white shadow-lg border-amber-300 scale-[1.02] ring-2 ring-amber-400/40'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">🎵</div>
          <span>
            {currentLang === 'urdu' ? 'ہم قافیہ لفظ' :
             currentLang === 'marathi' ? 'यमक जुळवा' :
             currentLang === 'hindi' ? 'तुकबंदी शब्द' : 'Rhyming Words'}
          </span>
          {currentLang === 'english' && (
            <span className="text-[9px] px-1.5 py-0.2 bg-amber-400/30 text-amber-200 rounded-full font-bold">
              Phonics
            </span>
          )}
        </button>

        <button
          onClick={() => { setActiveGame('listen_match'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'listen_match'
              ? 'bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-lg border-indigo-400 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">🎧</div>
          <span>
            {currentLang === 'urdu' ? 'سنو اور چنو' :
             currentLang === 'marathi' ? 'ऐका व ओळखा' :
             currentLang === 'hindi' ? 'सुनो और चुनो' : 'Listen & Pick'}
          </span>
        </button>

        <button
          onClick={() => { setActiveGame('word_builder'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'word_builder'
              ? 'bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-lg border-teal-400 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">🧩</div>
          <span>
            {currentLang === 'urdu' ? 'لفظ جوڑو' :
             currentLang === 'marathi' ? 'शब्द बनवा' :
             currentLang === 'hindi' ? 'शब्द बनाओ' : 'Word Builder'}
          </span>
        </button>

        <button
          onClick={() => { setActiveGame('balloon_pop'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'balloon_pop'
              ? 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg border-rose-400 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">🎈</div>
          <span>
            {currentLang === 'urdu' ? 'غبارے پھوڑو' :
             currentLang === 'marathi' ? 'फुगे फोडा' :
             currentLang === 'hindi' ? 'गुब्बारे फोड़ो' : 'Balloon Pop'}
          </span>
        </button>

        <button
          onClick={() => { setActiveGame('memory_flip'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'memory_flip'
              ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-lg border-cyan-400 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-cyan-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">🃏</div>
          <span>
            {currentLang === 'urdu' ? 'جوڑے ملاؤ' :
             currentLang === 'marathi' ? 'जोड्या लावा' :
             currentLang === 'hindi' ? 'जोड़े मिलाओ' : 'Memory Match'}
          </span>
        </button>

        <button
          onClick={() => { setActiveGame('speed_reader'); handleNextRound(); }}
          className={`p-3 rounded-2xl font-black text-xs transition flex flex-col items-center justify-center gap-1.5 border ${
            activeGame === 'speed_reader'
              ? 'bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-lg border-violet-400 scale-[1.02]'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="text-xl">⚡</div>
          <span>
            {currentLang === 'urdu' ? 'تیز رفتار ریڈر' :
             currentLang === 'marathi' ? 'जलद वाचन' :
             currentLang === 'hindi' ? 'तीव्र गति पठन' : 'Speed Reader'}
          </span>
        </button>
      </div>

      {/* Active Game Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 min-h-[460px] flex flex-col justify-between">
        {activeGame === 'rhyming_match' && (
          <RhymingWordsGame
            key={`rm-${roundKey}`}
            language={currentLang}
            fontFamily={currentFont}
            onCorrect={() => addGamePoints(20)}
            onWrong={resetStreak}
            onNext={handleNextRound}
          />
        )}

        {activeGame === 'listen_match' && (
          <ListenMatchGame
            key={`lm-${roundKey}`}
            words={availableWords}
            language={currentLang}
            fontFamily={currentFont}
            onCorrect={() => addGamePoints(15)}
            onWrong={resetStreak}
            onNext={handleNextRound}
          />
        )}

        {activeGame === 'word_builder' && (
          <WordBuilderGame
            key={`wb-${roundKey}`}
            words={availableWords}
            language={currentLang}
            fontFamily={currentFont}
            onCorrect={() => addGamePoints(25)}
            onWrong={resetStreak}
            onNext={handleNextRound}
          />
        )}

        {activeGame === 'balloon_pop' && (
          <BalloonPopGame
            key={`bp-${roundKey}`}
            words={availableWords}
            letters={availableLetters}
            language={currentLang}
            fontFamily={currentFont}
            onCorrect={() => addGamePoints(10)}
            onWrong={resetStreak}
            onNext={handleNextRound}
          />
        )}

        {activeGame === 'memory_flip' && (
          <MemoryFlipGame
            key={`mf-${roundKey}`}
            words={availableWords}
            language={currentLang}
            fontFamily={currentFont}
            onCompleteMatch={() => addGamePoints(40)}
            onRestart={handleNextRound}
          />
        )}

        {activeGame === 'speed_reader' && (
          <SpeedReaderGame
            key={`sr-${roundKey}`}
            words={availableWords}
            language={currentLang}
            fontFamily={currentFont}
            onWordRead={() => addGamePoints(5)}
            onRestart={handleNextRound}
          />
        )}
      </div>
    </div>
  );
}

// ============================================================
// GAME 1: LISTEN & MATCH (سنو اور پہچانو / ऐका आणि ओळखा)
// ============================================================
interface ListenMatchGameProps {
  words: ReadingWord[];
  language: LanguageId;
  fontFamily: string;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
}

const ListenMatchGame: React.FC<ListenMatchGameProps> = ({
  words,
  language,
  fontFamily,
  onCorrect,
  onWrong,
  onNext
}) => {
  const [selectedWord, setSelectedWord] = useState<ReadingWord | null>(null);
  const [options, setOptions] = useState<ReadingWord[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(false);

  // Initialize round
  useEffect(() => {
    if (!words || words.length === 0) return;
    const target = words[Math.floor(Math.random() * words.length)];
    setSelectedWord(target);

    // Pick 3 random wrong options
    const others = words.filter((w) => w.id !== target.id);
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    const roundOptions = [target, ...shuffledOthers].sort(() => Math.random() - 0.5);
    setOptions(roundOptions);

    setSelectedChoice(null);
    setIsAnswered(false);
    setIsCorrectAnswer(false);

    // Auto play target audio after tiny delay
    const timer = setTimeout(() => {
      speakText(target.native, language);
    }, 400);

    return () => clearTimeout(timer);
  }, [words, language]);

  const handlePlaySound = () => {
    if (selectedWord) {
      speakText(selectedWord.native, language);
    }
  };

  const handleSelectChoice = (word: ReadingWord) => {
    if (isAnswered || !selectedWord) return;
    setSelectedChoice(word.id);
    setIsAnswered(true);

    if (word.id === selectedWord.id) {
      setIsCorrectAnswer(true);
      playVictorySound();
      onCorrect();
    } else {
      setIsCorrectAnswer(false);
      onWrong();
    }
  };

  if (!selectedWord) return null;

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6">
      {/* Top Prompt Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-4 py-1.5 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>
            {language === 'urdu' ? 'آواز سنیں اور درست لفظ پر کلک کریں' :
             language === 'marathi' ? 'आवाज ऐका आणि अचूक शब्दावर क्लिक करा' :
             language === 'hindi' ? 'ध्वनि सुनें और सही शब्द चुनें' : 'Listen carefully and select the matching word'}
          </span>
        </div>

        {/* Big Audio Speaker Button */}
        <div className="flex justify-center">
          <button
            onClick={handlePlaySound}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center gap-1 group ring-4 ring-indigo-200 dark:ring-indigo-900"
          >
            <Volume2 className="w-9 h-9 animate-bounce" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-100">آواز سنیں</span>
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {language === 'urdu' ? 'دوبارہ سننے کے لیے اسپیکر پر ٹیپ کریں' :
           language === 'marathi' ? 'पुन्हा ऐकण्यासाठी स्पीकरवर दाबा' :
           language === 'hindi' ? 'पुनः सुनने के लिए स्पीकर दबाएं' : 'Tap to replay speech sound'}
        </p>
      </div>

      {/* 4 Word Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto w-full">
        {options.map((option) => {
          let cardStyle = 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:shadow-md';
          
          if (isAnswered) {
            if (option.id === selectedWord.id) {
              cardStyle = 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 ring-2 ring-emerald-500 text-emerald-900 dark:text-emerald-200 shadow-md scale-[1.02]';
            } else if (option.id === selectedChoice) {
              cardStyle = 'bg-rose-50 dark:bg-rose-950/70 border-rose-500 ring-2 ring-rose-500 text-rose-900 dark:text-rose-200';
            } else {
              cardStyle = 'opacity-40 border-slate-200 dark:border-slate-800';
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelectChoice(option)}
              disabled={isAnswered}
              className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-between text-left rtl:text-right ${cardStyle}`}
            >
              <div className="space-y-1">
                <div className="text-3xl font-black text-slate-900 dark:text-slate-100" style={{ fontFamily }}>
                  {option.native}
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {option.roman} • <span className="italic">{option.englishMeaning}</span>
                </div>
              </div>

              {isAnswered && option.id === selectedWord.id && (
                <CheckCircle2 className="w-7 h-7 text-emerald-500 animate-in zoom-in" />
              )}
              {isAnswered && option.id === selectedChoice && option.id !== selectedWord.id && (
                <XCircle className="w-7 h-7 text-rose-500 animate-in zoom-in" />
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="text-xs font-bold text-slate-500">
          {isAnswered && (
            <span>
              {isCorrectAnswer ? '🎉 شاباش! بالکل درست جواب!' : `❌ درست لفظ: ${selectedWord.native} (${selectedWord.roman})`}
            </span>
          )}
        </div>

        {isAnswered && (
          <button
            onClick={onNext}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl font-black text-sm shadow-md transition transform active:scale-95 flex items-center gap-2"
          >
            <span>اگلا سوال (Next)</span>
            <span className="rtl:rotate-180">➔</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// GAME 2: WORD BUILDER & SPELLER (لفظ جوڑو / शब्द बनवा)
// ============================================================
interface WordBuilderGameProps {
  words: ReadingWord[];
  language: LanguageId;
  fontFamily: string;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
}

const WordBuilderGame: React.FC<WordBuilderGameProps> = ({
  words,
  language,
  fontFamily,
  onCorrect,
  onWrong,
  onNext
}) => {
  const [targetWord, setTargetWord] = useState<ReadingWord | null>(null);
  const [scrambledLetters, setScrambledLetters] = useState<{ id: string; letter: string }[]>([]);
  const [placedLetters, setPlacedLetters] = useState<{ id: string; letter: string }[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    // Filter words with 2 to 4 breakdown parts
    const eligible = words.filter((w) => w.breakdown && w.breakdown.length >= 2 && w.breakdown.length <= 5);
    const target = eligible[Math.floor(Math.random() * eligible.length)] || words[0];
    setTargetWord(target);

    // Create letter tokens with unique IDs and scramble them
    const tokens = target.breakdown.map((l, i) => ({
      id: `tok-${i}-${l}-${Math.random()}`,
      letter: l,
    }));
    setScrambledLetters([...tokens].sort(() => Math.random() - 0.5));
    setPlacedLetters([]);
    setIsCompleted(false);
    setIsSuccess(false);

    // Audio hint
    const timer = setTimeout(() => {
      speakText(target.native, language);
    }, 300);
    return () => clearTimeout(timer);
  }, [words, language]);

  const handlePlaceLetter = (token: { id: string; letter: string }) => {
    playPopSound();
    speakText(token.letter, language);

    const newPlaced = [...placedLetters, token];
    setPlacedLetters(newPlaced);
    setScrambledLetters((prev) => prev.filter((t) => t.id !== token.id));

    // Check if fully placed
    if (targetWord && newPlaced.length === targetWord.breakdown.length) {
      const spelled = newPlaced.map((t) => t.letter).join('');
      const expected = targetWord.breakdown.join('');
      
      setIsCompleted(true);
      if (spelled === expected) {
        setIsSuccess(true);
        playVictorySound();
        onCorrect();
      } else {
        setIsSuccess(false);
        onWrong();
      }
    }
  };

  const handleRemoveLetter = (token: { id: string; letter: string }) => {
    playCardFlipSound();
    setPlacedLetters((prev) => prev.filter((t) => t.id !== token.id));
    setScrambledLetters((prev) => [...prev, token]);
    setIsCompleted(false);
  };

  const handleResetLetters = () => {
    if (!targetWord) return;
    const all = [...placedLetters, ...scrambledLetters];
    setPlacedLetters([]);
    setScrambledLetters(all.sort(() => Math.random() - 0.5));
    setIsCompleted(false);
    playCardFlipSound();
  };

  if (!targetWord) return null;

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 px-4 py-1.5 rounded-full text-xs font-bold border border-teal-200 dark:border-teal-800">
          <Puzzle className="w-3.5 h-3.5 text-teal-600" />
          <span>
            {language === 'urdu' ? 'نیچے دیے گئے حروف کو ترتیب سے جوڑ کر لفظ بنائیں' :
             language === 'marathi' ? 'खालील अक्षरे योग्य क्रमाने जुळवून शब्द तयार करा' :
             language === 'hindi' ? 'अक्षरों को सही क्रम में रखकर शब्द बनाइए' : 'Arrange the letter tiles to build the correct word'}
          </span>
        </div>

        {/* Word Clue Box */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => speakText(targetWord.native, language)}
            className="px-4 py-2 bg-teal-100 dark:bg-teal-900/60 hover:bg-teal-200 text-teal-800 dark:text-teal-200 rounded-2xl font-black text-sm flex items-center gap-2 transition"
          >
            <Volume2 className="w-4 h-4" />
            <span>{targetWord.roman}</span>
          </button>
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            معنی: {targetWord.englishMeaning}
          </span>
        </div>
      </div>

      {/* Answer Slots */}
      <div className="flex flex-col items-center justify-center space-y-4">
        <div
          dir={language === 'urdu' ? 'rtl' : 'ltr'}
          className="flex flex-wrap items-center justify-center gap-3 min-h-[90px] p-4 bg-slate-100 dark:bg-slate-800 rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 w-full max-w-lg"
        >
          {targetWord.breakdown.map((_, idx) => {
            const placed = placedLetters[idx];
            return (
              <div
                key={`slot-${idx}`}
                className="w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all relative"
              >
                {placed ? (
                  <button
                    onClick={() => handleRemoveLetter(placed)}
                    className="w-full h-full rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-black text-2xl shadow-md hover:scale-105 transition flex items-center justify-center"
                    style={{ fontFamily }}
                    title="Tap to remove"
                  >
                    {placed.letter}
                  </button>
                ) : (
                  <div className="w-full h-full rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold text-slate-400">
                    {idx + 1}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Complete Word Preview when correct */}
        {isCompleted && isSuccess && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-center animate-in zoom-in">
            <div className="text-4xl font-black text-emerald-700 dark:text-emerald-300" style={{ fontFamily }}>
              {targetWord.native}
            </div>
            <div className="text-xs font-bold text-emerald-600 mt-1">✨ مکمل لفظ: {targetWord.roman}</div>
          </div>
        )}
      </div>

      {/* Scrambled Available Letters */}
      <div className="space-y-3">
        <div className="text-center text-xs font-bold text-slate-500">
          {scrambledLetters.length > 0
            ? (language === 'urdu' ? 'حروف پر ٹیپ کریں:' : language === 'marathi' ? 'अक्षरांवर टॅप करा:' : language === 'hindi' ? 'अक्षरों पर टैप करें:' : 'Tap on letters:')
            : (language === 'urdu' ? 'تمام حروف منتخب ہو چکے ہیں' : language === 'marathi' ? 'सर्व अक्षरे निवडली गेली आहेत' : language === 'hindi' ? 'सभी अक्षर चुन लिए गए हैं' : 'All letters selected')}
        </div>
        <div
          dir={language === 'urdu' ? 'rtl' : 'ltr'}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {scrambledLetters.map((token) => (
            <button
              key={token.id}
              onClick={() => handlePlaceLetter(token)}
              className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 border-teal-400 dark:border-teal-600 text-slate-900 dark:text-slate-100 font-black text-2xl shadow-md hover:bg-teal-50 dark:hover:bg-slate-700 active:scale-95 transition-all flex items-center justify-center"
              style={{ fontFamily }}
            >
              {token.letter}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={handleResetLetters}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs flex items-center gap-1.5 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>دوبارہ کوشش (Reset)</span>
        </button>

        {isCompleted && (
          <button
            onClick={onNext}
            className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl font-black text-sm shadow-md transition transform active:scale-95 flex items-center gap-2"
          >
            <span>اگلا لفظ (Next)</span>
            <span className="rtl:rotate-180">➔</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// GAME 3: BALLOON POP PHONICS (غبارے پھوڑو / फुगे फोडा)
// ============================================================
interface BalloonPopGameProps {
  words: ReadingWord[];
  letters: any[];
  language: LanguageId;
  fontFamily: string;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
}

const BalloonPopGame: React.FC<BalloonPopGameProps> = ({
  words,
  letters,
  language,
  fontFamily,
  onCorrect,
  onWrong,
  onNext
}) => {
  const [targetItem, setTargetItem] = useState<{ id: string; text: string; sound: string } | null>(null);
  const [balloons, setBalloons] = useState<{ id: string; text: string; color: string; isPopped: boolean }[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);

  const balloonColors = [
    'from-rose-500 to-pink-600 border-rose-300',
    'from-blue-500 to-indigo-600 border-blue-300',
    'from-emerald-500 to-teal-600 border-emerald-300',
    'from-amber-500 to-orange-600 border-amber-300',
    'from-purple-500 to-violet-600 border-purple-300',
    'from-cyan-500 to-blue-600 border-cyan-300'
  ];

  useEffect(() => {
    // Pick pool items (letters + words)
    const pool = words.slice(0, 20).map((w) => ({ id: w.id, text: w.native, sound: w.roman }));
    if (pool.length === 0) return;

    const target = pool[Math.floor(Math.random() * pool.length)];
    setTargetItem(target);

    // Pick 5 other random items
    const others = pool.filter((p) => p.id !== target.id);
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 5);
    const all = [target, ...shuffledOthers].sort(() => Math.random() - 0.5);

    setBalloons(
      all.map((item, idx) => ({
        id: `b-${item.id}-${idx}`,
        text: item.text,
        color: balloonColors[idx % balloonColors.length],
        isPopped: false,
      }))
    );

    setPoppedCount(0);

    const timer = setTimeout(() => {
      speakText(target.text, language);
    }, 300);
    return () => clearTimeout(timer);
  }, [words, language]);

  const handlePop = (balloon: { id: string; text: string }) => {
    if (!targetItem) return;
    playPopSound();

    if (balloon.text === targetItem.text) {
      playVictorySound();
      setBalloons((prev) =>
        prev.map((b) => (b.id === balloon.id ? { ...b, isPopped: true } : b))
      );
      setPoppedCount((c) => c + 1);
      onCorrect();
      setTimeout(onNext, 1200);
    } else {
      onWrong();
    }
  };

  if (!targetItem) return null;

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 px-4 py-1.5 rounded-full text-xs font-bold border border-pink-200 dark:border-pink-800">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          <span>
            {language === 'urdu' ? `غبارہ تلاش کریں جو کہتا ہے: "${targetItem.text}"` :
             language === 'marathi' ? `"${targetItem.text}" असणारा योग्य फुगा फोडा!` :
             language === 'hindi' ? `"${targetItem.text}" वाला गुब्बारा फोड़िए!` : `Pop the balloon with: "${targetItem.text}"`}
          </span>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => speakText(targetItem.text, language)}
            className="px-5 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-full text-sm font-black shadow-md flex items-center gap-2 transition active:scale-95"
          >
            <Volume2 className="w-4 h-4 animate-bounce" />
            <span>آواز سنیں: {targetItem.sound}</span>
          </button>
        </div>
      </div>

      {/* Floating Balloons Arena */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl mx-auto w-full py-4">
        {balloons.map((balloon) => {
          if (balloon.isPopped) {
            return (
              <div
                key={balloon.id}
                className="h-28 rounded-3xl flex items-center justify-center bg-slate-100 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700 text-2xl opacity-40 animate-out fade-out zoom-out duration-300"
              >
                💥
              </div>
            );
          }

          return (
            <button
              key={balloon.id}
              onClick={() => handlePop(balloon)}
              className={`h-28 rounded-3xl bg-gradient-to-br ${balloon.color} text-white shadow-xl hover:scale-110 active:scale-90 transition-all flex flex-col items-center justify-center p-2 relative group border-2 ring-2 ring-white/30`}
            >
              <div className="text-3xl font-black drop-shadow-md" style={{ fontFamily }}>
                {balloon.text}
              </div>
              <div className="w-2 h-2 rounded-full bg-white/40 absolute bottom-2"></div>
            </button>
          );
        })}
      </div>

      {/* Bottom Hint */}
      <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
        🎈 غبارے پر ٹیپ کرتے ہی وہ پھٹ جائے گا اور آپ کو پوائنٹس ملیں گے!
      </div>
    </div>
  );
}

// ============================================================
// GAME 4: MEMORY FLIP MATCH (جوڑے ملاؤ / जोड्या लावा)
// ============================================================
interface MemoryCard {
  id: string;
  pairId: string;
  content: string;
  subContent: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryFlipGameProps {
  words: ReadingWord[];
  language: LanguageId;
  fontFamily: string;
  onCompleteMatch: () => void;
  onRestart: () => void;
}

const MemoryFlipGame: React.FC<MemoryFlipGameProps> = ({
  words,
  language,
  fontFamily,
  onCompleteMatch,
  onRestart
}) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    // Pick 4 words to make 8 cards
    const sample = [...words].sort(() => Math.random() - 0.5).slice(0, 4);
    
    const deck: MemoryCard[] = [];
    sample.forEach((w, idx) => {
      // Native Script Card
      deck.push({
        id: `c-native-${idx}`,
        pairId: `pair-${idx}`,
        content: w.native,
        subContent: 'حرف/لفظ',
        isFlipped: false,
        isMatched: false,
      });
      // Roman/Meaning Card
      deck.push({
        id: `c-roman-${idx}`,
        pairId: `pair-${idx}`,
        content: w.roman,
        subContent: w.englishMeaning,
        isFlipped: false,
        isMatched: false,
      });
    });

    setCards(deck.sort(() => Math.random() - 0.5));
    setFlippedIds([]);
    setIsLocked(false);
  }, [words, language]);

  const handleCardClick = (card: MemoryCard) => {
    if (isLocked || card.isFlipped || card.isMatched || flippedIds.length >= 2) return;

    playCardFlipSound();
    const newFlipped = [...flippedIds, card.id];
    setFlippedIds(newFlipped);

    // Update flip state
    setCards((prev) =>
      prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c))
    );

    if (newFlipped.length === 2) {
      setIsLocked(true);
      const firstCard = cards.find((c) => c.id === newFlipped[0]);
      const secondCard = card;

      if (firstCard && firstCard.pairId === secondCard.pairId) {
        // MATCH!
        playVictorySound();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.pairId === firstCard.pairId ? { ...c, isMatched: true, isFlipped: true } : c
            )
          );
          setFlippedIds([]);
          setIsLocked(false);

          // Check if all matched
          const remaining = cards.filter(
            (c) => !c.isMatched && c.pairId !== firstCard.pairId
          );
          if (remaining.length === 0) {
            onCompleteMatch();
          }
        }, 500);
      } else {
        // NO MATCH
        playWrongSound();
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              newFlipped.includes(c.id) ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedIds([]);
          setIsLocked(false);
        }, 900);
      }
    }
  };

  const allMatched = cards.length > 0 && cards.every((c) => c.isMatched);

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold border border-amber-200 dark:border-amber-800">
          <Layers className="w-3.5 h-3.5 text-amber-500" />
          <span>
            {language === 'urdu' ? 'کارڈز پلٹیں اور لفظ کو اس کے تلفظ/معنی سے جوڑیں' :
             language === 'marathi' ? 'कार्डे उलटा आणि शब्दाची जोडी जुळवा' :
             language === 'hindi' ? 'कार्ड पलटकर सही जोड़ी मिलाइए' : 'Flip cards and find matching pairs'}
          </span>
        </div>
      </div>

      {/* 2x4 Memory Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-2xl mx-auto w-full">
        {cards.map((card) => {
          if (card.isMatched) {
            return (
              <div
                key={card.id}
                className="h-28 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 border-2 border-emerald-400 text-emerald-800 dark:text-emerald-300 flex flex-col items-center justify-center p-2 shadow-inner"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mb-1" />
                <div className="text-lg font-black" style={{ fontFamily }}>
                  {card.content}
                </div>
              </div>
            );
          }

          if (card.isFlipped) {
            return (
              <button
                key={card.id}
                className="h-28 rounded-2xl bg-white dark:bg-slate-800 border-2 border-indigo-500 shadow-lg text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-2 transform scale-105 transition-all"
              >
                <div className="text-2xl font-black" style={{ fontFamily }}>
                  {card.content}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 font-semibold truncate max-w-full">
                  {card.subContent}
                </div>
              </button>
            );
          }

          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card)}
              className="h-28 rounded-2xl bg-gradient-to-br from-indigo-700 to-purple-800 border-2 border-indigo-400/40 text-amber-300 flex flex-col items-center justify-center p-2 shadow-md hover:scale-105 transition-all group"
            >
              <div className="text-3xl group-hover:rotate-12 transition">🃏</div>
              <div className="text-[10px] font-black text-indigo-200 mt-1">؟ پلٹیں</div>
            </button>
          );
        })}
      </div>

      {/* Completion Banner */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
        <div>
          {allMatched && (
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
              🎉 تمام جوڑے مل گئے! +40 پوائنٹس مبارک!
            </span>
          )}
        </div>

        <button
          onClick={onRestart}
          className="px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-2xl font-bold text-xs shadow-md transition flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>نیا گیم (New Deck)</span>
        </button>
      </div>
    </div>
  );
};

// ============================================================
// GAME 5: SPEED FLASH READER (تیز رفتار ریڈر / जलद वाचन)
// ============================================================
interface SpeedReaderGameProps {
  words: ReadingWord[];
  language: LanguageId;
  fontFamily: string;
  onWordRead: () => void;
  onRestart: () => void;
}

const SpeedReaderGame: React.FC<SpeedReaderGameProps> = ({
  words,
  language,
  fontFamily,
  onWordRead,
  onRestart
}) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [readCount, setReadCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [shuffledWords, setShuffledWords] = useState<ReadingWord[]>([]);

  useEffect(() => {
    if (!words || words.length === 0) return;
    setShuffledWords([...words].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setReadCount(0);
    setTimeLeft(60);
    setIsActive(false);
  }, [words, language]);

  // Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      playVictorySound();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const currentCard = shuffledWords[currentIndex] || words[0];

  const handleStart = () => {
    setIsActive(true);
    playPopSound();
  };

  const handlePass = () => {
    if (!isActive) return;
    playPopSound();
    setReadCount((c) => c + 1);
    onWordRead();
    setCurrentIndex((i) => (i + 1) % shuffledWords.length);
  };

  const handleSkip = () => {
    if (!isActive) return;
    playCardFlipSound();
    setCurrentIndex((i) => (i + 1) % shuffledWords.length);
  };

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6">
      {/* Top Timer Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 px-4 py-1.5 rounded-full text-xs font-bold border border-violet-200 dark:border-violet-800">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>60 سیکنڈ تیز رفتار چیلنج</span>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-1.5 rounded-2xl font-black text-sm text-slate-800 dark:text-slate-200">
          <Timer className="w-4 h-4 text-violet-500 animate-pulse" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      {/* Main Flash Card Arena */}
      {!isActive && timeLeft === 60 ? (
        <div className="text-center space-y-4 py-8">
          <div className="text-5xl">⚡</div>
          <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">
            تیز رفتار ریڈنگ چیلنج کے لیے تیار ہیں؟
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            1 منٹ میں زیادہ سے زیادہ الفاظ بلند آواز میں پڑھیں اور اپنی روانی کو پرکھیں!
          </p>
          <button
            onClick={handleStart}
            className="px-8 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white rounded-2xl font-black text-base shadow-xl transition transform active:scale-95"
          >
            🚀 چیلنج شروع کریں (Start 60s)
          </button>
        </div>
      ) : timeLeft === 0 ? (
        <div className="text-center space-y-4 py-8 animate-in zoom-in">
          <div className="text-5xl">🏆</div>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">
            وقت ختم! بہترین کارکردگی!
          </h3>
          <div className="text-3xl font-black text-violet-600">
            {readCount} الفاظ مکمل!
          </div>
          <button
            onClick={onRestart}
            className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-bold text-xs transition"
          >
            دوبارہ کھیلیں (Play Again)
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Flash Card */}
          <div className="w-full max-w-md p-8 bg-gradient-to-br from-slate-50 to-indigo-50/50 dark:from-slate-800 dark:to-indigo-950/40 rounded-3xl border-2 border-indigo-200 dark:border-indigo-800 shadow-xl text-center space-y-3 relative">
            <button
              onClick={() => speakText(currentCard.native, language)}
              className="absolute top-4 right-4 rtl:left-4 rtl:right-auto p-2 bg-indigo-100 dark:bg-indigo-900/60 rounded-xl text-indigo-700 dark:text-indigo-300 hover:scale-110 transition"
              title="Speak word"
            >
              <Volume2 className="w-4 h-4" />
            </button>

            <div className="text-5xl font-black text-slate-900 dark:text-slate-100 tracking-wide" style={{ fontFamily }}>
              {currentCard.native}
            </div>
            <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {currentCard.roman}
            </div>
            <div className="text-xs text-slate-500 italic">
              {currentCard.englishMeaning}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleSkip}
              className="px-5 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-300 rounded-2xl font-bold text-xs transition"
            >
              آگے بڑھیں (Skip)
            </button>
            <button
              onClick={handlePass}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-black text-sm shadow-md transition transform active:scale-95 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>پڑھ لیا! (I Read It)</span>
            </button>
          </div>
        </div>
      )}

      {/* Footer Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-500">
        <span>پڑھے گئے الفاظ: {readCount}</span>
        <span>باقی وقت: {timeLeft}s</span>
      </div>
    </div>
  );
}

// ============================================================
// GAME: RHYMING WORDS MATCH (तुकबंदी शब्द / हम قافیہ / यमक)
// ============================================================
interface RhymingWordsGameProps {
  language: LanguageId;
  fontFamily: string;
  onCorrect: () => void;
  onWrong: () => void;
  onNext: () => void;
}

const RhymingWordsGame: React.FC<RhymingWordsGameProps> = ({
  language,
  fontFamily,
  onCorrect,
  onWrong,
  onNext
}) => {
  const families = useMemo(() => {
    const list = RHYMING_DATA[language] || RHYMING_DATA.english;
    return list.length > 0 ? list : RHYMING_DATA.english;
  }, [language]);

  const [currentFamilyIndex, setCurrentFamilyIndex] = useState<number>(() => {
    return Math.floor(Math.random() * families.length);
  });

  const activeFamily = families[currentFamilyIndex] || families[0];

  // Pick target word & correct rhyming buddy & 3 distractors
  const roundSetup = useMemo(() => {
    const target = activeFamily.targetWord;
    const rhymes = activeFamily.rhymingWords;
    const distractors = activeFamily.distractors;

    // Pick 1 correct rhyming partner
    const correctPartner = rhymes[Math.floor(Math.random() * rhymes.length)];

    // Pick 3 unique distractors
    const shuffledDistractors = [...distractors].sort(() => Math.random() - 0.5).slice(0, 3);

    // Combine and shuffle options
    const allOptions = [correctPartner, ...shuffledDistractors].sort(() => Math.random() - 0.5);

    return {
      target,
      correctPartner,
      options: allOptions
    };
  }, [activeFamily]);

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>('answering');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showExplorer, setShowExplorer] = useState<boolean>(false);

  // Play target word audio on start
  useEffect(() => {
    const timer = setTimeout(() => {
      speakText(roundSetup.target.word, language);
    }, 300);
    return () => clearTimeout(timer);
  }, [roundSetup.target.word, language]);

  const handleOptionClick = (item: RhymingWordItem) => {
    if (status === 'correct') return;

    setSelectedWord(item.word);
    speakText(item.word, language);

    const isMatch = item.family === roundSetup.target.family;

    if (isMatch) {
      setStatus('correct');
      playSuccessSound();
      onCorrect();

      if (language === 'english') {
        setFeedback(`🎉 Awesome! "${item.word}" rhymes with "${roundSetup.target.word}" (both end in ${roundSetup.target.family})!`);
      } else if (language === 'marathi') {
        setFeedback(`🎉 छान! "${item.word}" आणि "${roundSetup.target.word}" हे यमक जुळणारे शब्द आहेत!`);
      } else if (language === 'hindi') {
        setFeedback(`🎉 बहुत बढ़िया! "${item.word}" और "${roundSetup.target.word}" एक जैसी लय/तुकबंदी वाले शब्द हैं!`);
      } else {
        setFeedback(`🎉 زبردست! "${item.word}" اور "${roundSetup.target.word}" ہم آواز / ہم قافیہ الفاظ ہیں!`);
      }
    } else {
      setStatus('wrong');
      playWrongSound();
      onWrong();

      if (language === 'english') {
        setFeedback(`❌ "${item.word}" doesn't rhyme with "${roundSetup.target.word}". Listen to the ending sound and try again!`);
      } else if (language === 'marathi') {
        setFeedback(`❌ "${item.word}" चा उच्चार "${roundSetup.target.word}" शी जुळत नाही. पुन्हा प्रयत्न करा!`);
      } else if (language === 'hindi') {
        setFeedback(`❌ "${item.word}" की तुक "${roundSetup.target.word}" से नहीं मिलती। फिर से कोशिश करें!`);
      } else {
        setFeedback(`❌ "${item.word}" کا تلفظ "${roundSetup.target.word}" سے میل نہیں کھاتا۔ دوبارہ کوشش کریں!`);
      }
    }
  };

  const handleNextWord = () => {
    setSelectedWord(null);
    setStatus('answering');
    setFeedback(null);
    setCurrentFamilyIndex((prev) => (prev + 1) % families.length);
    onNext();
  };

  return (
    <div className="flex-1 flex flex-col justify-between space-y-6" style={{ fontFamily }}>
      {/* Top Banner & Prompt */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 p-4 rounded-3xl border border-amber-200 dark:border-amber-800/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-md">
            🎵
          </div>
          <div>
            <div className="text-xs font-black uppercase text-amber-800 dark:text-amber-300 tracking-wider">
              {language === 'english' ? 'Rhyming Phonics Challenge' :
               language === 'marathi' ? 'यमक जुळवणारा खेळ' :
               language === 'hindi' ? 'तुकबंदी शब्द खेल' : 'ہم قافیہ الفاظ چیلنج'}
            </div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {language === 'english' ? `Find the word that rhymes with "${roundSetup.target.word}"!` :
               language === 'marathi' ? `"${roundSetup.target.word}" शी यमक जुळणारा शब्द निवडा!` :
               language === 'hindi' ? `"${roundSetup.target.word}" से तुक मिलाने वाला शब्द खोजें!` :
               `"${roundSetup.target.word}" کا ہم آواز / ہم قافیہ لفظ منتخب کریں!`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExplorer((prev) => !prev)}
            className="px-3.5 py-1.5 bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {language === 'english' ? 'Phonics Family' :
               language === 'marathi' ? 'यमक गट' :
               language === 'hindi' ? 'शब्द परिवार' : 'الفاظ گروپ'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Target Word Card */}
      <div className="flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-gradient-to-b from-white to-amber-50/50 dark:from-slate-800 dark:to-slate-800/90 rounded-3xl p-6 border-2 border-amber-300 dark:border-amber-700 shadow-xl text-center space-y-3 relative group">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 rounded-full text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{activeFamily.familyPattern}</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            {roundSetup.target.emoji && (
              <span className="text-4xl filter drop-shadow animate-bounce">
                {roundSetup.target.emoji}
              </span>
            )}
            <div className="text-5xl font-black text-slate-900 dark:text-white tracking-wide">
              {roundSetup.target.word}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              onClick={() => speakText(roundSetup.target.word, language)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full text-xs font-black shadow-md transition transform active:scale-95"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>
                {language === 'english' ? 'Listen Word' :
                 language === 'marathi' ? 'शब्द ऐका' :
                 language === 'hindi' ? 'आवाज़ सुनें' : 'لفظ سنیں'}
              </span>
            </button>
            
            {roundSetup.target.meaningHindi && (
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                ({roundSetup.target.meaningHindi})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Candidate Choice Cards Grid */}
      <div className="space-y-3">
        <div className="text-center text-xs font-bold text-slate-500">
          {language === 'english' ? '👇 Click the rhyming word partner below:' :
           language === 'marathi' ? '👇 खालीलपैकी योग्य यमक शब्द निवडा:' :
           language === 'hindi' ? '👇 नीचे से तुक मिलने वाले शब्द पर क्लिक करें:' :
           '👇 نیچے سے ہم قافیہ لفظ پر کلک کریں:'}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roundSetup.options.map((option, idx) => {
            const isSelected = selectedWord === option.word;
            const isCorrectOption = option.family === roundSetup.target.family;
            
            let cardStyle = "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 hover:scale-[1.02] shadow-sm";
            
            if (status === 'correct' && isCorrectOption) {
              cardStyle = "bg-emerald-500 text-white border-emerald-400 shadow-lg scale-105 ring-4 ring-emerald-300/40 animate-pulse";
            } else if (isSelected && status === 'wrong') {
              cardStyle = "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-400 ring-2 ring-rose-400/40";
            }

            return (
              <button
                key={`${option.word}-${idx}`}
                onClick={() => handleOptionClick(option)}
                className={`p-4 rounded-2xl border-2 font-black transition-all flex flex-col items-center justify-center gap-2 relative ${cardStyle}`}
              >
                <div className="flex items-center justify-between w-full">
                  {option.emoji ? (
                    <span className="text-2xl">{option.emoji}</span>
                  ) : (
                    <span className="text-base text-amber-500">🎵</span>
                  )}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(option.word, language);
                    }}
                    className="p-1 rounded-lg bg-slate-100 dark:bg-slate-700/80 hover:bg-amber-200 text-slate-600 dark:text-slate-300 transition"
                    title="Pronounce"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="text-2xl font-black tracking-wide">
                  {option.word}
                </div>

                {option.meaningHindi && (
                  <div className="text-[11px] font-medium text-slate-400 dark:text-slate-400">
                    {option.meaningHindi}
                  </div>
                )}

                {status === 'correct' && isCorrectOption && (
                  <span className="text-xs font-black bg-white/30 text-white px-2 py-0.5 rounded-full">
                    ✨ Rhymes!
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback Banner & Next Button */}
      {feedback && (
        <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-sm font-bold animate-in fade-in zoom-in-95 ${
          status === 'correct'
            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700'
            : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700'
        }`}>
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            {status === 'correct' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
            )}
            <span>{feedback}</span>
          </div>

          {status === 'correct' && (
            <button
              onClick={handleNextWord}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-black text-xs shadow-md transition transform active:scale-95 flex items-center gap-1.5 shrink-0"
            >
              <span>
                {language === 'english' ? 'Next Word' :
                 language === 'marathi' ? 'पुढील शब्द' :
                 language === 'hindi' ? 'अगला शब्द' : 'اگلا لفظ'}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          )}
        </div>
      )}

      {/* Phonics Family Explorer Drawer */}
      {showExplorer && (
        <div className="p-4 bg-amber-50/80 dark:bg-slate-800/90 rounded-2xl border border-amber-300 dark:border-amber-700 space-y-3 animate-in slide-in-from-top-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
                {language === 'english' ? `Words in the "${activeFamily.familyPattern}" Family:` :
                 language === 'marathi' ? `"${activeFamily.familyPattern}" गटातील सर्व शब्द:` :
                 language === 'hindi' ? `"${activeFamily.familyPattern}" परिवार के शब्द:` :
                 `"${activeFamily.familyPattern}" گروپ کے الفاظ:`}
              </span>
            </div>
            <button
              onClick={() => setShowExplorer(false)}
              className="text-xs font-bold text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[activeFamily.targetWord, ...activeFamily.rhymingWords].map((wordItem, idx) => (
              <button
                key={`${wordItem.word}-family-${idx}`}
                onClick={() => speakText(wordItem.word, language)}
                className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-amber-200 dark:border-slate-600 hover:bg-amber-100 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <span>{wordItem.emoji}</span>
                <span className="font-black">{wordItem.word}</span>
                <Volume2 className="w-3 h-3 text-amber-600 dark:text-amber-400" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
