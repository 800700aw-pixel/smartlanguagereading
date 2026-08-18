export type LanguageId = 'urdu' | 'english' | 'marathi' | 'hindi';

export interface LanguageConfig {
  id: LanguageId;
  name: string;
  nativeName: string;
  flag?: string;
  scriptIcon: string;
  scriptName: string;
  primaryColor: string;
  badgeBg: string;
  speechCode: string;
  welcomeMessage: string;
  description: string;
  learnersCount: string;
}

export type ReadingStageId = 
  | 'huruf'        // Level 1: Alphabet & Phonics (حروف / वर्ण / Letters)
  | 'do_hurufi'    // Level 2: 2-Letter Words (دو حرفی الفاظ / २-अक्षर शब्द)
  | 'teen_hurufi'  // Level 3: 3-Letter Words (تین حرفی الفاظ / ३-अक्षर शब्द)
  | 'char_hurufi'  // Level 4: 4-Letter & Matra Words (چار حرفی / ۴-अक्षर शब्द)
  | 'jumlay'       // Level 5: Basic Sentences (سادہ جملے / वाक्य)
  | 'stories';     // Level 6: Story Passages (کہانیاں / कहानियां / Stories)

export interface StageInfo {
  id: ReadingStageId;
  levelNumber: number;
  titleUrdu: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  badgeIcon: string;
  color: string;
}

export interface LetterPhonics {
  id: string;
  language: LanguageId;
  letterNative: string;
  letterName: string;
  soundRoman: string;
  exampleWordNative: string;
  exampleWordRoman: string;
  exampleMeaning: string;
}

export interface ReadingWord {
  id: string;
  language: LanguageId;
  stage: 'do_hurufi' | 'teen_hurufi' | 'char_hurufi';
  native: string;
  roman: string;
  englishMeaning: string;
  breakdown: string[]; // e.g. ['س', 'ب', 'ق'] or ['ک', 'م', 'ل']
  breakdownRoman: string[];
}

export interface WordInSentence {
  native: string;
  roman: string;
  breakdown?: string[];
}

export interface ReadingSentence {
  id: string;
  language: LanguageId;
  nativeText: string;
  romanText: string;
  englishMeaning: string;
  words: WordInSentence[];
}

export interface StoryParagraph {
  textNative: string;
  textRoman: string;
  textEnglish: string;
  wordList: string[];
}

export interface StoryComprehensionQuestion {
  questionNative: string;
  questionRoman: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReadingStory {
  id: string;
  language: LanguageId;
  titleNative: string;
  titleRoman: string;
  titleEnglish: string;
  summary: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  estimatedReadTimeSec: number;
  paragraphs: StoryParagraph[];
  quiz: StoryComprehensionQuestion[];
}

export interface ReadingAssessment {
  id: string;
  studentName: string;
  language: LanguageId;
  stage: ReadingStageId;
  wordsReadCount: number;
  timeSpentSeconds: number;
  wpm: number;
  accuracyScorePercent: number;
  rating: 'Mumtaz (Excellent)' | 'Acha (Good)' | 'Mashq Chahiyye (Needs Practice)';
  teacherNotes: string;
  date: string;
}

export interface UserProgress {
  selectedLanguage: LanguageId;
  pronunciationLanguage: LanguageId; // Language in which pronunciation/meaning is shown (e.g. Marathi, Urdu, English, Hindi)
  currentStage: ReadingStageId;
  completedStages: ReadingStageId[];
  readWordIds: string[];
  readSentenceIds: string[];
  completedStoryIds: string[];
  gulzarCompletedLessons?: number[]; // Gulzar-e-Urdu completed lesson IDs
  gulzarCurrentLesson?: number;
  fontSize: 'normal' | 'large' | 'extra_large';
  classroomMode: boolean; // Projector-friendly view for school teachers
  teacherPasscodeEnabled: boolean;
  totalWordsRead: number;
  totalMinutesSpent: number;
  dailyGoalMinutes: number;
  todayMinutesSpent: number;
  streakDays: number;
  xp?: number;
  notificationsEnabled?: boolean;
  reminderTime?: string;
  assessments: ReadingAssessment[];
  downloadedLanguages: LanguageId[];
  offlineMode: boolean;
  darkMode: boolean;
}

export type GulzarSectionId = 
  | 'section_1' // حروف و اشکال (Lessons 1-7)
  | 'section_2' // جوڑ اور الف کا قاعدہ (Lessons 8-15)
  | 'section_3' // اعراب و حرکات (Lessons 16-19)
  | 'section_4' // واؤ اور یائے کی اقسام (Lessons 20-27)
  | 'section_5' // مخلوط حروف و علامات (Lessons 28-36)
  | 'section_6' // جملے اور قواعد (Lessons 37-50)
  | 'section_7'; // مضامین و اسباق (Lessons 51-60)

export interface GulzarWord {
  text: string;
  roman?: string;
  breakdown?: string[];
  meaning?: string;
  category?: string;
}

export interface GulzarLesson {
  lessonNumber: number;
  titleUrdu: string;
  titleEnglish: string;
  pageNumber: number;
  sectionId: GulzarSectionId;
  sectionNameUrdu: string;
  instructionUrdu: string;
  instructionEnglish: string;
  ruleExplanationUrdu?: string;
  ruleExplanationEnglish?: string;
  contentType: 'letters' | 'alphabet_words' | 'words_grid' | 'word_breakdown' | 'sentences' | 'poem' | 'story' | 'pairs' | 'garden';
  letters?: string[];
  randomPracticeLetters?: string[];
  alphabetExamples?: { letter: string; word: string; roman: string; meaning: string; imageHint?: string; extraWords: string[] }[];
  words?: GulzarWord[];
  wordGroups?: { title: string; words: GulzarWord[] }[];
  wordBreakdowns?: { word: string; parts: string[]; roman: string }[];
  sentences?: { text: string; words: string[]; roman?: string }[];
  poemStanzas?: { lines: string[]; title?: string; poet?: string }[];
  storyParagraphs?: string[];
  storyPoints?: string[];
  exercisePracticeWords?: string[];
}

