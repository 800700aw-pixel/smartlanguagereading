import { StageInfo } from '../types';

export const fontMap = {
  urdu: "'Noto Nastaliq Urdu', 'Urdu Typesetting', 'Jameel Noori Nastaleeq', serif",
  hindi: "'Noto Sans Devanagari', sans-serif",
  marathi: "'Noto Sans Devanagari', sans-serif",
  english: "'Plus Jakarta Sans', sans-serif"
};

export const READING_STAGES: StageInfo[] = [
  {
    id: 'huruf',
    levelNumber: 1,
    titleUrdu: 'حروف کی پہچان (Phonics)',
    titleHindi: 'वर्णमाला (Letters & Sounds)',
    titleEnglish: 'Letter & Phonics Recognition',
    description: 'Learn fundamental letter shapes, phonics sounds, and individual alphabet letters.',
    badgeIcon: '🔤',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'do_hurufi',
    levelNumber: 2,
    titleUrdu: 'دو حرفی الفاظ (2-Letter Words)',
    titleHindi: 'दो अक्षर वाले शब्द (2-Letter Words)',
    titleEnglish: '2-Letter Words Blending',
    description: 'Combine two letters together with clear phonetic breakdown (Hajje / Spelling).',
    badgeIcon: '📖',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'teen_hurufi',
    levelNumber: 3,
    titleUrdu: 'تین حرفی الفاظ (3-Letter Words)',
    titleHindi: 'तीन अक्षर वाले शब्द (3-Letter Words)',
    titleEnglish: '3-Letter Words Reading',
    description: 'Master 3-letter words with letter-by-letter sound synthesis.',
    badgeIcon: '📚',
    color: 'from-purple-500 to-violet-600'
  },
  {
    id: 'char_hurufi',
    levelNumber: 4,
    titleUrdu: 'چار حرفی اور اعراب (4-Letter & Matra)',
    titleHindi: 'चार अक्षर व मात्रा वाले शब्द (Vowel Words)',
    titleEnglish: '4-Letter & Vowel-Marked Words',
    description: 'Read longer words with vowels, diacritics (Aaerab / Matra), and compound sounds.',
    badgeIcon: '🎓',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 'jumlay',
    levelNumber: 5,
    titleUrdu: 'سادہ جملے (Sentence Reading)',
    titleHindi: 'सरल वाक्य (Sentence Reading)',
    titleEnglish: 'Simple Sentence Reading',
    description: 'Read 3-6 word sentences with word-by-word audio highlight and rhythm.',
    badgeIcon: '📜',
    color: 'from-rose-500 to-pink-600'
  },
  {
    id: 'stories',
    levelNumber: 6,
    titleUrdu: 'کہانیاں (Story Reading Passages)',
    titleHindi: 'कहानियाँ (Short Stories)',
    titleEnglish: 'Story Passages & Comprehension',
    description: 'Read full primary school stories, measure reading speed (WPM), and take reading quizzes.',
    badgeIcon: '🏆',
    color: 'from-cyan-500 to-blue-600'
  }
];
