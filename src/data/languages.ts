import { LanguageConfig } from '../types';

export const LANGUAGES: Record<string, LanguageConfig> = {
  urdu: {
    id: 'urdu',
    name: 'Urdu (اردو)',
    nativeName: 'اردو قاعدہ و پڑھائی',
    flag: 'ا',
    scriptIcon: 'ا',
    scriptName: 'Nastaliq / Urdu Script',
    primaryColor: 'emerald',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    speechCode: 'ur-IN',
    welcomeMessage: 'خوش آمدید! آؤ اردو پڑھنا سیکھیں (حروف سے کہانیوں تک)',
    description: 'Learn step-by-step Urdu reading for Indian school curriculum: Huruf, 2-letter words (do hurufi), 3-letter words, sentences, and story reading.',
    learnersCount: '12,500+ Students'
  },
  hindi: {
    id: 'hindi',
    name: 'Hindi (हिंदी)',
    nativeName: 'हिंदी बालकोश व पठन',
    flag: 'अ',
    scriptIcon: 'अ',
    scriptName: 'Devanagari Script',
    primaryColor: 'amber',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    speechCode: 'hi-IN',
    welcomeMessage: 'नमस्ते! आइए हिंदी पढ़ना सीखें (वर्ण से कहानी तक)',
    description: 'Learn Hindi reading: Varnamala, 2-letter, 3-letter, matra words, simple sentences, and short stories.',
    learnersCount: '18,400+ Students'
  },
  marathi: {
    id: 'marathi',
    name: 'Marathi (मराठी)',
    nativeName: 'मराठी वाचन पाठ',
    flag: 'म',
    scriptIcon: 'म',
    scriptName: 'Devanagari Script',
    primaryColor: 'orange',
    badgeBg: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
    speechCode: 'mr-IN',
    welcomeMessage: 'नमस्कार! चला मराठी वाचायला शिकूया',
    description: 'Learn Marathi reading step by step for primary school students.',
    learnersCount: '9,200+ Students'
  },
  english: {
    id: 'english',
    name: 'English (Phonics Reader)',
    nativeName: 'English School Phonics Reader',
    flag: 'Aa',
    scriptIcon: 'Aa',
    scriptName: 'Latin Script',
    primaryColor: 'blue',
    badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    speechCode: 'en-IN',
    welcomeMessage: 'Welcome! Let\'s learn to read English step by step.',
    description: 'Phonics blends, CVC words, sentences, and stories for primary school learners.',
    learnersCount: '25,000+ Students'
  }
};

