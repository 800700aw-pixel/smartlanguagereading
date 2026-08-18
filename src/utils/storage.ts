import { UserProgress, LanguageId, ReadingStageId, ReadingAssessment } from '../types';

const STORAGE_KEY = 'bhashapadho_school_progress_v2';

const DEFAULT_PROGRESS: UserProgress = {
  selectedLanguage: 'urdu',
  pronunciationLanguage: 'marathi', // default pronunciation in Marathi / English / Hindi
  currentStage: 'huruf',
  completedStages: [],
  readWordIds: ['uw-2-ab', 'uw-2-rab'],
  readSentenceIds: ['us-1'],
  completedStoryIds: [],
  fontSize: 'large',
  classroomMode: true,
  teacherPasscodeEnabled: false,
  totalWordsRead: 45,
  totalMinutesSpent: 18,
  dailyGoalMinutes: 15,
  todayMinutesSpent: 6,
  streakDays: 3,
  assessments: [
    {
      id: 'a-1',
      studentName: 'Ali Raza (Class 2)',
      language: 'urdu',
      stage: 'do_hurufi',
      wordsReadCount: 12,
      timeSpentSeconds: 30,
      wpm: 24,
      accuracyScorePercent: 95,
      rating: 'Mumtaz (Excellent)',
      teacherNotes: 'Recognized 2-letter words smoothly with clear pronunciation.',
      date: new Date().toISOString().split('T')[0]
    }
  ],
  downloadedLanguages: ['urdu', 'hindi', 'marathi', 'english'],
  offlineMode: false,
  darkMode: false,
};

export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveUserProgress(DEFAULT_PROGRESS);
      return DEFAULT_PROGRESS;
    }
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch (e) {
    return DEFAULT_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save user progress', e);
  }
}

export function markWordAsRead(wordId: string): UserProgress {
  const progress = getUserProgress();
  if (!progress.readWordIds.includes(wordId)) {
    progress.readWordIds.push(wordId);
    progress.totalWordsRead += 1;
  }
  saveUserProgress(progress);
  return progress;
}

export function markSentenceAsRead(sentenceId: string): UserProgress {
  const progress = getUserProgress();
  if (!progress.readSentenceIds.includes(sentenceId)) {
    progress.readSentenceIds.push(sentenceId);
    progress.totalWordsRead += 4;
  }
  saveUserProgress(progress);
  return progress;
}

export function saveReadingAssessment(assessment: Omit<ReadingAssessment, 'id'>): UserProgress {
  const progress = getUserProgress();
  const newAssessment: ReadingAssessment = {
    ...assessment,
    id: 'eval-' + Date.now()
  };
  progress.assessments.unshift(newAssessment);
  saveUserProgress(progress);
  return progress;
}
