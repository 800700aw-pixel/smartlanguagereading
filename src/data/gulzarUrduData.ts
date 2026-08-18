import { GulzarLesson } from '../types';

export interface GulzarSectionMeta {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  lessonRange: string;
  color: string;
  icon: string;
}

export const GULZAR_SECTIONS: GulzarSectionMeta[] = [
  {
    id: 'section_1',
    titleUrdu: 'حصہ ۱: حروفِ تہجی و اشکال',
    titleEnglish: 'Part 1: Letters, Shapes & Recognition',
    lessonRange: 'سبق ۱ تا ۷',
    color: 'from-emerald-500 to-teal-600',
    icon: '🔤'
  },
  {
    id: 'section_2',
    titleUrdu: 'حصہ ۲: جوڑ اور الف کا قاعدہ',
    titleEnglish: 'Part 2: Letter Blending & Alif Rules',
    lessonRange: 'سبق ۸ تا ۱۵',
    color: 'from-blue-500 to-indigo-600',
    icon: '📖'
  },
  {
    id: 'section_3',
    titleUrdu: 'حصہ ۳: اعراب کی پہچان',
    titleEnglish: 'Part 3: Zabar, Zer & Pesh (Diacritics)',
    lessonRange: 'سبق ۱۶ تا ۱۹',
    color: 'from-purple-500 to-violet-600',
    icon: '✨'
  },
  {
    id: 'section_4',
    titleUrdu: 'حصہ ۴: واؤ اور یائے کی اقسام',
    titleEnglish: 'Part 4: Vowel Extensions (Waw & Ya Types)',
    lessonRange: 'سبق ۲۰ تا ۲۷',
    color: 'from-amber-500 to-orange-600',
    icon: '🎯'
  },
  {
    id: 'section_5',
    titleUrdu: 'حصہ ۵: مخلوط حروف و علامات',
    titleEnglish: 'Part 5: Compound Letters (Do-Chashmi He, Tashdeed, Noon Ghunna)',
    lessonRange: 'سبق ۲۸ تا ۳۶',
    color: 'from-rose-500 to-pink-600',
    icon: '🌺'
  },
  {
    id: 'section_6',
    titleUrdu: 'حصہ ۶: قواعد، تراکیب اور جملے',
    titleEnglish: 'Part 6: Grammar, Compound Words & Sentences',
    lessonRange: 'سبق ۳۷ تا ۵۰',
    color: 'from-cyan-500 to-blue-600',
    icon: '📝'
  },
  {
    id: 'section_7',
    titleUrdu: 'حصہ ۷: منتخب اسباق، نظمیں و مضامین',
    titleEnglish: 'Part 7: Selected Stories, Islamic Articles & Poems',
    lessonRange: 'سبق ۵۱ تا ۶۰',
    color: 'from-emerald-600 to-amber-600',
    icon: '🏆'
  }
];

export const GULZAR_LESSONS: GulzarLesson[] = [
  // LESSON 1
  {
    lessonNumber: 1,
    titleUrdu: 'سبق نمبر ۱: حروفِ تہجی کی شناخت (ا تا ژ)',
    titleEnglish: 'Lesson 1: Letter Recognition (Alif to Zhe)',
    pageNumber: 7,
    sectionId: 'section_1',
    sectionNameUrdu: 'حروفِ تہجی',
    instructionUrdu: 'درج بالا حروف کی مکمل شناخت کروانے کے بعد ان کی بے ترتیب مشق کروائی جائے۔',
    instructionEnglish: 'Master letter identification and random order practice.',
    contentType: 'letters',
    letters: ['ا', 'ب', 'پ', 'ت', 'ٹ', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ڈ', 'ذ', 'ر', 'ڑ', 'ز', 'ژ'],
    randomPracticeLetters: [
      'ا', 'ت', 'ث', 'پ', 'ب', 'ح', 'ج', 'ٹ', 'ز',
      'د', 'چ', 'ب', 'ر', 'ڈ', 'خ', 'ز', 'ث', 'ڈ',
      'ذ', 'ت', 'ح', 'پ', 'ژ', 'ڑ', 'خ', 'ح', 'ا',
      'ر', 'ٹ', 'ڈ', 'ر', 'چ', 'ز', 'ڈ', 'د', 'ج'
    ]
  },

  // LESSON 2
  {
    lessonNumber: 2,
    titleUrdu: 'سبق نمبر ۲: حروفِ تہجی کی شناخت (س تا ے)',
    titleEnglish: 'Lesson 2: Letter Recognition (Seen to Badi Ye)',
    pageNumber: 8,
    sectionId: 'section_1',
    sectionNameUrdu: 'حروفِ تہجی',
    instructionUrdu: 'درج بالا حروف کی مکمل شناخت کروانے کے بعد ان کی بے ترتیب مشق کروائی جائے۔',
    instructionEnglish: 'Recognize letters from Seen to Badi Ye with unsequenced drill.',
    contentType: 'letters',
    letters: ['س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ہ', 'ء', 'ی', 'ے'],
    randomPracticeLetters: [
      'س', 'ص', 'ط', 'و', 'ل', 'ع', 'ف', 'ک', 'ض',
      'م', 'ی', 'ظ', 'غ', 'ق', 'ی', 'ے', 'ش', 'ہ',
      'ط', 'ض', 'گ', 'ل', 'ف', 'و', 'ع', 'ن', 'م',
      'ک', 'ل', 'ے', 'ی', 'ن', 'ص', 'ظ', 'غ', 'س'
    ]
  },

  // LESSON 3
  {
    lessonNumber: 3,
    titleUrdu: 'سبق نمبر ۳: حروفِ تہجی تصویری پہچان (الف تا ڈ)',
    titleEnglish: 'Lesson 3: Illustrated Alphabet & Phonics (Alif to Daal)',
    pageNumber: 9,
    sectionId: 'section_1',
    sectionNameUrdu: 'تصویری پہچان',
    instructionUrdu: 'الف سے اللہ، ب سے بسم اللہ، پ سے پتنگ... مقصد حرف کی آواز کی پہچان کرانا ہے۔',
    instructionEnglish: 'Associate each Urdu letter with primary and vocabulary words.',
    contentType: 'alphabet_words',
    alphabetExamples: [
      { letter: 'ا', word: 'اَللّٰہ', roman: 'Allah', meaning: 'God', extraWords: ['اذان', 'ادرک', 'انار'] },
      { letter: 'ب', word: 'بِسْمِ اللّٰہ', roman: 'Bismillah', meaning: 'In the name of Allah', extraWords: ['بطخ', 'بارش', 'بادل'] },
      { letter: 'پ', word: 'پَتَن٘گ', roman: 'Patang', meaning: 'Kite', extraWords: ['پہاڑ', 'پانی', 'پردہ'] },
      { letter: 'ت', word: 'تَرَازُو', roman: 'Taraazu', meaning: 'Weighing Scale', extraWords: ['تربوز', 'تیر', 'تیز'] },
      { letter: 'ٹ', word: 'ٹَمَاٹَر', roman: 'Tamatar', meaning: 'Tomato', extraWords: ['ٹوپی', 'ٹی وی', 'ٹٹو'] },
      { letter: 'ث', word: 'ثَمَر', roman: 'Samar', meaning: 'Fruits', extraWords: ['ثابت', 'ثاقب', 'ثواب'] },
      { letter: 'ج', word: 'جَہَاز', roman: 'Jahaaz', meaning: 'Ship/Airplane', extraWords: ['جگ', 'جام', 'جالی'] },
      { letter: 'چ', word: 'چَرخَا', roman: 'Charkha', meaning: 'Spinning Wheel', extraWords: ['چاند', 'چادر', 'چاقو'] },
      { letter: 'ح', word: 'حَوِیلی', roman: 'Haweli', meaning: 'Mansion', extraWords: ['حلوہ', 'حاجی', 'حوض'] },
      { letter: 'خ', word: 'خَط', roman: 'Khat', meaning: 'Letter', extraWords: ['خربوزہ', 'خرگوش', 'خادم'] },
      { letter: 'د', word: 'دَوَات', roman: 'Dawaat', meaning: 'Inkpot', extraWords: ['درخت', 'دادا', 'دریا'] },
      { letter: 'ڈ', word: 'ڈَمْرُو', roman: 'Damroo', meaning: 'Hand Drum', extraWords: ['ڈاکیہ', 'ڈاکو', 'ڈالی'] }
    ]
  },

  // LESSON 4
  {
    lessonNumber: 4,
    titleUrdu: 'سبق نمبر ۴: تصویری پہچان (ذ تا ع)',
    titleEnglish: 'Lesson 4: Illustrated Alphabet & Phonics (Zaal to Ain)',
    pageNumber: 10,
    sectionId: 'section_1',
    sectionNameUrdu: 'تصویری پہچان',
    instructionUrdu: 'ہر حرف سے دوسرا بننے والا لفظ بھی طالب علم کو بتایا جائے۔',
    instructionEnglish: 'Learn second & third vocabulary words for each letter.',
    contentType: 'alphabet_words',
    alphabetExamples: [
      { letter: 'ذ', word: 'ذَخِیْرَہ', roman: 'Zakheera', meaning: 'Treasure / Store', extraWords: ['ذاکر', 'ذوق', 'ذیل'] },
      { letter: 'ر', word: 'رَبَڑ', roman: 'Rabar', meaning: 'Eraser', extraWords: ['ریل', 'راستہ', 'رومال'] },
      { letter: 'ڑ', word: 'پَہَاڑ', roman: 'Pahaar', meaning: 'Mountain', extraWords: ['تاڑ', 'کڑوا', 'گاڑی'] },
      { letter: 'ز', word: 'زِیْوَر', roman: 'Zewar', meaning: 'Jewelry', extraWords: ['زبان', 'زمانہ', 'زمین'] },
      { letter: 'ژ', word: 'ژَالَہ بَارِی', roman: 'Zhala Baari', meaning: 'Hailstorm', extraWords: ['ژال', 'ژالہ', 'اژدہا'] },
      { letter: 'س', word: 'سَیْب', roman: 'Saib', meaning: 'Apple', extraWords: ['سردی', 'سرکس', 'سمندر'] },
      { letter: 'ش', word: 'شَاخ', roman: 'Shaakh', meaning: 'Branch', extraWords: ['شربت', 'شال', 'شوق'] },
      { letter: 'ص', word: 'صُرَاحِی', roman: 'Surahi', meaning: 'Ewer / Flask', extraWords: ['صادق', 'صابن', 'صدا'] },
      { letter: 'ض', word: 'ضَرب', roman: 'Zarb', meaning: 'Multiplication / Strike', extraWords: ['ضعیف', 'ضلع', 'ضیاء'] },
      { letter: 'ط', word: 'طَبْلَہ', roman: 'Tabla', meaning: 'Drum', extraWords: ['طوطا', 'طاق', 'طاقت'] },
      { letter: 'ظ', word: 'ظُرُوف', roman: 'Zuroof', meaning: 'Vessels / Utensils', extraWords: ['ظہر', 'ظاہر', 'ظالم'] },
      { letter: 'ع', word: 'عَیْنک', roman: 'Ainak', meaning: 'Glasses', extraWords: ['علم', 'عورت', 'عقل'] }
    ]
  },

  // LESSON 5
  {
    lessonNumber: 5,
    titleUrdu: 'سبق نمبر ۵: تصویری پہچان (غ تا ے)',
    titleEnglish: 'Lesson 5: Illustrated Alphabet & Phonics (Ghain to Badi Ye)',
    pageNumber: 11,
    sectionId: 'section_1',
    sectionNameUrdu: 'تصویری پہچان',
    instructionUrdu: 'حروف کے مختلف کارڈز اور الفاظ کے کارڈز بھی استعمال کریں۔',
    instructionEnglish: 'Flashcards and active object association.',
    contentType: 'alphabet_words',
    alphabetExamples: [
      { letter: 'غ', word: 'غُبَارَہ', roman: 'Ghubara', meaning: 'Balloon', extraWords: ['غم', 'غریب', 'غلط'] },
      { letter: 'ف', word: 'فَوَّارَہ', roman: 'Fawwara', meaning: 'Fountain', extraWords: ['فقیر', 'فجر', 'فیض'] },
      { letter: 'ق', word: 'قَلَم', roman: 'Qalam', meaning: 'Pen', extraWords: ['قدم', 'قمر', 'قہر'] },
      { letter: 'ک', word: 'کَمْپِیُوٗٹَر', roman: 'Computer', meaning: 'Computer', extraWords: ['کبوتر', 'کاغذ', 'کرم'] },
      { letter: 'گ', word: 'گِلَاس', roman: 'Gilas', meaning: 'Drinking Glass', extraWords: ['گھوڑا', 'گائے', 'گلاب'] },
      { letter: 'ل', word: 'لَٹُّو', roman: 'Lattoo', meaning: 'Spinning Top', extraWords: ['لہسن', 'لال', 'لیل'] },
      { letter: 'م', word: 'مَسْجِد', roman: 'Masjid', meaning: 'Mosque', extraWords: ['مومن', 'مور', 'مرہم'] },
      { letter: 'ن', word: 'نَل', roman: 'Nal', meaning: 'Water Tap', extraWords: ['نماز', 'ناک', 'نمک'] },
      { letter: 'و', word: 'وَرَق', roman: 'Waraq', meaning: 'Paper Leaf', extraWords: ['وزن', 'وقت', 'وادی'] },
      { letter: 'ہ', word: 'ہَوَائِی جَہَاز', roman: 'Hawai Jahaz', meaning: 'Aeroplane', extraWords: ['ہاتھی', 'ہرن', 'ہلکا'] },
      { letter: 'ی', word: 'یَکَّہ', roman: 'Yakkah', meaning: 'Horse Carriage', extraWords: ['یک', 'یاد', 'یوم'] },
      { letter: 'ے', word: 'رِیْل', roman: 'Rail', meaning: 'Train', extraWords: ['جیل', 'کھیل', 'پیڑ'] }
    ]
  },

  // LESSON 6
  {
    lessonNumber: 6,
    titleUrdu: 'سبق نمبر ۶: حروفِ منقوطہ و غیر منقوطہ',
    titleEnglish: 'Lesson 6: Dotted vs Non-Dotted Letter Classification',
    pageNumber: 12,
    sectionId: 'section_1',
    sectionNameUrdu: 'حروف کی اقسام',
    instructionUrdu: 'حروفِ بے نقاط، حروفِ یک نقاط، حروفِ دو نقاط، حروفِ تین نقاط اور ط تختی والے حروف۔',
    instructionEnglish: 'Understand letters grouped by the number and placement of dots (Nuqtas).',
    contentType: 'words_grid',
    wordGroups: [
      {
        title: 'حروفِ بے نقاط (۱۵ بغیر نقطے والے)',
        words: ['ا', 'ح', 'د', 'ر', 'س', 'ص', 'ط', 'ع', 'ک', 'گ', 'ل', 'م', 'و', 'ہ', 'ے'].map(t => ({ text: t }))
      },
      {
        title: 'حروفِ یک نقاط (۱۰ ایک نقطے والے)',
        words: ['ب', 'ج', 'خ', 'ذ', 'ز', 'ض', 'ظ', 'غ', 'ف', 'ن'].map(t => ({ text: t }))
      },
      {
        title: 'حروفِ دو نقاط (۳ دو نقطے والے)',
        words: ['ت', 'ق', 'ی'].map(t => ({ text: t }))
      },
      {
        title: 'حروفِ تین نقاط (۵ تین نقطے والے)',
        words: ['پ', 'ث', 'چ', 'ش', 'ژ'].map(t => ({ text: t }))
      },
      {
        title: 'ط تختی والے (۳ حروف)',
        words: ['ٹ', 'ڈ', 'ڑ'].map(t => ({ text: t }))
      }
    ]
  },

  // LESSON 7
  {
    lessonNumber: 7,
    titleUrdu: 'سبق نمبر ۷: حروفِ تہجی با ترتیب (۳۷ حروف)',
    titleEnglish: 'Lesson 7: Complete Urdu Alphabet in Sequence (37 Letters)',
    pageNumber: 13,
    sectionId: 'section_1',
    sectionNameUrdu: 'حروفِ تہجی',
    instructionUrdu: 'حروفِ تہجی کو خوش خط تحریر میں طلبہ سے بار بار لکھوائیں تاکہ ان کی بنیاد مضبوط ہو جائے۔',
    instructionEnglish: 'Memorize and master the complete 37-letter sequence with perfect calligraphy.',
    contentType: 'letters',
    letters: [
      'ا', 'ب', 'پ', 'ت', 'ٹ', 'ث', 'ج', 'چ', 'ح', 'خ',
      'د', 'ڈ', 'ذ', 'ر', 'ڑ', 'ز', 'ژ', 'س', 'ش', 'ص',
      'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل',
      'م', 'ن', 'و', 'ہ', 'ء', 'ی', 'ے'
    ]
  },

  // LESSON 8
  {
    lessonNumber: 8,
    titleUrdu: 'سبق نمبر ۸: نہ جڑنے والے دو حرفی الفاظ',
    titleEnglish: 'Lesson 8: Non-Connecting 2-Letter Words',
    pageNumber: 14,
    sectionId: 'section_2',
    sectionNameUrdu: 'دو حرفی الفاظ',
    instructionUrdu: 'دو حرفوں کی آواز کو ملا کر پڑھنا۔',
    instructionEnglish: 'Read two-letter words formed by non-connecting letters.',
    contentType: 'words_grid',
    words: [
      { text: 'رَب', roman: 'Rab', meaning: 'Lord / Creator' },
      { text: 'رَس', roman: 'Ras', meaning: 'Juice' },
      { text: 'دَف', roman: 'Daf', meaning: 'Tambourine' },
      { text: 'دَس', roman: 'Das', meaning: 'Ten' },
      { text: 'رَن', roman: 'Ran', meaning: 'Battlefield' },
      { text: 'وَن', roman: 'Van', meaning: 'Forest' },
      { text: 'زَن', roman: 'Zan', meaning: 'Woman' },
      { text: 'زَر', roman: 'Zar', meaning: 'Gold / Wealth' },
      { text: 'زَد', roman: 'Zad', meaning: 'Impact' },
      { text: 'ڈَر', roman: 'Dar', meaning: 'Fear' },
      { text: 'رَف', roman: 'Raf', meaning: 'Shelf' },
      { text: 'رَٹ', roman: 'Rat', meaning: 'Rote' },
      { text: 'ڈَٹ', roman: 'Dat', meaning: 'Stand Firm' },
      { text: 'ڈَس', roman: 'Das', meaning: 'Bite / Sting' },
      { text: 'رَگ', roman: 'Rag', meaning: 'Vein' },
      { text: 'رَو', roman: 'Rao', meaning: 'Flow' },
      { text: 'رَش', roman: 'Rash', meaning: 'Crowd' },
      { text: 'دَر', roman: 'Dar', meaning: 'Door' },
      { text: 'اَب', roman: 'Ab', meaning: 'Now' },
      { text: 'اَز', roman: 'Az', meaning: 'From' },
      { text: 'زَم', roman: 'Zam', meaning: 'Cold' },
      { text: 'دَب', roman: 'Dab', meaning: 'Press' },
      { text: 'دَم', roman: 'Dam', meaning: 'Breath / Moment' },
      { text: 'ڈَم', roman: 'Dam', meaning: 'Dam' },
      { text: 'دِل', roman: 'Dil', meaning: 'Heart' }
    ]
  },

  // LESSON 9
  {
    lessonNumber: 9,
    titleUrdu: 'سبق نمبر ۹: الف ممدودہ (آ)',
    titleEnglish: 'Lesson 9: Alif Mamdooda (Madd - Aa Sound)',
    pageNumber: 15,
    sectionId: 'section_2',
    sectionNameUrdu: 'الف ممدودہ',
    ruleExplanationUrdu: 'الف اصلی کے بعد ایک اور الف کی آواز مد (~) کی شکل میں لگائی جاتی ہے۔ اسے الف ممدودہ کہتے ہیں۔ آ میں ایک حرف ملا کر بننے والے بامعنی الفاظ۔',
    ruleExplanationEnglish: 'When Alif is lengthened with Madd (~), it makes the "Aa" sound.',
    instructionUrdu: 'آ کے ساتھ ایک حرف ملا کر بننے والے الفاظ کی بار بار مشق کروائی جائے۔',
    instructionEnglish: 'Practice blending letters with Alif Mamdooda.',
    contentType: 'words_grid',
    words: [
      { text: 'آم', roman: 'Aam', meaning: 'Mango' },
      { text: 'آج', roman: 'Aaj', meaning: 'Today' },
      { text: 'آگ', roman: 'Aag', meaning: 'Fire' },
      { text: 'آب', roman: 'Aab', meaning: 'Water' },
      { text: 'آس', roman: 'Aas', meaning: 'Hope' },
      { text: 'آؤ', roman: 'Aao', meaning: 'Come' },
      { text: 'آز', roman: 'Aaz', meaning: 'Desire' },
      { text: 'آر', roman: 'Aar', meaning: 'Awl / Saw' },
      { text: 'آن', roman: 'Aan', meaning: 'Pride / Instant' },
      { text: 'آپ', roman: 'Aap', meaning: 'You (Respected)' },
      { text: 'آل', roman: 'Aal', meaning: 'Family / Lineage' },
      { text: 'آڑ', roman: 'Aar', meaning: 'Cover / Shelter' },
      { text: 'آخ', roman: 'Aakh', meaning: 'Ah!' },
      { text: 'آش', roman: 'Aash', meaning: 'Soup' }
    ],
    exercisePracticeWords: ['آج', 'آل', 'آم', 'آن', 'آگ', 'آپ', 'آر', 'آس', 'آب', 'آڑ']
  },

  // LESSON 10
  {
    lessonNumber: 10,
    titleUrdu: 'سبق نمبر ۱۰: حروف کی جوڑ شکلیں (نصف اشکال)',
    titleEnglish: 'Lesson 10: Initial, Medial & Final Joining Letter Shapes',
    pageNumber: 16,
    sectionId: 'section_2',
    sectionNameUrdu: 'جوڑ اشکال',
    ruleExplanationUrdu: 'حروف کی مختلف جوڑ شکلوں سے طالب علم کو اچھی طرح واقف کرایا جائے۔ ۹ ایسے حروف ہیں جو اپنے بعد والے حرف سے نہیں جڑتے: ا، د، ڈ، ذ، ر، ڑ، ز، ژ، و',
    ruleExplanationEnglish: 'Study how letter heads and partial forms connect at the beginning, middle, and end.',
    instructionUrdu: 'نصف اشکال اور نہ جڑنے والے ۹ حروف کی شناخت کروائیں۔',
    instructionEnglish: 'Learn the connecting forms for B, P, T, J, S, Ayn, Fa, Kaaf, Laam, Meem, Noon, He, Ye.',
    contentType: 'words_grid',
    wordGroups: [
      {
        title: 'بے خاندان کی جوڑ شکلیں',
        words: [{ text: 'بـ' }, { text: 'ـبـ' }, { text: 'ـب' }, { text: 'پـ' }, { text: 'تـ' }, { text: 'ٹـ' }, { text: 'ثـ' }]
      },
      {
        title: 'جیم خاندان کی جوڑ شکلیں',
        words: [{ text: 'جـ' }, { text: 'ـجـ' }, { text: 'ـج' }, { text: 'چـ' }, { text: 'حـ' }, { text: 'خـ' }]
      },
      {
        title: 'سین و صواد کی اشکال',
        words: [{ text: 'سـ' }, { text: 'ـسـ' }, { text: 'شـ' }, { text: 'صـ' }, { text: 'ضـ' }]
      },
      {
        title: 'عین و غین کی اشکال',
        words: [{ text: 'عـ' }, { text: 'ـعـ' }, { text: 'ـع' }, { text: 'غـ' }, { text: 'ـغـ' }, { text: 'ـغ' }]
      },
      {
        title: 'کاف، گاف، لام، میم، نون، ہے، یے',
        words: [{ text: 'کـ' }, { text: 'گـ' }, { text: 'لـ' }, { text: 'مـ' }, { text: 'نـ' }, { text: 'ہـ' }, { text: 'یـ' }]
      }
    ]
  },

  // LESSON 11
  {
    lessonNumber: 11,
    titleUrdu: 'سبق نمبر ۱۱: حروف کے ساتھ الف کو ملانا',
    titleEnglish: 'Lesson 11: Blending Letters with Alif (Maa, Baa, Taa)',
    pageNumber: 18,
    sectionId: 'section_2',
    sectionNameUrdu: 'الف کا جوڑ',
    instructionUrdu: 'اچھی طرح فہمائش کروائی جائے: با، تا، نا، لا، دا، گا...',
    instructionEnglish: 'Join initial consonants with Alif to form base syllables and familial words.',
    contentType: 'words_grid',
    words: [
      { text: 'بابا', roman: 'Baba', meaning: 'Father / Elder' },
      { text: 'دادا', roman: 'Dada', meaning: 'Paternal Grandfather' },
      { text: 'نانا', roman: 'Nana', meaning: 'Maternal Grandfather' },
      { text: 'چاچا', roman: 'Chacha', meaning: 'Paternal Uncle' },
      { text: 'پاپا', roman: 'Papa', meaning: 'Father' },
      { text: 'لالا', roman: 'Lala', meaning: 'Elder Brother' },
      { text: 'کاکا', roman: 'Kaka', meaning: 'Little Boy' },
      { text: 'ماما', roman: 'Mama', meaning: 'Maternal Uncle' },
      { text: 'ٹاٹا', roman: 'Tata', meaning: 'Goodbye' },
      { text: 'گاگا', roman: 'Gaga', meaning: 'Singing rhythm' }
    ]
  },

  // LESSON 12
  {
    lessonNumber: 12,
    titleUrdu: 'سبق نمبر ۱۲: تمام حروف کے ساتھ الف کا جوڑ اور با معنی الفاظ',
    titleEnglish: 'Lesson 12: Comprehensive Alif Blending Vocabulary',
    pageNumber: 19,
    sectionId: 'section_2',
    sectionNameUrdu: 'الف کے الفاظ',
    instructionUrdu: 'تمام حروف کے ساتھ الف کے جوڑ سے بننے والے الفاظ کی مشق۔',
    instructionEnglish: 'Read extensive 4-letter words with double Alif patterns.',
    contentType: 'words_grid',
    words: [
      { text: 'آقا', roman: 'Aaqa', meaning: 'Master' },
      { text: 'آپا', roman: 'Aapa', meaning: 'Elder Sister' },
      { text: 'آنا', roman: 'Aana', meaning: 'To Come' },
      { text: 'آٹا', roman: 'Aata', meaning: 'Flour' },
      { text: 'آلا', roman: 'Aala', meaning: 'Device / Instrument' },
      { text: 'آیا', roman: 'Aaya', meaning: 'Came' },
      { text: 'باڑا', roman: 'Bara', meaning: 'Enclosure' },
      { text: 'باجا', roman: 'Baja', meaning: 'Musical Instrument' },
      { text: 'بالا', roman: 'Bala', meaning: 'Young Boy / Earring' },
      { text: 'پالا', roman: 'Pala', meaning: 'Raised / Frost' },
      { text: 'پانا', roman: 'Pana', meaning: 'To Find' },
      { text: 'پایا', roman: 'Paya', meaning: 'Found / Pillar' },
      { text: 'تالا', roman: 'Taala', meaning: 'Lock' },
      { text: 'تاشا', roman: 'Taasha', meaning: 'Kettledrum' },
      { text: 'پاسا', roman: 'Paasa', meaning: 'Dice' },
      { text: 'تارا', roman: 'Taara', meaning: 'Star' },
      { text: 'جاڑا', roman: 'Jara', meaning: 'Winter' },
      { text: 'جالا', roman: 'Jaala', meaning: 'Web / Net' },
      { text: 'جانا', roman: 'Jaana', meaning: 'To Go' },
      { text: 'چارا', roman: 'Chaara', meaning: 'Fodder' },
      { text: 'خالا', roman: 'Khala', meaning: 'Maternal Aunt' },
      { text: 'دانا', roman: 'Daana', meaning: 'Grain / Wise' },
      { text: 'ٹالا', roman: 'Taala', meaning: 'Postponed' },
      { text: 'داتا', roman: 'Daata', meaning: 'Giver / Benefactor' },
      { text: 'دارا', roman: 'Daara', meaning: 'King Darius' },
      { text: 'راجا', roman: 'Raja', meaning: 'King' },
      { text: 'سایا', roman: 'Saaya', meaning: 'Shadow' },
      { text: 'کالا', roman: 'Kaala', meaning: 'Black' },
      { text: 'گانا', roman: 'Gaana', meaning: 'Song / To Sing' },
      { text: 'گایا', roman: 'Gaaya', meaning: 'Sang' },
      { text: 'لانا', roman: 'Laana', meaning: 'To Bring' },
      { text: 'لایا', roman: 'Laaya', meaning: 'Brought' },
      { text: 'مارا', roman: 'Maara', meaning: 'Hit' },
      { text: 'مالا', roman: 'Maala', meaning: 'Garland' },
      { text: 'نالا', roman: 'Naala', meaning: 'Stream' },
      { text: 'ڈاکا', roman: 'Daaka', meaning: 'Robbery' },
      { text: 'کایا', roman: 'Kaaya', meaning: 'Body / Form' },
      { text: 'تایا', roman: 'Taaya', meaning: 'Paternal Uncle' },
      { text: 'آرا', roman: 'Aara', meaning: 'Saw' },
      { text: 'ناتا', roman: 'Naata', meaning: 'Relationship' },
      { text: 'مایا', roman: 'Maaya', meaning: 'Illusion / Wealth' },
      { text: 'چاہا', roman: 'Chaaha', meaning: 'Desired' }
    ]
  },

  // LESSON 13
  {
    lessonNumber: 13,
    titleUrdu: 'سبق نمبر ۱۳: جملوں کی جانچ و مشق',
    titleEnglish: 'Lesson 13: Simple 2-to-3 Word Sentence Mastery',
    pageNumber: 20,
    sectionId: 'section_2',
    sectionNameUrdu: 'جملے',
    instructionUrdu: 'جانچ کی جائے کہ یاد کیے ہوئے سبق کا استعمال طالب علم کرتا ہے یا نہیں۔',
    instructionEnglish: 'Assess reading fluency with rhythmic simple sentences.',
    contentType: 'sentences',
    sentences: [
      { text: 'دارا آ ، باجا لا', words: ['دارا', 'آ', 'باجا', 'لا'], roman: 'Daara aa, baaja la' },
      { text: 'تارا جا ، تاشا لا', words: ['تارا', 'جا', 'تاشا', 'لا'], roman: 'Taara ja, taasha la' },
      { text: 'باجا لا ، تاشا لا', words: ['باجا', 'لا', 'تاشا', 'لا'], roman: 'Baaja la, taasha la' },
      { text: 'آپا آ ، گانا گا', words: ['آپا', 'آ', 'گانا', 'گا'], roman: 'Aapa aa, gaana ga' },
      { text: 'کاکا آنا ، تالا لانا', words: ['کاکا', 'آنا', 'تالا', 'لانا'], roman: 'Kaaka aana, taala laana' },
      { text: 'چاچا آنا ، چارا لانا', words: ['چاچا', 'آنا', 'چارا', 'لانا'], roman: 'Chaacha aana, chaara laana' },
      { text: 'لالا آیا ، آٹا لایا', words: ['لالا', 'آیا', 'آٹا', 'لایا'], roman: 'Laala aaya, aata laaya' },
      { text: 'ماما آیا ، مالا لایا', words: ['ماما', 'آیا', 'مالا', 'لایا'], roman: 'Maama aaya, maala laaya' }
    ]
  },

  // LESSON 14
  {
    lessonNumber: 14,
    titleUrdu: 'سبق نمبر ۱۴: الف کے جوڑ والے با معنی ۳ حرفی الفاظ و مرکبات',
    titleEnglish: 'Lesson 14: 3-Letter Medial Alif Words & Compound Phrases',
    pageNumber: 21,
    sectionId: 'section_2',
    sectionNameUrdu: 'مرکب الفاظ',
    instructionUrdu: 'باغ، ناک، تاج، کار... اور مرکب الفاظ (پان دان، حال چال، کام کاج، شان دار، پاک باز)۔',
    instructionEnglish: 'Learn consonant-Alif-consonant words and 2-word compound nouns.',
    contentType: 'words_grid',
    wordGroups: [
      {
        title: '۳ حرفی الف والے الفاظ',
        words: [
          { text: 'بال', roman: 'Baal', meaning: 'Hair' },
          { text: 'باغ', roman: 'Baagh', meaning: 'Garden' },
          { text: 'بات', roman: 'Baat', meaning: 'Talk' },
          { text: 'باپ', roman: 'Baap', meaning: 'Father' },
          { text: 'تاج', roman: 'Taaj', meaning: 'Crown' },
          { text: 'تال', roman: 'Taal', meaning: 'Rhythm / Pond' },
          { text: 'تار', roman: 'Taar', meaning: 'Wire' },
          { text: 'پان', roman: 'Paan', meaning: 'Betel Leaf' },
          { text: 'پاک', roman: 'Paak', meaning: 'Pure' },
          { text: 'پاس', roman: 'Paas', meaning: 'Near' },
          { text: 'جام', roman: 'Jaam', meaning: 'Goblet / Jamun' },
          { text: 'جال', roman: 'Jaal', meaning: 'Net' },
          { text: 'جان', roman: 'Jaan', meaning: 'Life' },
          { text: 'خاص', roman: 'Khaas', meaning: 'Special' },
          { text: 'خاک', roman: 'Khaak', meaning: 'Dust / Earth' },
          { text: 'دام', roman: 'Daam', meaning: 'Price' },
          { text: 'دال', roman: 'Daal', meaning: 'Lentils' },
          { text: 'داغ', roman: 'Daagh', meaning: 'Stain' },
          { text: 'رات', roman: 'Raat', meaning: 'Night' },
          { text: 'راز', roman: 'Raaz', meaning: 'Secret' },
          { text: 'شام', roman: 'Shaam', meaning: 'Evening' },
          { text: 'شاخ', roman: 'Shaakh', meaning: 'Branch' },
          { text: 'نام', roman: 'Naam', meaning: 'Name' },
          { text: 'ناک', roman: 'Naak', meaning: 'Nose' },
          { text: 'کام', roman: 'Kaam', meaning: 'Work' },
          { text: 'کان', roman: 'Kaan', meaning: 'Ear' },
          { text: 'کار', roman: 'Kaar', meaning: 'Car' }
        ]
      },
      {
        title: 'مرکب الفاظ (دو الفاظ کے جوڑے)',
        words: [
          { text: 'پان دان', roman: 'Paan Daan', meaning: 'Betel box' },
          { text: 'حال چال', roman: 'Haal Chaal', meaning: 'Wellbeing' },
          { text: 'کام کاج', roman: 'Kaam Kaaj', meaning: 'Chores / Work' },
          { text: 'شان دار', roman: 'Shaan Daar', meaning: 'Grand / Splendid' },
          { text: 'پاک باز', roman: 'Paak Baaz', meaning: 'Virtuous' },
          { text: 'خاردار', roman: 'Khaar Daar', meaning: 'Thorny' },
          { text: 'بادبان', roman: 'Baadbaan', meaning: 'Sail' },
          { text: 'مال دار', roman: 'Maal Daar', meaning: 'Wealthy' },
          { text: 'تاج دار', roman: 'Taaj Daar', meaning: 'Crowned King' },
          { text: 'یادگار', roman: 'Yaadgaar', meaning: 'Memorable / Monument' },
          { text: 'جان دار', roman: 'Jaan Daar', meaning: 'Lively / Strong' },
          { text: 'پاک صاف', roman: 'Paak Saaf', meaning: 'Clean & Pure' }
        ]
      }
    ]
  },

  // LESSON 15
  {
    lessonNumber: 15,
    titleUrdu: 'سبق نمبر ۱۵: مخلوط مشق "بازار"',
    titleEnglish: 'Lesson 15: Mixed Reading Passage "Bazaar"',
    pageNumber: 23,
    sectionId: 'section_2',
    sectionNameUrdu: 'مخلوط مشق',
    instructionUrdu: 'بازار کے موضوع پر خوبصورت مشقی جملے اور ۴ حرفی الفاظ۔',
    instructionEnglish: 'Fluent reading paragraph about going to the market.',
    contentType: 'sentences',
    sentences: [
      { text: 'تاج آج بازار جانا', words: ['تاج', 'آج', 'بازار', 'جانا'], roman: 'Taaj aaj bazaar jaana' },
      { text: 'بازار جانا انار لانا', words: ['بازار', 'جانا', 'انار', 'لانا'], roman: 'Bazaar jaana anaar laana' },
      { text: 'نان لانا پان لانا', words: ['نان', 'لانا', 'پان', 'لانا'], roman: 'Naan laana paan laana' },
      { text: 'آم جام دال لانا', words: ['آم', 'جام', 'دال', 'لانا'], roman: 'Aam jaam daal laana' },
      { text: 'چار نان پان لانا', words: ['چار', 'نان', 'پان', 'لانا'], roman: 'Chaar naan paan laana' },
      { text: 'سات جام آم لانا', words: ['سات', 'جام', 'آم', 'لانا'], roman: 'Saat jaam aam laana' },
      { text: 'دس لال انار لانا', words: ['دس', 'لال', 'انار', 'لانا'], roman: 'Das laal anaar laana' },
      { text: 'لال لال جام لانا', words: ['لال', 'لال', 'جام', 'لانا'], roman: 'Laal laal jaam laana' }
    ],
    exercisePracticeWords: ['آرام', 'آسان', 'آباد', 'آغاز', 'بازار', 'بادام', 'تالاب', 'سامان', 'نادان', 'ناکام']
  },

  // LESSON 16
  {
    lessonNumber: 16,
    titleUrdu: 'سبق نمبر ۱۶: اعراب کی پہچان - زبر (ـَ)',
    titleEnglish: 'Lesson 16: Diacritics - Zabar (Fat-ha / Short "A" Sound)',
    pageNumber: 24,
    sectionId: 'section_3',
    sectionNameUrdu: 'اعراب (زبر)',
    ruleExplanationUrdu: 'زبر حرف کے اوپر ہوتا ہے، جس سے ہلکی سی "اَ" کی آواز نکلتی ہے۔ جیسے دَس، اَب، رَب۔',
    ruleExplanationEnglish: 'Zabar sits on top of the letter and gives a crisp short "a" sound.',
    instructionUrdu: 'نہ جڑنے اور جڑنے والے زبر والے دو حرفی الفاظ کی مشق۔',
    instructionEnglish: 'Master 2-letter words pronounced with Zabar.',
    contentType: 'words_grid',
    words: [
      { text: 'دَس', roman: 'Das', meaning: 'Ten' },
      { text: 'اَب', roman: 'Ab', meaning: 'Now' },
      { text: 'رَب', roman: 'Rab', meaning: 'Lord' },
      { text: 'رَٹ', roman: 'Rat', meaning: 'Repeat / Rote' },
      { text: 'جَب', roman: 'Jab', meaning: 'When' },
      { text: 'سَب', roman: 'Sab', meaning: 'All' },
      { text: 'لَب', roman: 'Lab', meaning: 'Lips' },
      { text: 'کَب', roman: 'Kab', meaning: 'When?' },
      { text: 'شَب', roman: 'Shab', meaning: 'Night' },
      { text: 'حَج', roman: 'Hajj', meaning: 'Pilgrimage' },
      { text: 'چَل', roman: 'Chal', meaning: 'Walk / Move' },
      { text: 'نَل', roman: 'Nal', meaning: 'Tap' },
      { text: 'حَل', roman: 'Hal', meaning: 'Solution / Plow' },
      { text: 'سَچ', roman: 'Sach', meaning: 'True' },
      { text: 'حَق', roman: 'Haq', meaning: 'Truth / Right' },
      { text: 'خَط', roman: 'Khat', meaning: 'Letter' },
      { text: 'بَس', roman: 'Bas', meaning: 'Enough / Bus' }
    ]
  },

  // LESSON 17
  {
    lessonNumber: 17,
    titleUrdu: 'سبق نمبر ۱۷: اعراب کی پہچان - زیر (ـِ)',
    titleEnglish: 'Lesson 17: Diacritics - Zer (Kasra / Short "I" Sound)',
    pageNumber: 25,
    sectionId: 'section_3',
    sectionNameUrdu: 'اعراب (زیر)',
    ruleExplanationUrdu: 'زیر حرف کے نیچے ہوتا ہے، اس سے ہلکی سی "اِ" کی آواز نکلتی ہے۔ جیسے دِل، اِک، اِس۔',
    ruleExplanationEnglish: 'Zer sits below the letter and produces a crisp short "i" sound.',
    instructionUrdu: 'زیر والے جڑنے اور نہ جڑنے والے دو حرفی الفاظ۔',
    instructionEnglish: 'Master Zer words: Dil, Ik, Is, In, Gin, Mil, Bil, Til.',
    contentType: 'words_grid',
    words: [
      { text: 'دِل', roman: 'Dil', meaning: 'Heart' },
      { text: 'اِک', roman: 'Ik', meaning: 'One' },
      { text: 'اِس', roman: 'Is', meaning: 'This' },
      { text: 'اِن', roman: 'In', meaning: 'These' },
      { text: 'دِن', roman: 'Din', meaning: 'Day' },
      { text: 'رِس', roman: 'Ris', meaning: 'Trickle' },
      { text: 'جِس', roman: 'Jis', meaning: 'Whom / Which' },
      { text: 'بِل', roman: 'Bil', meaning: 'Burrow / Bill' },
      { text: 'تِل', roman: 'Til', meaning: 'Sesame / Mole' },
      { text: 'ضِد', roman: 'Zid', meaning: 'Stubbornness' },
      { text: 'پِن', roman: 'Pin', meaning: 'Pin' },
      { text: 'جِن', roman: 'Jin', meaning: 'Jinn' },
      { text: 'گِن', roman: 'Gin', meaning: 'Count' },
      { text: 'مِل', roman: 'Mil', meaning: 'Meet' },
      { text: 'گِر', roman: 'Gir', meaning: 'Fall' },
      { text: 'بِک', roman: 'Bik', meaning: 'Sell' },
      { text: 'نِب', roman: 'Nib', meaning: 'Pen Nib' }
    ]
  },

  // LESSON 18
  {
    lessonNumber: 18,
    titleUrdu: 'سبق نمبر ۱۸: اعراب کی پہچان - پیش (ـُ)',
    titleEnglish: 'Lesson 18: Diacritics - Pesh (Damma / Short "U" Sound)',
    pageNumber: 26,
    sectionId: 'section_3',
    sectionNameUrdu: 'اعراب (پیش)',
    ruleExplanationUrdu: 'پیش حرف کے اوپر ہوتا ہے، جس سے ہلکی سی "اُ" کی آواز نکلتی ہے۔ جیسے گُل، اُن، اُس، دُم۔',
    ruleExplanationEnglish: 'Pesh sits on top of the letter and produces a short "u" sound.',
    instructionUrdu: 'پیش والے دو حرفی الفاظ کی پہچان اور مشق۔',
    instructionEnglish: 'Master Pesh words: Gul, Un, Us, Uf, Ruk, Dum, Chup, Tum, Kul.',
    contentType: 'words_grid',
    words: [
      { text: 'گُل', roman: 'Gul', meaning: 'Rose / Flower' },
      { text: 'اُن', roman: 'Un', meaning: 'Them' },
      { text: 'اُس', roman: 'Us', meaning: 'Him / Her' },
      { text: 'اُف', roman: 'Uf', meaning: 'Ugh!' },
      { text: 'رُک', roman: 'Ruk', meaning: 'Stop' },
      { text: 'دُم', roman: 'Dum', meaning: 'Tail' },
      { text: 'رُخ', roman: 'Rukh', meaning: 'Face / Direction' },
      { text: 'رُت', roman: 'Rut', meaning: 'Season' },
      { text: 'گُڑ', roman: 'Gur', meaning: 'Jaggery' },
      { text: 'سُر', roman: 'Sur', meaning: 'Tune / Melody' },
      { text: 'چُپ', roman: 'Chup', meaning: 'Quiet' },
      { text: 'تُم', roman: 'Tum', meaning: 'You' },
      { text: 'گُم', roman: 'Gum', meaning: 'Lost' },
      { text: 'گُن', roman: 'Gun', meaning: 'Quality' },
      { text: 'کُل', roman: 'Kul', meaning: 'Total' },
      { text: 'سُن', roman: 'Sun', meaning: 'Listen' },
      { text: 'چُن', roman: 'Chun', meaning: 'Choose / Pick' },
      { text: 'پُل', roman: 'Pul', meaning: 'Bridge' }
    ]
  },

  // LESSON 19
  {
    lessonNumber: 19,
    titleUrdu: 'سبق نمبر ۱۹: زبر، زیر اور پیش کی مشترکہ مشق',
    titleEnglish: 'Lesson 19: Comprehensive Diacritics Synthesis & Flow',
    pageNumber: 27,
    sectionId: 'section_3',
    sectionNameUrdu: 'مشترکہ مشق',
    instructionUrdu: 'زبر، زیر اور پیش کو ملا کر روانی سے پڑھوائیں: بک بک مت کر، مل جل کر چل، اس پل پر رک۔',
    instructionEnglish: 'Differentiate between Zabar, Zer, and Pesh in contrast pairs and short phrases.',
    contentType: 'sentences',
    sentences: [
      { text: 'بَک بَک مَت کَر', words: ['بَک', 'بَک', 'مَت', 'کَر'], roman: 'Bak bak mat kar' },
      { text: 'مِل جُل کَر چَل', words: ['مِل', 'جُل', 'کَر', 'چَل'], roman: 'Mil jul kar chal' },
      { text: 'اُس پُل پَر رُک', words: ['اُس', 'پُل', 'پَر', 'رُک'], roman: 'Us pul par ruk' },
      { text: 'سُن حَق پَر چَل', words: ['سُن', 'حَق', 'پَر', 'چَل'], roman: 'Sun haq par chal' },
      { text: 'سَچ پَر ڈَٹ جا', words: ['سَچ', 'پَر', 'ڈَٹ', 'جا'], roman: 'Sach par dat ja' },
      { text: 'بُل بُل کا گُل', words: ['بُل', 'بُل', 'کا', 'گُل'], roman: 'Bulbul ka gul' }
    ],
    exercisePracticeWords: ['اَب', 'رَب', 'رُب', 'رَٹ', 'سُن', 'حَق', 'پُر', 'چَل', 'بَس', 'سَچ', 'گُل', 'دِل', 'بِل']
  },

  // LESSON 20
  {
    lessonNumber: 20,
    titleUrdu: 'سبق نمبر ۲۰: واؤ مجہول (و / O Sound)',
    titleEnglish: 'Lesson 20: Waw Majhool (Long "O" Vowel Sound)',
    pageNumber: 28,
    sectionId: 'section_4',
    sectionNameUrdu: 'واؤ مجہول',
    ruleExplanationUrdu: 'تمام حروف کے ساتھ واؤ کا جوڑ بغیر پیش کے مجہول پڑھا جاتا ہے (او، بو، سو، مور، چور، شور، طوطا)۔',
    ruleExplanationEnglish: 'Waw Majhool produces the round open "O" sound as in Boat or Moor.',
    instructionUrdu: 'واؤ مجہول کے الفاظ اور جملوں کی بار بار مشق کروائی جائے۔',
    instructionEnglish: 'Master Waw Majhool vocabulary: Mor, Chor, Shor, Bol, Top, Chot, Note, Kot.',
    contentType: 'words_grid',
    words: [
      { text: 'مور', roman: 'Mor', meaning: 'Peacock' },
      { text: 'چور', roman: 'Chor', meaning: 'Thief' },
      { text: 'شور', roman: 'Shor', meaning: 'Noise' },
      { text: 'بول', roman: 'Bol', meaning: 'Speak' },
      { text: 'تول', roman: 'Tol', meaning: 'Weigh' },
      { text: 'گول', roman: 'Gol', meaning: 'Round' },
      { text: 'سوچ', roman: 'Soch', meaning: 'Think' },
      { text: 'لوگ', roman: 'Log', meaning: 'People' },
      { text: 'توپ', roman: 'Top', meaning: 'Cannon' },
      { text: 'چوٹ', roman: 'Chot', meaning: 'Injury' },
      { text: 'نوٹ', roman: 'Note', meaning: 'Currency Note' },
      { text: 'کوٹ', roman: 'Kot', meaning: 'Coat' },
      { text: 'طوطا', roman: 'Tota', meaning: 'Parrot' },
      { text: 'سونا', roman: 'Sona', meaning: 'Gold / Sleep' },
      { text: 'لوہا', roman: 'Loha', meaning: 'Iron' },
      { text: 'لوٹا', roman: 'Lota', meaning: 'Pitcher' },
      { text: 'رویا', roman: 'Roya', meaning: 'Wept' }
    ],
    sentences: [
      { text: 'طوطا آیا ، مور ناچا', words: ['طوطا', 'آیا', 'مور', 'ناچا'], roman: 'Tota aaya, mor naacha' },
      { text: 'چور آیا ، نوٹ لایا ، سونا لایا', words: ['چور', 'آیا', 'نوٹ', 'لایا', 'سونا', 'لایا'], roman: 'Chor aaya, note laaya, sona laaya' },
      { text: 'داور آیا ، کوٹ لایا ، ڈول لایا', words: ['داور', 'آیا', 'کوٹ', 'لایا', 'ڈول', 'لایا'], roman: 'Dawar aaya, kot laaya, dol laaya' }
    ]
  },

  // LESSON 21
  {
    lessonNumber: 21,
    titleUrdu: 'سبق نمبر ۲۱: واؤ معروف (وٗ / OO Sound)',
    titleEnglish: 'Lesson 21: Waw Maroof (Deep "OO" Vowel Sound)',
    pageNumber: 30,
    sectionId: 'section_4',
    sectionNameUrdu: 'واؤ معروف',
    ruleExplanationUrdu: 'واؤ معروف کی آواز لمبی کھینچ کر پڑھی جاتی ہے، جیسے اُون، دُور، رُوپ، خُوب، جُوتا، چُوٗہا، آلو۔',
    ruleExplanationEnglish: 'Waw Maroof produces the deep elongated "OO" sound like Moon or Boot.',
    instructionUrdu: 'واؤ معروف کے الفاظ اور پریکٹس جملے۔',
    instructionEnglish: 'Master Waw Maroof: Oon, Door, Roop, Khoob, Joota, Chooha, Aaloo, Chaaqoo.',
    contentType: 'words_grid',
    words: [
      { text: 'اُون', roman: 'Oon', meaning: 'Wool' },
      { text: 'دُور', roman: 'Door', meaning: 'Far' },
      { text: 'رُوپ', roman: 'Roop', meaning: 'Appearance / Form' },
      { text: 'خُوب', roman: 'Khoob', meaning: 'Good / Beautiful' },
      { text: 'خُون', roman: 'Khoon', meaning: 'Blood' },
      { text: 'جُوتا', roman: 'Joota', meaning: 'Shoe' },
      { text: 'چُونا', roman: 'Choona', meaning: 'Lime / Touch' },
      { text: 'پُورا', roman: 'Poora', meaning: 'Complete' },
      { text: 'چُوٗہا', roman: 'Chooha', meaning: 'Mouse / Rat' },
      { text: 'چُوزہ', roman: 'Chooza', meaning: 'Chick' },
      { text: 'آلو', roman: 'Aaloo', meaning: 'Potato' },
      { text: 'راجو', roman: 'Raju', meaning: 'Raju' },
      { text: 'بابو', roman: 'Babu', meaning: 'Clerk / Gentleman' },
      { text: 'چاقو', roman: 'Chaaqoo', meaning: 'Knife' },
      { text: 'کاجو', roman: 'Kaaju', meaning: 'Cashew' }
    ],
    sentences: [
      { text: 'رامو بابو لالو آنا ، بازار جانا جوتا لانا', words: ['رامو', 'بابو', 'لالو', 'آنا', 'بازار', 'جانا', 'جوتا', 'لانا'], roman: 'Ramu babu lalu aana, bazaar jaana joota laana' },
      { text: 'رامو دس آلو لانا ، بابو تم کاجو لانا', words: ['رامو', 'دس', 'آلو', 'لانا', 'بابو', 'تم', 'کاجو', 'لانا'], roman: 'Ramu das aaloo laana, babu tum kaaju laana' },
      { text: 'آج سب بازار جانا ، آلو کاجو چاقو لانا', words: ['آج', 'سب', 'بازار', 'جانا', 'آلو', 'کاجو', 'چاقو', 'لانا'], roman: 'Aaj sab bazaar jaana, aaloo kaaju chaaqoo laana' }
    ]
  },

  // LESSON 22
  {
    lessonNumber: 22,
    titleUrdu: 'سبق نمبر ۲۲: واؤ لین (ـَو / AU Sound)',
    titleEnglish: 'Lesson 22: Waw Leen (Diphthong "AU" / "AW" Sound)',
    pageNumber: 32,
    sectionId: 'section_4',
    sectionNameUrdu: 'واؤ لین',
    ruleExplanationUrdu: 'واؤ کی وہ آواز جو الف یا زبر کی آواز آنے کے بعد سنائی دیتی ہے واؤ لین کہلاتی ہے۔ جیسے چَوک، حَوض، خَوف، دَوڑ، قَوم، مَوج۔',
    ruleExplanationEnglish: 'When a consonant has Zabar followed by Waw, it creates the "AU/AW" diphthong.',
    instructionUrdu: 'واؤ لین کے الفاظ اور معنی خیز جملے۔',
    instructionEnglish: 'Master Waw Leen words: Chowk, Hawz, Khauf, Daur, Qawm, Mawj, Mawt, Aulad.',
    contentType: 'words_grid',
    words: [
      { text: 'چَوک', roman: 'Chowk', meaning: 'Square / Crossroad' },
      { text: 'حَوض', roman: 'Hawz', meaning: 'Water Pool' },
      { text: 'خَوف', roman: 'Khauf', meaning: 'Fear' },
      { text: 'ذَوق', roman: 'Zauq', meaning: 'Taste / Passion' },
      { text: 'اَور', roman: 'Aur', meaning: 'And' },
      { text: 'دَوڑ', roman: 'Daur', meaning: 'Run' },
      { text: 'صَوم', roman: 'Saum', meaning: 'Fast (Roza)' },
      { text: 'غَور', roman: 'Ghaur', meaning: 'Contemplation' },
      { text: 'فَوج', roman: 'Fauj', meaning: 'Army' },
      { text: 'قَوم', roman: 'Qawm', meaning: 'Nation' },
      { text: 'مَوج', roman: 'Mawj', meaning: 'Wave / Joy' },
      { text: 'مَوت', roman: 'Mawt', meaning: 'Death' },
      { text: 'اَوراق', roman: 'Auraaq', meaning: 'Leaves / Pages' },
      { text: 'اَوزار', roman: 'Auzaar', meaning: 'Tools' },
      { text: 'اَولاد', roman: 'Aulaad', meaning: 'Children / Offspring' }
    ],
    sentences: [
      { text: 'شوکت چوک جانا ، دوڑ کر جانا', words: ['شوکت', 'چوک', 'جانا', 'دوڑ', 'کر', 'جانا'], roman: 'Shaukat chowk jaana, daur kar jaana' },
      { text: 'سو پان اور نو آم لانا', words: ['سو', 'پان', 'اور', 'نو', 'آم', 'لانا'], roman: 'Sau paan aur nau aam laana' },
      { text: 'سودا لے کر لوٹ آنا', words: ['سودا', 'لے', 'کر', 'لوٹ', 'آنا'], roman: 'Sauda le kar laut aana' }
    ]
  },

  // LESSON 23
  {
    lessonNumber: 23,
    titleUrdu: 'سبق نمبر ۲۳: یائے معروف (ی / EE Sound)',
    titleEnglish: 'Lesson 23: Ya-e-Maroof (Long "EE" Vowel Sound)',
    pageNumber: 33,
    sectionId: 'section_4',
    sectionNameUrdu: 'یائے معروف',
    ruleExplanationUrdu: 'چھوٹی "ی" جس میں آواز نیچے کی طرف کھینچ کر پڑھی جاتی ہے یائے معروف کہلاتی ہے، جیسے پانی، نانی، دادی، عید، تیر، چیز۔',
    ruleExplanationEnglish: 'Ya-e-Maroof gives the elongated bright "EE" sound as in Paani, Daadi, Eid, Teer.',
    instructionUrdu: 'آخر اور درمیان میں یائے معروف کی مشق۔',
    instructionEnglish: 'Practice Ya-e-Maroof in final and medial positions.',
    contentType: 'words_grid',
    words: [
      { text: 'پانی', roman: 'Paani', meaning: 'Water' },
      { text: 'دادی', roman: 'Daadi', meaning: 'Grandmother' },
      { text: 'نانی', roman: 'Naani', meaning: 'Maternal Grandmother' },
      { text: 'باجی', roman: 'Baaji', meaning: 'Elder Sister' },
      { text: 'حاجی', roman: 'Haaji', meaning: 'Pilgrim' },
      { text: 'رانی', roman: 'Raani', meaning: 'Queen' },
      { text: 'قاضی', roman: 'Qaazi', meaning: 'Judge' },
      { text: 'کافی', roman: 'Kaafi', meaning: 'Enough / Coffee' },
      { text: 'کالی', roman: 'Kaali', meaning: 'Black' },
      { text: 'مالی', roman: 'Maali', meaning: 'Gardener' },
      { text: 'ٹوپی', roman: 'Topi', meaning: 'Cap' },
      { text: 'روٹی', roman: 'Roti', meaning: 'Bread' },
      { text: 'عید', roman: 'Eid', meaning: 'Festival' },
      { text: 'تیر', roman: 'Teer', meaning: 'Arrow' },
      { text: 'چیز', roman: 'Cheez', meaning: 'Thing' },
      { text: 'شیر', roman: 'Sheer', meaning: 'Lion / Milk' },
      { text: 'گیت', roman: 'Geet', meaning: 'Song' },
      { text: 'نیم', roman: 'Neem', meaning: 'Neem Tree' }
    ],
    sentences: [
      { text: 'عید کا دن ، آم کا بیج ، نیم کا درخت', words: ['عید', 'کا', 'دن', 'آم', 'کا', 'بیج', 'نیم', 'کا', 'درخت'], roman: 'Eid ka din, aam ka beej, neem ka darakht' },
      { text: 'خوشی کا گیت ، چیل کی اڑان ، اسکول کی فیس', words: ['خوشی', 'کا', 'گیت', 'چیل', 'کی', 'اڑان', 'اسکول', 'کی', 'فیس'], roman: 'Khushi ka geet, cheel ki uraan, school ki fees' }
    ]
  },

  // LESSON 24
  {
    lessonNumber: 24,
    titleUrdu: 'سبق نمبر ۲۴: یائے مجہول (ے / E Sound) اور سبق "لے لو"',
    titleEnglish: 'Lesson 24: Ya-e-Majhool (Long "E/AY" Sound) & "Le Lo" Rhyme',
    pageNumber: 35,
    sectionId: 'section_4',
    sectionNameUrdu: 'یائے مجہول',
    ruleExplanationUrdu: 'بڑی "ے" جو کھینچ کر نہیں پڑھی جاتی یائے مجہول کہلاتی ہے، جیسے تارے، باجے، تالے، کالے، گانے۔',
    ruleExplanationEnglish: 'Badi Ye (ے) at the end of words produces the "E/AY" sound as in Taare, Gaane, Kaale.',
    instructionUrdu: 'یائے مجہول کے الفاظ اور مقبول مشقی نظم "لے لو"۔',
    instructionEnglish: 'Master Badi Ye endings and read the "Le Lo" rhythm.',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: لے لو (Le Lo)',
        lines: [
          'ڈورے لے لو ، تاگے لے لو',
          'باجے لے لو ، تاشے لے لو',
          'کالے کالے موزے لے لو',
          'سونے کے دو بالے لے لو',
          'گانے والے آلے لے لو',
          'لوہے کے دس تالے لے لو'
        ]
      }
    ],
    exercisePracticeWords: ['تارے', 'تاشے', 'تازے', 'باجے', 'پارے', 'جالے', 'دانے', 'سارے', 'تالے', 'کالے', 'گانے', 'موزے']
  },

  // LESSON 25
  {
    lessonNumber: 25,
    titleUrdu: 'سبق نمبر ۲۵: درمیان میں یائے مجہول (ریل، پیڑ، کیلا)',
    titleEnglish: 'Lesson 25: Medial Ya-e-Majhool Words',
    pageNumber: 37,
    sectionId: 'section_4',
    sectionNameUrdu: 'درمیان میں ے',
    ruleExplanationUrdu: 'جب یائے مجہول لفظ کے درمیان آئے جیسے ایک، ریل، پیڑ، تیل، جیل، بیگ، پیٹ، بیٹا، کیلا، میرا۔',
    ruleExplanationEnglish: 'When Majhool Ye appears inside words, it retains the "E/AY" sound.',
    instructionUrdu: 'درمیان میں یائے مجہول کی پہچان اور روانی سے پڑھائی۔',
    instructionEnglish: 'Master medial Majhool Ye words.',
    contentType: 'words_grid',
    words: [
      { text: 'ایک', roman: 'Ek', meaning: 'One' },
      { text: 'ریل', roman: 'Rail', meaning: 'Train' },
      { text: 'پیڑ', roman: 'Per', meaning: 'Tree' },
      { text: 'تیل', roman: 'Tel', meaning: 'Oil' },
      { text: 'جیل', roman: 'Jail', meaning: 'Prison' },
      { text: 'بیگ', roman: 'Bag', meaning: 'Bag' },
      { text: 'پیٹ', roman: 'Pet', meaning: 'Stomach' },
      { text: 'بیٹا', roman: 'Beta', meaning: 'Son' },
      { text: 'کیلا', roman: 'Kela', meaning: 'Banana' },
      { text: 'میرا', roman: 'Mera', meaning: 'Mine / My' },
      { text: 'تیرا', roman: 'Tera', meaning: 'Yours' },
      { text: 'بیٹے', roman: 'Bete', meaning: 'Sons' },
      { text: 'کیلے', roman: 'Kele', meaning: 'Bananas' },
      { text: 'میلے', roman: 'Mele', meaning: 'Fairs / Dirty' }
    ]
  },

  // LESSON 26
  {
    lessonNumber: 26,
    titleUrdu: 'سبق نمبر ۲۶: یائے لین (ـَی / AI Sound)',
    titleEnglish: 'Lesson 26: Ya-e-Leen (Diphthong "AI" Sound - Pair, Sair, Aisa)',
    pageNumber: 38,
    sectionId: 'section_4',
    sectionNameUrdu: 'یائے لین',
    ruleExplanationUrdu: 'جب حرف پر زبر ہو اور بعد میں یائے ہو تو یائے لین بنتی ہے (عَیب، فَیض، اَیسا، پَیسا، بَیل، سَیر، پَیر)۔',
    ruleExplanationEnglish: 'When Zabar is followed by Ya, it produces the sharp "AI" diphthong like Eye or Sky.',
    instructionUrdu: 'یائے لین کے الفاظ اور معنی کی مشق۔',
    instructionEnglish: 'Master Ya-e-Leen vocabulary: Bail, Pair, Sair, Aisa, Paisa, Maina, Hairat, Haider.',
    contentType: 'words_grid',
    words: [
      { text: 'بَیل', roman: 'Bail', meaning: 'Bull / Ox' },
      { text: 'پَیر', roman: 'Pair', meaning: 'Foot / Leg' },
      { text: 'سَیر', roman: 'Sair', meaning: 'Walk / Tour' },
      { text: 'غَیر', roman: 'Ghair', meaning: 'Stranger / Other' },
      { text: 'عَیب', roman: 'Aib', meaning: 'Fault / Flaw' },
      { text: 'فَیض', roman: 'Faiz', meaning: 'Grace / Blessing' },
      { text: 'اَیسا', roman: 'Aisa', meaning: 'Like this' },
      { text: 'پَیسا', roman: 'Paisa', meaning: 'Money' },
      { text: 'مَینا', roman: 'Maina', meaning: 'Myna Bird' },
      { text: 'حَیرت', roman: 'Hairat', meaning: 'Wonder / Surprise' },
      { text: 'حَیدر', roman: 'Haider', meaning: 'Lion / Haider' },
      { text: 'پَیدل', roman: 'Paidal', meaning: 'On Foot' },
      { text: 'خَیبر', roman: 'Khaibar', meaning: 'Khaibar' },
      { text: 'زَینب', roman: 'Zainab', meaning: 'Zainab' }
    ]
  },

  // LESSON 29 / 30
  {
    lessonNumber: 29,
    titleUrdu: 'سبق نمبر ۲۹ و ۳۰: ہائے مخلوط (دو چشمی ھ والے بھکاری حروف)',
    titleEnglish: 'Lesson 29 & 30: Aspirated Compound Letters (Do-Chashmi He: Bh, Ph, Th)',
    pageNumber: 41,
    sectionId: 'section_5',
    sectionNameUrdu: 'دو چشمی ھ',
    ruleExplanationUrdu: 'ہکاری حروف: یہ دو آوازوں کا مجموعہ نہیں بلکہ ایک ہی بھاری آواز ہوتی ہے (ب + ھ = بھ، پ + ھ = پھ، ت + ھ = تھ، ٹ + ھ = ٹھ، ج + ھ = جھ، چ + ھ = چھ، د + ھ = دھ، ڈ + ھ = ڈھ، ک + ھ = کھ، گ + ھ = گھ)۔',
    ruleExplanationEnglish: 'Urdu aspirated consonants (Bha, Pha, Tha, T-ha, Jha, Chha, Dha, D-ha, Kha, Gha).',
    instructionUrdu: 'دو چشمی ھ کے الفاظ، مرکبات اور جملوں کی مشق کروائیں۔',
    instructionEnglish: 'Practice reading words with Do-Chashmi He: Phal, Ghar, Khaat, Haath, Bhaalu, Phool.',
    contentType: 'words_grid',
    words: [
      { text: 'پھل', roman: 'Phal', meaning: 'Fruit' },
      { text: 'گھر', roman: 'Ghar', meaning: 'House / Home' },
      { text: 'کھاٹ', roman: 'Khaat', meaning: 'Cot / Bed' },
      { text: 'ہاتھ', roman: 'Haath', meaning: 'Hand' },
      { text: 'چھت', roman: 'Chhat', meaning: 'Roof' },
      { text: 'بھاپ', roman: 'Bhaap', meaning: 'Steam' },
      { text: 'تھال', roman: 'Thaal', meaning: 'Large Plate' },
      { text: 'گھاس', roman: 'Ghaas', meaning: 'Grass' },
      { text: 'کھانا', roman: 'Khaana', meaning: 'Food / To Eat' },
      { text: 'چھاتا', roman: 'Chhaata', meaning: 'Umbrella' },
      { text: 'جھاڑی', roman: 'Jhaari', meaning: 'Bush' },
      { text: 'ہاتھی', roman: 'Haathi', meaning: 'Elephant' },
      { text: 'پھول', roman: 'Phool', meaning: 'Flower' },
      { text: 'بھالو', roman: 'Bhaalu', meaning: 'Bear' },
      { text: 'گھوڑا', roman: 'Ghora', meaning: 'Horse' },
      { text: 'بھارت', roman: 'Bharat', meaning: 'India' },
      { text: 'دھوبی', roman: 'Dhobi', meaning: 'Washerman' }
    ],
    sentences: [
      { text: 'ہمارا بھارت ، میٹھا شربت ، ٹھنڈی ہوا', words: ['ہمارا', 'بھارت', 'میٹھا', 'شربت', 'ٹھنڈی', 'ہوا'], roman: 'Hamara Bharat, meetha sharbat, thandi hawa' },
      { text: 'رحم دل ہاتھی ، ہری گھاس ، سوتی دھاگا', words: ['رحم', 'دل', 'ہاتھی', 'ہری', 'گھاس', 'سوتی', 'دھاگا'], roman: 'Raham dil haathi, hari ghaas, suti dhaaga' }
    ]
  },

  // LESSON 31
  {
    lessonNumber: 31,
    titleUrdu: 'سبق نمبر ۳۱: ہائے ملفوظی (ہ) اور ہائے مختفی (ہ)',
    titleEnglish: 'Lesson 31: Audible He (Malfoozi) vs Silent Final He (Mukhtafi)',
    pageNumber: 44,
    sectionId: 'section_5',
    sectionNameUrdu: 'ہائے ملفوظی و مختفی',
    ruleExplanationUrdu: 'ہائے ملفوظی: وہ ہ جو اپنی پوری آواز ظاہر کرے (بہن، مہک، نہر، شاہ، راہ)۔ ہائے مختفی: لفظ کے آخر میں آنے والی ہ جو مختصر زبر کی طرح ادا ہوتی ہے (بارہ، تارہ، پردہ، دانہ)۔',
    ruleExplanationEnglish: 'Learn when He is fully vocalized versus when it softly acts as an "a" ending.',
    instructionUrdu: 'ملفوظی اور مختفی ہ کی باریک تفریق سمجھائیں۔',
    instructionEnglish: 'Master Behan, Mehak, Nehar vs Baarah, Taarah, Pardah, Daana.',
    contentType: 'words_grid',
    wordGroups: [
      {
        title: 'ہائے ملفوظی (پوری آواز والی)',
        words: [
          { text: 'بہن', roman: 'Behan', meaning: 'Sister' },
          { text: 'مہک', roman: 'Mehak', meaning: 'Fragrance' },
          { text: 'نہر', roman: 'Nehar', meaning: 'Canal' },
          { text: 'شہر', roman: 'Shahar', meaning: 'City' },
          { text: 'شاہ', roman: 'Shaah', meaning: 'King' },
          { text: 'راہ', roman: 'Raah', meaning: 'Path' },
          { text: 'ماہر', roman: 'Maahir', meaning: 'Expert' },
          { text: 'بہت', roman: 'Bahut', meaning: 'A lot / Very' }
        ]
      },
      {
        title: 'ہائے مختفی (خفیف زبر جیسی آواز والی)',
        words: [
          { text: 'بارہ', roman: 'Baarah', meaning: 'Twelve' },
          { text: 'تارہ', roman: 'Taarah', meaning: 'Star' },
          { text: 'پردہ', roman: 'Pardah', meaning: 'Curtain' },
          { text: 'روزہ', roman: 'Rozah', meaning: 'Fasting' },
          { text: 'زندہ', roman: 'Zindah', meaning: 'Alive' },
          { text: 'والدہ', roman: 'Waalidah', meaning: 'Mother' },
          { text: 'دانہ', roman: 'Daanah', meaning: 'Grain' },
          { text: 'چشمہ', roman: 'Chashmah', meaning: 'Spring / Glasses' }
        ]
      }
    ]
  },

  // LESSON 32
  {
    lessonNumber: 32,
    titleUrdu: 'سبق نمبر ۳۲: نون غنہ (ں) اور نظم "دیکھو میری پتنگ"',
    titleEnglish: 'Lesson 32: Noon Ghunna (Nasalization) & Kite Poem',
    pageNumber: 45,
    sectionId: 'section_5',
    sectionNameUrdu: 'نون غنہ',
    ruleExplanationUrdu: 'نون غنہ: وہ نون جس کی آواز ناک سے نکلے (ماں، ہاں، وہاں، رنگ، جنگل، چاند، آنکھ، اونٹ)۔',
    ruleExplanationEnglish: 'Noon Ghunna adds nasal resonance to vowels in medial and final positions.',
    instructionUrdu: 'نون غنہ کے الفاظ اور دلکش نظم کی مشق۔',
    instructionEnglish: 'Master Noon Ghunna words and recite "Dekho Meri Patang".',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: دیکھو میری پتنگ',
        lines: [
          'دیکھو میری پتنگ / ہے شہر میں میرا مکاں',
          'کیسا اُس کا ہے رنگ / کیسے کروں اُس کا بیاں',
          'دیکھ اُڑنے کا ڈھنگ / چلتی ہے ہر دَم گاڑیاں',
          'لوگ ہوتے ہیں دنگ / موٹر بسیں اور لاریاں',
          'جی میں ہے یہ اُمنگ / وہ شور ہوتا ہے کہ بَس',
          'میں اُڑوں اُس کے سنگ / چلتی ہو جیسے آندھیاں'
        ]
      }
    ],
    exercisePracticeWords: ['ماں', 'ہاں', 'وہاں', 'یہاں', 'کہاں', 'رنگ', 'جنگل', 'چاند', 'دانت', 'آنکھ', 'اونٹ', 'کانچ']
  },

  // LESSON 33 / 34
  {
    lessonNumber: 33,
    titleUrdu: 'سبق نمبر ۳۳ و ۳۴: تشدید (ـّ) اور نظم "امی ، ابا"',
    titleEnglish: 'Lesson 33 & 34: Tashdeed (Gemination / Double Consonant) & Poem',
    pageNumber: 46,
    sectionId: 'section_5',
    sectionNameUrdu: 'تشدید',
    ruleExplanationUrdu: 'جب کسی لفظ میں ایک ہی حرف دوبارہ ایک ساتھ آئے تو حرف کو دوبارہ نہیں لکھتے بلکہ ایک مرتبہ لکھ کر اس پر علامت تشدید (ـّ) لگا دیتے ہیں (ابّا، امّاں، منّا، سچّا، بچّہ، لڈّو، بلّی)۔',
    ruleExplanationEnglish: 'Tashdeed indicates doubling and emphasis on a consonant without rewriting it twice.',
    instructionUrdu: 'تشدید والے الفاظ اور سبق آموز نظم "امی ابا"۔',
    instructionEnglish: 'Read Tashdeed words: Abba, Amma, Munna, Sachha, Billi, Laddoo, Makkah, Izzat.',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: امی ، ابا (Ammi, Abba)',
        lines: [
          'ابا آئے ، دلّی سے اک ڈبّا لائے',
          'لڈو لائے ، پیڑے لائے ، لٹو لائے',
          'اچھا بچہ ، منّا ہے اک سچا بچہ',
          'باہر آؤ ، ہٹو آؤ ، شبّر آؤ',
          'بڑے کھائے ، بھائی اور بہنوں کو کھلائے',
          'آگے آؤ ، کھیل کھلونے لیتے جاؤ',
          'شکرپارے لے لو بچو ، کھا پی کر سب کھیلو بچو'
        ]
      }
    ],
    sentences: [
      { text: 'سب کی عزت کرو', words: ['سب', 'کی', 'عزت', 'کرو'], roman: 'Sab ki izzat karo' },
      { text: 'مکہ مقدس شہر ہے', words: ['مکہ', 'مقدس', 'شہر', 'ہے'], roman: 'Makkah muqaddas shahar hai' },
      { text: 'اتفاق میں برکت ہے', words: ['اتفاق', 'میں', 'برکت', 'ہے'], roman: 'Ittifaaq mein barkat hai' }
    ]
  },

  // LESSON 35
  {
    lessonNumber: 35,
    titleUrdu: 'سبق نمبر ۳۵: ہمزہ (ء) کی شناخت و استعمال',
    titleEnglish: 'Lesson 35: Hamza (ء) Vowel Glides & Inflections',
    pageNumber: 48,
    sectionId: 'section_5',
    sectionNameUrdu: 'ہمزہ',
    ruleExplanationUrdu: 'ہمزہ (ء) کی آواز دو حروفِ علت کے درمیان جوڑ کا کام کرتی ہے: آؤ، جاؤ، لاؤ، کھاؤ، بتایا، سنایا، آئیں، جائیں۔',
    ruleExplanationEnglish: 'Hamza serves as a glottal vowel transition between stems and suffixes.',
    instructionUrdu: 'ہمزہ کے احکام اور روزمرہ آداب کے جملے۔',
    instructionEnglish: 'Read Hamza words and practical polite imperative sentences.',
    contentType: 'sentences',
    sentences: [
      { text: 'ریاض آؤ ، حارث آؤ', words: ['ریاض', 'آؤ', 'حارث', 'آؤ'], roman: 'Riyaz aao, Haris aao' },
      { text: 'بازار جاؤ ، انار لاؤ', words: ['بازار', 'جاؤ', 'انار', 'لاؤ'], roman: 'Bazaar jaao, anaar laao' },
      { text: 'سیدھے ہاتھ سے کھانا کھاؤ', words: ['سیدھے', 'ہاتھ', 'سے', 'کھانا', 'کھاؤ'], roman: 'Seedhe haath se khaana khaao' },
      { text: 'اذان سنو ، مسجد جاؤ', words: ['اذان', 'سنو', 'مسجد', 'جاؤ'], roman: 'Azaan suno, masjid jaao' },
      { text: 'ہاتھ اٹھاؤ ، دعا کرو', words: ['ہاتھ', 'اٹھاؤ', 'دعا', 'کرو'], roman: 'Haath uthaao, dua karo' }
    ],
    exercisePracticeWords: ['آیا', 'آئی', 'آئے', 'آؤ', 'آئیے', 'آئیں', 'لایا', 'لائی', 'لائے', 'لاؤ', 'کھایا', 'کھاؤ']
  },

  // LESSON 37
  {
    lessonNumber: 37,
    titleUrdu: 'سبق نمبر ۳۷: نظم "چڑیا گھر کی سیر"',
    titleEnglish: 'Lesson 37: Children Poem "Trip to the Zoo" (Chidiya Ghar Ki Sair)',
    pageNumber: 50,
    sectionId: 'section_5',
    sectionNameUrdu: 'نظم',
    instructionUrdu: 'دو چشمی ھ کی مشق کے لیے آسان اور پرلطف نظم۔',
    instructionEnglish: 'Read and recite the classic didactic zoo poem.',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: چڑیا گھر کی سیر',
        lines: [
          'آؤ چڑیا گھر کی سیر کرو / لکھو ، پڑھو ، ہوشیار بنو',
          'ہاتھی گھوڑا بھالو دیکھو / پیڑ پودے پھول دیکھو',
          'دائیں گھومو ہاتھ اٹھاؤ / نیچے بیٹھو کھڑے ہو جاؤ',
          'بھوک لگی ہے کھانا کھاؤ / کھلی مٹھائی مت کھاؤ',
          'دھوکا کسی کو ہرگز نہ دو / جھوٹ بھی ہرگز مت بولو',
          'باغ میں تھوڑا جھولا جھولو / کھیل زیادہ مت کھیلو',
          'ٹھنڈی ہوا کے جھونکے کھاؤ / سب مل کر یہ نعرہ لگاؤ',
          'آدھی روٹی کھاؤ بچو کو پڑھاؤ'
        ]
      }
    ]
  },

  // LESSON 38
  {
    lessonNumber: 38,
    titleUrdu: 'سبق نمبر ۳۸: دو لفظی اور تین لفظی با معنی جملے',
    titleEnglish: 'Lesson 38: 2-Word & 3-Word Fluent Daily Sentences',
    pageNumber: 51,
    sectionId: 'section_6',
    sectionNameUrdu: 'جملے',
    instructionUrdu: 'طلبہ سے روانی کے ساتھ چھوٹے چھوٹے مفید جملے پڑھوائیں اور سمجھائیں۔',
    instructionEnglish: 'Read essential moral, hygienic, and daily school phrases.',
    contentType: 'sentences',
    sentences: [
      { text: 'جلدی سو ، صبح اٹھ', words: ['جلدی', 'سو', 'صبح', 'اٹھ'], roman: 'Jaldi so, subah uth' },
      { text: 'برش کر ، غسل کر', words: ['برش', 'کر', 'غسل', 'کر'], roman: 'Brush kar, ghusl kar' },
      { text: 'مدرسہ جا ، کتاب پڑھ', words: ['مدرسہ', 'جا', 'کتاب', 'پڑھ'], roman: 'Madrasa ja, kitaab parh' },
      { text: 'ورزش کر ، ناشتہ کر', words: ['ورزش', 'کر', 'ناشتہ', 'کر'], roman: 'Warzish kar, naashta kar' },
      { text: 'علم حاصل کر ، علم روشنی ہے', words: ['علم', 'حاصل', 'کر', 'علم', 'روشنی', 'ہے'], roman: 'Ilm haasil kar, ilm roshni hai' },
      { text: 'جہالت اندھیرا ہے', words: ['جہالت', 'اندھیرا', 'ہے'], roman: 'Jahaalat andhera hai' },
      { text: 'صاف پانی پی ، وقت پر کھا', words: ['صاف', 'پانی', 'پی', 'وقت', 'پر', 'کھا'], roman: 'Saaf paani pee, waqt par khaa' },
      { text: 'ہمیشہ سچ بول ، شور مت کر', words: ['ہمیشہ', 'سچ', 'بول', 'شور', 'مت', 'کر'], roman: 'Hamesha sach bol, shor mat kar' },
      { text: 'اچھی کتابیں پڑھ ، خوش خط لکھ', words: ['اچھی', 'کتابیں', 'پڑھ', 'خوش', 'خط', 'لکھ'], roman: 'Achhi kitaabein parh, khushkhat likh' }
    ]
  },

  // LESSON 42
  {
    lessonNumber: 42,
    titleUrdu: 'سبق نمبر ۴۲: واؤ معدولہ (خواب، خواجہ، خوشبو)',
    titleEnglish: 'Lesson 42: Waw Madoola (Silent Written Waw after Khaa)',
    pageNumber: 58,
    sectionId: 'section_6',
    sectionNameUrdu: 'واؤ معدولہ',
    ruleExplanationUrdu: 'وہ واؤ جو ساکت ہوتی ہے، لکھی جاتی ہے مگر تلفظ میں ظاہر نہیں کی جاتی، اسے واؤ معدولہ کہتے ہیں۔ یہ ہمیشہ خ کے بعد آتی ہے (خواب، خواجہ، خوراک، خوشی، خواہش، خوشبو، خورشید، دسترخوان)۔',
    ruleExplanationEnglish: 'Waw Madoola is written after Khaa but omitted in pronunciation (pronounced Khaab, Khushbu, Khurak).',
    instructionUrdu: 'واؤ معدولہ کی درست ادائیگی اور جملوں کا مطالعہ۔',
    instructionEnglish: 'Master Waw Madoola spelling and correct pronunciation.',
    contentType: 'sentences',
    sentences: [
      { text: 'نبیوں کے خواب سچے ہوتے ہیں', words: ['نبیوں', 'کے', 'خواب', 'سچے', 'ہوتے', 'ہیں'], roman: 'Nabiyon ke khwaab sachhe hote hain' },
      { text: 'خوشبو کا استعمال سنت ہے', words: ['خوشبو', 'کا', 'استعمال', 'سنت', 'ہے'], roman: 'Khushbu ka istemaal sunnat hai' },
      { text: 'تاج محل خوش نما عمارت ہے', words: ['تاج', 'محل', 'خوش', 'نما', 'عمارت', 'ہے'], roman: 'Taj Mahal khushnuma imaarat hai' },
      { text: 'محنتی لوگ ہمیشہ خوش رہتے ہیں', words: ['محنتی', 'لوگ', 'ہمیشہ', 'خوش', 'رہتے', 'ہیں'], roman: 'Mehnati log hamesha khush rehte hain' },
      { text: 'خودداری اچھی صفت ہے', words: ['خودداری', 'اچھی', 'صفت', 'ہے'], roman: 'Khuddari achhi sifat hai' }
    ],
    exercisePracticeWords: ['خواب', 'خواجہ', 'خوراک', 'خوشی', 'خواہش', 'خوشبو', 'خورشید', 'دسترخوان', 'خیرخواہ', 'خوددار']
  },

  // LESSON 44
  {
    lessonNumber: 44,
    titleUrdu: 'سبق نمبر ۴۴: واؤ عطف اور زیرِ اضافت',
    titleEnglish: 'Lesson 44: Waw-e-Atf (Conjunction) & Zer-e-Izafat (Possession)',
    pageNumber: 60,
    sectionId: 'section_6',
    sectionNameUrdu: 'واؤ عطف و اضافت',
    ruleExplanationUrdu: 'واؤ عطف: دو لفظوں کو جوڑنے والا واؤ (علم و فن = علمو فن، آب و ہوا، خاص و عام)۔ زیرِ اضافت: دو الفاظ کا تعلق بتانے کے لیے زیر (ماہِ رمضان، چراغِ محفل، قواعدِ اردو، حبِ وطن)۔',
    ruleExplanationEnglish: 'Master classical Urdu compound structures: Waw-e-Atf and Zer-e-Izafat.',
    instructionUrdu: 'واؤ عطف اور زیرِ اضافت کے مرکبات کی مشق۔',
    instructionEnglish: 'Learn essential classical literary and daily compounds.',
    contentType: 'words_grid',
    wordGroups: [
      {
        title: 'واؤ عطف کے مرکبات',
        words: [
          { text: 'علم و فن', roman: 'Ilm-o-Fan', meaning: 'Knowledge & Art' },
          { text: 'آب و ہوا', roman: 'Aab-o-Hawa', meaning: 'Climate' },
          { text: 'خاص و عام', roman: 'Khaas-o-Aam', meaning: 'Everyone' },
          { text: 'تروتازہ', roman: 'Tar-o-Taaza', meaning: 'Fresh' },
          { text: 'باغ و بہار', roman: 'Baagh-o-Bahaar', meaning: 'Joyful & Blooming' },
          { text: 'امن و امان', roman: 'Amn-o-Amaan', meaning: 'Peace & Safety' },
          { text: 'مشرق و مغرب', roman: 'Mashriq-o-Maghrib', meaning: 'East & West' },
          { text: 'ادب و احترام', roman: 'Adab-o-Ehtiram', meaning: 'Respect & Honor' }
        ]
      },
      {
        title: 'زیرِ اضافت کے مرکبات',
        words: [
          { text: 'ماہِ رمضان', roman: 'Maah-e-Ramadan', meaning: 'Month of Ramadan' },
          { text: 'چراغِ محفل', roman: 'Charaagh-e-Mehfil', meaning: 'Light of the Gathering' },
          { text: 'قواعدِ اُردو', roman: 'Qawaaid-e-Urdu', meaning: 'Urdu Grammar' },
          { text: 'تعلیمِ نسواں', roman: 'Taaleem-e-Niswan', meaning: 'Female Education' },
          { text: 'حبِ وطن', roman: 'Hubb-e-Watan', meaning: 'Patriotism' },
          { text: 'رزقِ حلال', roman: 'Rizq-e-Halaal', meaning: 'Lawful Earning' },
          { text: 'آبِ زم زم', roman: 'Aab-e-Zamzam', meaning: 'Zamzam Water' },
          { text: 'خدمتِ خلق', roman: 'Khidmat-e-Khalq', meaning: 'Service to Humanity' }
        ]
      }
    ]
  },

  // LESSON 46
  {
    lessonNumber: 46,
    titleUrdu: 'سبق نمبر ۴۶: الف مقصورہ (ٰ)',
    titleEnglish: 'Lesson 46: Alif Maqsoora (Superscript Alif - Taala, Mustafa, Musa)',
    pageNumber: 62,
    sectionId: 'section_6',
    sectionNameUrdu: 'الف مقصورہ',
    ruleExplanationUrdu: 'کسی حرف کے اوپر الف کی آواز کے لیے کھڑا الف (ٰ) لگایا جاتا ہے، اسے الف مقصورہ کہتے ہیں (تعالیٰ، مولیٰ، مصطفیٰ، موسیٰ، اعلیٰ، عیسیٰ، مرتضیٰ، زکوٰۃ، صلوٰۃ)۔',
    ruleExplanationEnglish: 'Khada Alif on top of Ya or Waw pronounced as long "aa" (Taala, Mustafa, Isa).',
    instructionUrdu: 'الف مقصورہ کے اہم الفاظ اور ایمانی جملے۔',
    instructionEnglish: 'Master Alif Maqsoora in Islamic names and vocabulary.',
    contentType: 'sentences',
    sentences: [
      { text: 'اللہ تعالیٰ ہم سب کا معبود ہے', words: ['اللہ', 'تعالیٰ', 'ہم', 'سب', 'کا', 'معبود', 'ہے'], roman: 'Allah Taala ham sab ka mabood hai' },
      { text: 'مصطفیٰ جانِ رحمت صلی اللہ علیہ وسلم اللہ کے آخری رسول ہیں', words: ['مصطفیٰ', 'جانِ', 'رحمت', 'اللہ', 'کے', 'آخری', 'رسول', 'ہیں'], roman: 'Mustafa jaane rehmat Allah ke aakhri rasool hain' },
      { text: 'مخلوق میں سب سے اعلیٰ صفات ہمارے نبی کے ہیں', words: ['مخلوق', 'میں', 'سب', 'سے', 'اعلیٰ', 'صفات', 'ہمارے', 'نبی', 'کے', 'ہیں'], roman: 'Makhlooq mein sab se aala sifaat hamare Nabi ke hain' },
      { text: 'صلوٰۃ ہر مسلمان بالغ پر فرض ہے', words: ['صلوٰۃ', 'ہر', 'مسلمان', 'بالغ', 'پر', 'فرض', 'ہے'], roman: 'Salaah har musalmaan baaligh par farz hai' }
    ],
    exercisePracticeWords: ['تعالیٰ', 'مولیٰ', 'مصطفیٰ', 'موسیٰ', 'اعلیٰ', 'عیسیٰ', 'مرتضیٰ', 'ادنیٰ', 'زکوٰۃ', 'صلوٰۃ']
  },

  // LESSON 47
  {
    lessonNumber: 47,
    titleUrdu: 'سبق نمبر ۴۷: تنوین (ـً / دو زبر)',
    titleEnglish: 'Lesson 47: Tanween (Double Zabar - Fauran, Yaqeenan, Maslan)',
    pageNumber: 63,
    sectionId: 'section_6',
    sectionNameUrdu: 'تنوین',
    ruleExplanationUrdu: 'لفظ کے آخر میں تنوین (ـً) نون کی آواز پیدا کرتی ہے (فوراً = فورن، غالباً = غالبن، یقیناً = یقینن، مثلاً = مثلن، مختصراً = مختصرن)۔',
    ruleExplanationEnglish: 'Tanween at the end of a word produces the "AN" sound.',
    instructionUrdu: 'تنوین کے الفاظ اور عملی جملوں کی مشق۔',
    instructionEnglish: 'Master Tanween vocabulary in spoken and written Urdu.',
    contentType: 'sentences',
    sentences: [
      { text: 'یقیناً خدا ساری دنیا کا خالق ہے', words: ['یقیناً', 'خدا', 'ساری', 'دنیا', 'کا', 'خالق', 'ہے'], roman: 'Yaqeenan Khuda saari duniya ka Khaaliq hai' },
      { text: 'نیکی فوراً کرنا چاہیے', words: ['نیکی', 'فوراً', 'کرنا', 'چاہیے'], roman: 'Neki fauran karna chahiye' },
      { text: 'بات مختصراً کیا کرو', words: ['بات', 'مختصراً', 'کیا', 'کرو'], roman: 'Baat mukhtasaran kiya karo' },
      { text: 'مجبوراً بھی جھوٹ مت بولو', words: ['مجبوراً', 'بھی', 'جھوٹ', 'مت', 'بولو'], roman: 'Majbooran bhi jhoot mat bolo' }
    ],
    exercisePracticeWords: ['فوراً', 'غالباً', 'مجبوراً', 'یقیناً', 'مثلاً', 'مختصراً', 'اندازاً', 'تقریباً', 'عموماً', 'اتفاقاً']
  },

  // LESSON 51: ALLAH TA'ALA
  {
    lessonNumber: 51,
    titleUrdu: 'سبق نمبر ۵۱: اللہ عزوجل (مضمون)',
    titleEnglish: 'Lesson 51: Essay - Allah The Almighty (Allah Azawajal)',
    pageNumber: 69,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'طلبہ سے بلند آواز میں فہم کے ساتھ مکمل مضمون پڑھوائیں۔',
    instructionEnglish: 'Read and comprehend the core article on the Creator.',
    contentType: 'story',
    storyParagraphs: [
      'آغاز تیرے نام سے اے کارسازِ دو جہاں / رحمت تیری سب سے سوا تو سب سے بڑھ کر مہرباں',
      'اللہ ایک ہے۔ اللہ کا کوئی شریک نہیں ہے۔ وہ ہر شے کا خالق ہے۔ وہ ہر کمال و خوبی والا ہے۔ وہ ہمیشہ سے ہے اور ہمیشہ رہے گا۔ وہی زندگی اور موت دیتا ہے۔',
      'اُسی نے زمین، آسمان، چاند، سورج، ستارے اور پوری دنیا کو پیدا کیا۔ اسی نے فرشتے، جن، انسان، جانور، درخت، پہاڑ بلکہ کائنات میں موجود ہر شے اور ہر ذرے کو پیدا کیا۔ وہ کسی کا محتاج نہیں۔ تمام جہان اُسی کا محتاج ہے۔',
      'وہی ساری دنیا کا حاکم ہے۔ اُسی کے حکم سے ہوا چلتی ہے۔ بارش برستی ہے۔ وہی سب کو روزی دیتا ہے۔ وہ کھانے پینے سے پاک ہے۔ وہ بڑی شان والا ہے۔',
      'ہم سب اللہ کے بندے ہیں۔ ہم اُسی کی عبادت کرتے ہیں۔ نماز پڑھتے ہیں۔ اسی کی بارگاہ میں دعا کرتے ہیں۔ اللہ رحم کرنے والا، بخشنے والا اور توبہ قبول فرمانے والا ہے۔'
    ]
  },

  // LESSON 52: HAZRAT MUHAMMAD (SAW)
  {
    lessonNumber: 52,
    titleUrdu: 'سبق نمبر ۵۲: حضرت محمد مصطفیٰ ﷺ',
    titleEnglish: 'Lesson 52: Essay - The Holy Prophet Muhammad (Peace Be Upon Him)',
    pageNumber: 70,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'ہمارے پیارے نبی ﷺ کی حیات طیبہ، ولادت اور اخلاقِ حسنہ کا تفصیلی بیان۔',
    instructionEnglish: 'Comprehend the life, character, and universal mercy of Prophet Muhammad (SAW).',
    contentType: 'story',
    storyParagraphs: [
      'ہمارے نبی کا نام حضرت محمد صلی اللہ علیہ وسلم ہے۔ آپ اللہ کے آخری رسول ہیں۔ آپ عرب کے ایک شہر مکہ میں ۱۲ ربیع الاول پیر کے دن صبح صادق کے وقت پیدا ہوئے۔ آپ کے والد کا نام حضرت عبداللہ رضی اللہ عنہ اور والدہ کا نام حضرت آمنہ رضی اللہ عنہا ہے۔',
      'اللہ تعالیٰ نے ہمارے نبی حضرت محمد صلی اللہ علیہ وسلم کو سارے عالم کے لیے رحمت بنا کر بھیجا۔ آپ کا مرتبہ تمام مخلوق میں سب سے اعلیٰ ہے۔ آپ تمام نبیوں کے سردار ہیں۔ اللہ تعالیٰ نے آپ ﷺ پر قرآن مجید نازل فرمایا۔ سارے مسلمان آپ کے امتی ہیں اور آپ کی پیروی و اطاعت ہم سب پر لازم ہے۔',
      'ہمارے نبی حضرت محمد صلی اللہ علیہ وسلم کے اخلاق و عادات ساری دنیا کے انسانوں کے لیے اعلیٰ نمونہ ہیں۔ سچائی، امانت داری، وفاداری، عہد کی پابندی، غریبوں سے ہمدردی، یتیموں کی خبرگیری آپ کی خصوصیات ہیں۔ آپ سب سے نرمی اور محبت سے پیش آتے تھے۔',
      'کی محمد سے وفا تو نے تو ہم تیرے ہیں / یہ جہاں چیز ہے کیا لوح و قلم تیرے ہیں'
    ]
  },

  // LESSON 53: QURAN MAJEED
  {
    lessonNumber: 53,
    titleUrdu: 'سبق نمبر ۵۳: قرآن مجید',
    titleEnglish: 'Lesson 53: Essay - The Holy Quran (Quran Majeed)',
    pageNumber: 71,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'قرآن مجید کے فضائل، نزول اور اس کے آداب کی فہمائش۔',
    instructionEnglish: 'Learn about the revelation, respect, and recitation of the Holy Quran.',
    contentType: 'story',
    storyParagraphs: [
      'اللہ تعالیٰ نے انسانوں کی ہدایت و رہنمائی کے لیے اپنے نبیوں اور رسولوں پر صحیفے اور کتابیں نازل فرمائیں۔ چار بڑی مشہور کتابیں ہیں: توریت، زبور، انجیل اور قرآن مجید۔',
      'قرآن مجید رمضان المبارک کی شبِ قدر میں آسمانِ دنیا پر نازل ہوا اور وہاں سے ۲۳ سال کی مدت میں دھیرے دھیرے نازل ہوتا رہا۔ ان کتابوں میں سب سے افضل کتاب قرآن مجید ہے جو ہمارے پیارے نبی حضرت محمد صلی اللہ علیہ وسلم پر اتاری گئی۔ قرآن مجید اللہ تعالیٰ کا کلام ہے۔',
      'قرآن مجید کو زبانی یاد کرنے والے کو حافظِ قرآن کہتے ہیں۔ قرآن مجید کا ادب و احترام ضروری ہے۔ اسے بغیر وضو کے ہاتھ نہیں لگانا چاہیے۔ قرآن مجید کا پڑھنا اور پڑھانا ثواب کا کام ہے۔ جب کوئی قرآن مجید کی تلاوت کرے تو ہمیں با ادب سننا چاہیے۔',
      'وہ زمانے میں معزز تھے مسلماں ہو کر / اور ہم خوار ہوئے تارکِ قرآں ہو کر'
    ]
  },

  // LESSON 54: MAKKAH MUKARRAMAH
  {
    lessonNumber: 54,
    titleUrdu: 'سبق نمبر ۵۴: مکہ مکرمہ',
    titleEnglish: 'Lesson 54: Essay - The Sacred City of Makkah Mukarramah',
    pageNumber: 72,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'خانہ کعبہ، حجر اسود اور زم زم کی تاریخی و روحانی اہمیت۔',
    instructionEnglish: 'Read about the Kaaba, Hajj pilgrimage, Safa-Marwa, and Zamzam well.',
    contentType: 'story',
    storyParagraphs: [
      'مکہ عرب کا ایک مقدس شہر ہے۔ جہاں اللہ کا گھر خانہ کعبہ ہے۔ کعبہ شریف کو سب سے پہلے حضرت آدم علیہ السلام نے تعمیر فرمایا۔ اسی شہر میں ہمارے پیارے نبی حضرت محمد صلی اللہ علیہ وسلم کی ولادت ہوئی۔',
      'ہر سال دنیا کے کونے کونے سے مسلمان حج ادا کرنے کے لیے مکہ شریف جاتے ہیں۔ خانہ کعبہ کا طواف کرتے ہیں۔ حجر اسود کو چومتے ہیں۔ صفا اور مروہ پہاڑیوں کے درمیان سعی کرتے ہیں۔ یہاں آبِ زم زم کا کنواں ہے۔',
      'دنیا کے بت کدوں میں پہلا وہ گھر خدا کا / ہم اس کے پاسباں ہیں وہ پاسباں ہمارا'
    ]
  },

  // LESSON 55: MADINAH MUNAWARAH
  {
    lessonNumber: 55,
    titleUrdu: 'سبق نمبر ۵۵: مدینہ منورہ',
    titleEnglish: 'Lesson 55: Essay - The Radiant City of Madinah Munawwarah',
    pageNumber: 73,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'مسجد نبوی، روضہ رسول ﷺ اور ہجرتِ مدینہ کا بیان۔',
    instructionEnglish: 'Read about the city of the Prophet, Masjid an-Nabawi, and Hijrah.',
    contentType: 'story',
    storyParagraphs: [
      'مدینہ منورہ بھی عرب کا ایک مبارک شہر ہے جو تمام شہروں میں سب سے افضل شہر ہے۔ یہاں ہمارے پیارے نبی حضرت محمد صلی اللہ علیہ وسلم کا روضہ مبارک ہے جو مسجد نبوی میں ہے۔',
      'ہمارے پیارے نبی نے مکہ سے مدینہ ہجرت فرمائی۔ مدینے میں بڑی شان و شوکت سے آپ کا استقبال ہوا۔ بچوں نے دف بجا بجا کر اور نعت پڑھ کر آپ کو خوش آمدید کہا۔ آپ کی تشریف لانے سے پہلے اس شہر کا نام یثرب تھا جو بعد میں مدینۃ النبی کہلایا۔',
      'الٰہی دکھا دے وہ مدینہ کیسی بستی ہے / جہاں ہر رات دن مولیٰ تیری رحمت برستی ہے'
    ]
  },

  // LESSON 56: NAMAZ
  {
    lessonNumber: 56,
    titleUrdu: 'سبق نمبر ۵۶: نماز (دین کا ستون)',
    titleEnglish: 'Lesson 56: Essay - Salaah / Namaz (The Pillar of Religion)',
    pageNumber: 74,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'نماز کے اوقات، فرائض اور اس کے روحانی و جسمانی فوائد۔',
    instructionEnglish: 'Study the five daily prayers, requirements, and spiritual benefits.',
    contentType: 'story',
    storyParagraphs: [
      'ہم مسلمان ہیں۔ ہمارا مذہب اسلام ہے۔ اسلام دنیا کا سب سے اچھا اور سچا مذہب ہے۔ اسلام میں اللہ تعالیٰ کی بندگی میں سب سے افضل و اعلیٰ عبادت "نماز" ہے۔',
      'نماز ہر مسلمان عاقل و بالغ مرد و عورت پر فرض ہے۔ دن رات میں پانچ وقت کی نماز فرض ہے: فجر، ظہر، عصر، مغرب اور عشاء۔ نماز کے لیے وضو ضروری ہے۔',
      'نماز جنت کی کنجی ہے۔ نماز دین کا ستون ہے۔ مومنوں کی معراج ہے۔ نماز انسان کو برائی سے روکتی ہے اور انسان کو پاک و صاف بناتی ہے۔',
      'خدا کو بھول گئے روز فکرِ روزی میں / خیالِ رزق ہے رزاق کا خیال نہیں'
    ]
  },

  // LESSON 57: WALIDAIN
  {
    lessonNumber: 57,
    titleUrdu: 'سبق نمبر ۵۷: والدین کی عظمت و خدمت',
    titleEnglish: 'Lesson 57: Essay - Respect and Devotion to Parents (Walidain)',
    pageNumber: 75,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'والدین کا ادب و احترام اور ان کی خدمت کی تاکید۔',
    instructionEnglish: 'Understand the noble status and duties owed to mother and father.',
    contentType: 'story',
    storyParagraphs: [
      'والدین اللہ تعالیٰ کی بہت بڑی نعمت ہیں۔ اُن کا مرتبہ بہت بلند ہے۔ اللہ کے رسول صلی اللہ علیہ وسلم نے فرمایا: "ماں کے قدموں کے نیچے جنت ہے اور باپ جنت کا دروازہ ہے"۔',
      'اللہ تعالیٰ کی خوشی والدین کی خوشی میں ہے اور اللہ تعالیٰ کی ناراضگی والدین کی ناراضگی میں ہے۔ والدین کا نافرمان جنت میں داخل نہ ہوگا۔',
      'اپنے ماں باپ کے ساتھ اچھا سلوک کرو۔ اُنہیں اف تک نہ کہو۔ اُن کے سامنے اونچی آواز سے بات مت کرو۔ اُن کے لیے دعا کرو: رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا۔',
      'اے ضیا! ماں باپ کے سائے کی ناقدری نہ کر / دھوپ کاٹے گی بہت جب یہ شجر کٹ جائے گا'
    ]
  },

  // LESSON 58: USTAD
  {
    lessonNumber: 58,
    titleUrdu: 'سبق نمبر ۵۸: اُستاد کی عظمت و مقام',
    titleEnglish: 'Lesson 58: Essay - The Noble Role of Teachers (Ustad)',
    pageNumber: 76,
    sectionId: 'section_7',
    sectionNameUrdu: 'مضامین و اسباق',
    instructionUrdu: 'معلمِ انسانیت اور استاد کی رہنمائی کی قدر و منزلت۔',
    instructionEnglish: 'Appreciate teachers who dispel ignorance and kindle the light of knowledge.',
    contentType: 'story',
    storyParagraphs: [
      'جن سے ہم علم حاصل کرتے ہیں وہ ہمارے اُستاد کہلاتے ہیں۔ والدین ہماری جسمانی پرورش کرتے ہیں اور استاد ہماری روحانی تربیت کرتے ہیں۔ استاد کا مرتبہ بہت بڑا ہے۔',
      'استاد ہمیں علم دیتے ہیں، پڑھنا لکھنا سکھاتے ہیں، اچھی باتیں بتاتے ہیں، زندگی گزارنے کا سلیقہ سکھاتے ہیں۔ استاد وہ مینارِ نور ہے جو اندھیرے میں ہمیں راہ دکھلاتا ہے۔',
      'دستِ نازک میں یہ لوح و قلم دیتا ہے / نونہالوں کو یہ قندیلِ حرم دیتا ہے',
      'روشنی بانٹتا رہتا ہے وہ سورج کی طرح / ڈوبتا ہے تو ستاروں کو جنم دیتا ہے'
    ]
  },

  // LESSON 59: URDU POEM
  {
    lessonNumber: 59,
    titleUrdu: 'سبق نمبر ۵۹: نظم "اُردو زبان"',
    titleEnglish: 'Lesson 59: Celebrated Ode to Urdu Language',
    pageNumber: 77,
    sectionId: 'section_7',
    sectionNameUrdu: 'نظم و شاعری',
    instructionUrdu: 'اردو زبان کی مٹھاس اور شعراء کے کلام کا تعارف۔',
    instructionEnglish: 'Recite the beautiful tribute to Urdu by classic masters.',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: شیریں زباں ہے اردو',
        lines: [
          'شیریں زباں ہے اردو / اک گلستاں ہے اردو',
          'خسرو نے بیج بویا / غالب نے خوں سے سینچا',
          'راشد ، نذیر و انشا / فرحت ، رشید و آغا',
          'اقبال ، میر و اکبر / فانی ، مجاز و اصغر',
          'آزاد اور حالی / خواجہ حسن نظامی',
          'امجد ، سعید ، افسر / سیماب ، نوح و جوہر',
          'محسن ہیں سب زباں کے / اردو کے گلستاں کے',
          'اے پیارے پیارے بچو! / آنکھوں کے تارے بچو!',
          'عزت کرو زباں کی / خدمت کرو زباں کی',
          'خود بھی پڑھا کرو تم / اوروں سے بھی کہو تم',
          'سیکھیں زبانِ اردو / بولیں زبانِ اردو'
        ]
      },
      {
        title: 'مقطع داغ دہلوی',
        lines: [
          'اردو ہے جس کا نام ہمیں جانتے ہیں داغؔ',
          'سارے جہاں میں دھوم ہماری زباں کی ہے'
        ]
      }
    ]
  },

  // LESSON 60: AKHWAL-E-ZAREEN & FINAL POEM
  {
    lessonNumber: 60,
    titleUrdu: 'سبق نمبر ۶۰: اقوالِ زریں و نظم "بنا ذرّے ذرّے سے مل کر پہاڑ" (تکمیل و سند)',
    titleEnglish: 'Lesson 60: Golden Proverbs, Graduation Poem & Certificate of Completion',
    pageNumber: 79,
    sectionId: 'section_7',
    sectionNameUrdu: 'تکمیل و سند',
    instructionUrdu: 'اقوالِ زریں، حکمت کی باتیں اور کتاب کی تکمیل کا منظوم پیغام۔',
    instructionEnglish: 'Master timeless pearls of wisdom and celebrate book graduation.',
    contentType: 'poem',
    poemStanzas: [
      {
        title: 'نظم: بنا ذرّے ذرّے سے مل کر پہاڑ',
        lines: [
          'بنایا ہے چڑیوں نے جو گھونسلہ / تو ایک ایک تنکا اکٹھا کیا',
          'گیا ایک ہی بار سورج نہ ڈوب / مگر رفتہ رفتہ ہوا ہے غروب',
          'برستا جو مینہ موسلا دھار ہے / سو یہ ننھی بوندوں کی بوچھاڑ ہے',
          'درختوں کے جھنڈ اور جنگل گھنے / یوں ہی پتے پتے سے مل کر بنے',
          'ہوئے ریشے ریشے سے بن اور جھاڑ / بنا ذرّے ذرّے سے مل کر پہاڑ',
          'لگا دانے دانے سے غلے کا ڈھیر / پڑا لمحے لمحے سے برسوں کا پھیر',
          'اگر تھوڑا تھوڑا کرو صبح و شام / بڑے سے بڑا کام ہووے تمام'
        ]
      },
      {
        title: 'منتخب اقوالِ زریں (Golden Proverbs)',
        lines: [
          '• نماز مومن کی معراج ہے۔',
          '• پاکیزگی نصف ایمان ہے۔',
          '• تندرستی ہزار نعمت ہے۔',
          '• کم بولنا حکمت اور کم کھانا صحت ہے۔',
          '• علم انسان کی تیسری آنکھ ہے۔',
          '• علم روشنی ہے اور جہالت اندھیرا ہے۔',
          '• سچائی میں نجات ہے اور جھوٹ میں تباہی ہے۔',
          '• تحریر ایک خاموش آواز ہے اور قلم ہاتھ کی زبان ہے۔'
        ]
      }
    ]
  }
];
