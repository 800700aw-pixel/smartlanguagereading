import React, { useState } from 'react';
import { Volume2, Play, ArrowLeft, CheckCircle2, Clock, Sparkles, HelpCircle, RefreshCw, BookOpen, Languages } from 'lucide-react';
import { ReadingStory, UserProgress, LanguageId } from '../types';
import { STORIES_DATA } from '../data/readingData';
import { speakText, playSuccessSound } from '../utils/speech';
import { PRONUNCIATION_LANGUAGES } from '../utils/transliteration';

interface StoryReadingViewProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onBackToMap: () => void;
}

export const StoryReadingView: React.FC<StoryReadingViewProps> = ({
  progress,
  onUpdateProgress,
  onBackToMap,
}) => {
  const stories = STORIES_DATA.filter((s) => s.language === progress.selectedLanguage);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const [activeParagraphIndex, setActiveParagraphIndex] = useState<number | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [isGeneratingAiStory, setIsGeneratingAiStory] = useState(false);
  const [customTopic, setCustomTopic] = useState('');
  const [aiStories, setAiStories] = useState<ReadingStory[]>([]);

  const activePronLang = progress.pronunciationLanguage || 'marathi';
  const allAvailableStories = [...stories, ...aiStories];
  const currentStory: ReadingStory = allAvailableStories[selectedStoryIndex] || stories[0];

  const handleReadParagraph = async (text: string, idx: number) => {
    setActiveParagraphIndex(idx);
    await speakText(text, progress.selectedLanguage, 0.85);
    setActiveParagraphIndex(null);
  };

  const handleReadFullStory = async () => {
    setIsPlayingAudio(true);
    for (let i = 0; i < currentStory.paragraphs.length; i++) {
      setActiveParagraphIndex(i);
      await speakText(currentStory.paragraphs[i].textNative, progress.selectedLanguage, 0.85);
    }
    setActiveParagraphIndex(null);
    setIsPlayingAudio(false);
  };

  const handleQuizAnswer = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    if (optIdx === currentStory.quiz[qIdx]?.correctIndex) {
      playSuccessSound();
    }
  };

  const handleGenerateAiStory = async () => {
    if (!customTopic.trim()) return;
    setIsGeneratingAiStory(true);

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: progress.selectedLanguage,
          topic: customTopic,
          difficulty: 'Easy'
        })
      });

      if (res.ok) {
        const data = await res.json();
        const newStory: ReadingStory = {
          id: 'ai-story-' + Date.now(),
          language: progress.selectedLanguage,
          titleNative: data.titleNative || customTopic,
          titleRoman: data.titleRoman || customTopic,
          titleEnglish: data.titleEnglish || customTopic,
          summary: `AI Generated story about ${customTopic}`,
          difficulty: 'Easy',
          estimatedReadTimeSec: 60,
          paragraphs: data.paragraphs || [],
          quiz: data.quiz || []
        };

        setAiStories((prev) => [newStory, ...prev]);
        setSelectedStoryIndex(stories.length); // Jump to new AI story
        setCustomTopic('');
        playSuccessSound();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAiStory(false);
    }
  };

  const pFontClass = 
    progress.fontSize === 'extra_large' ? 'text-3xl md:text-4xl leading-[1.9]' :
    progress.fontSize === 'large' ? 'text-2xl md:text-3xl leading-[1.8]' : 'text-xl md:text-2xl leading-[1.8]';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition self-start"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:rotate-180" />
          Back to Stages
        </button>

        <div className="text-center">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Level 6: Story Reading & Comprehension (कथा / کہانیاں)
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {currentStory.titleNative}
          </h2>
        </div>

        {/* Story Selector Dropdown */}
        <select
          value={selectedStoryIndex}
          onChange={(e) => setSelectedStoryIndex(Number(e.target.value))}
          className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 p-2 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer"
        >
          {allAvailableStories.map((story, idx) => (
            <option key={story.id} value={idx}>
              📖 {story.titleNative} ({story.difficulty})
            </option>
          ))}
        </select>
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

      {/* Main Story Reading Content Area */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Story Banner */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white mb-2">
              Primary School Reading Passage
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold mb-2 leading-relaxed">
              {currentStory.titleNative}
            </h1>
            <p className="text-sm text-emerald-100 font-medium">
              {currentStory.titleRoman} • {currentStory.titleEnglish}
            </p>
          </div>

          <button
            onClick={handleReadFullStory}
            disabled={isPlayingAudio}
            className="px-6 py-3.5 rounded-2xl bg-white text-emerald-900 font-bold text-sm hover:bg-emerald-50 active:scale-95 shadow-md flex items-center space-x-2 rtl:space-x-reverse transition shrink-0"
          >
            <Play className={`w-5 h-5 text-emerald-600 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
            <span>Read Story Aloud</span>
          </button>
        </div>

        {/* Story Paragraphs */}
        <div className="space-y-6">
          {currentStory.paragraphs.map((p, idx) => {
            const isPlaying = activeParagraphIndex === idx;

            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border-2 transition duration-200 ${
                  isPlaying
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className={`font-bold text-slate-900 dark:text-white pt-2 pb-4 ${pFontClass}`} dir={progress.selectedLanguage === 'urdu' ? 'rtl' : 'ltr'}>
                    {p.textNative}
                  </div>

                  <button
                    onClick={() => handleReadParagraph(p.textNative, idx)}
                    className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-200 transition shrink-0"
                    title="Read this paragraph"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  {p.textRoman}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  "{p.textEnglish}"
                </div>
              </div>
            );
          })}
        </div>

        {/* Reading Comprehension Quiz */}
        {currentStory.quiz && currentStory.quiz.length > 0 && (
          <div className="bg-amber-50/80 dark:bg-amber-950/40 rounded-3xl p-6 md:p-8 border border-amber-200 dark:border-amber-800">
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-6">
              <HelpCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Reading Comprehension Quiz (سوالات و جوابات)
              </h3>
            </div>

            <div className="space-y-6">
              {currentStory.quiz.map((q, qIdx) => {
                const selectedOpt = quizAnswers[qIdx];
                const isCorrect = selectedOpt === q.correctIndex;

                return (
                  <div key={qIdx} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-200 dark:border-amber-900">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {qIdx + 1}. {q.questionNative}
                    </h4>
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 mb-4">
                      {q.questionRoman}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        const isRightOpt = optIdx === q.correctIndex;

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleQuizAnswer(qIdx, optIdx)}
                            className={`p-3 rounded-xl text-left rtl:text-right font-medium text-sm border transition ${
                              selectedOpt !== undefined && isRightOpt
                                ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold'
                                : isChosen && !isRightOpt
                                ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 text-rose-900 dark:text-rose-200'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOpt !== undefined && (
                      <div className={`p-3 rounded-xl text-xs font-semibold ${isCorrect ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300'}`}>
                        {isCorrect ? '✓ Correct! ' : '✗ Keep trying! '} {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* AI Custom Story Generator Tool for School Teachers */}
        <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/40 dark:to-emerald-950/40 rounded-3xl p-6 border border-teal-200 dark:border-teal-800">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
            <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              AI Classroom Story Generator (اساتذہ کے لیے نئی کہانی)
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
            Type any moral topic or classroom subject (e.g., 'Cleanliness', 'Hard Work', 'Respecting Elders') and Gemini AI will write a custom school reading story in {progress.selectedLanguage}:
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="e.g. Respecting Teachers, Working Together..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              onClick={handleGenerateAiStory}
              disabled={isGeneratingAiStory || !customTopic.trim()}
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm disabled:opacity-50 transition flex items-center justify-center space-x-2 rtl:space-x-reverse shadow-sm"
            >
              {isGeneratingAiStory ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Writing Story...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Reading Story</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

