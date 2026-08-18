import { LanguageId, LetterPhonics, ReadingWord, ReadingSentence } from '../types';

export interface PronunciationLanguageConfig {
  id: LanguageId;
  name: string;
  nativeName: string;
  flag: string;
  script: string;
  badgeLabel: string;
  pronLabel: string;
  meaningLabel: string;
  breakdownLabel: string;
}

export const PRONUNCIATION_LANGUAGES: Record<LanguageId, PronunciationLanguageConfig> = {
  marathi: {
    id: 'marathi',
    name: 'Marathi (मराठी)',
    nativeName: 'मराठीत उच्चार व अर्थ',
    flag: 'म',
    script: 'Devanagari',
    badgeLabel: 'मराठी उच्चार',
    pronLabel: 'उच्चार (उच्चारण):',
    meaningLabel: 'अर्थ:',
    breakdownLabel: 'मुळाक्षरे फोड (अक्षर रचना):'
  },
  urdu: {
    id: 'urdu',
    name: 'Urdu (اردو)',
    nativeName: 'اردو میں تلفظ و معنی',
    flag: 'ا',
    script: 'Nastaliq',
    badgeLabel: 'اردو تلفظ',
    pronLabel: 'تلفظ (پڑھنے کا طریقہ):',
    meaningLabel: 'معنی:',
    breakdownLabel: 'ہجے / حروف شناسی:'
  },
  hindi: {
    id: 'hindi',
    name: 'Hindi (हिंदी)',
    nativeName: 'हिंदी में उच्चारण व अर्थ',
    flag: 'अ',
    script: 'Devanagari',
    badgeLabel: 'हिंदी उच्चारण',
    pronLabel: 'उच्चारण (ध्वनि):',
    meaningLabel: 'अर्थ:',
    breakdownLabel: 'वर्ण विच्छेद (वर्ण रचना):'
  },
  english: {
    id: 'english',
    name: 'English (Roman)',
    nativeName: 'English Pronunciation & Meaning',
    flag: 'Aa',
    script: 'Latin / Roman',
    badgeLabel: 'English Phonics',
    pronLabel: 'Pronunciation:',
    meaningLabel: 'Meaning:',
    breakdownLabel: 'Phonics Spelling / Breakdown:'
  }
};

// ==============================================================
// LETTER PRONUNCIATION DICTIONARY
// ==============================================================
interface LetterPronEntry {
  name: Record<LanguageId, string>;
  sound: Record<LanguageId, string>;
  exampleWordPron: Record<LanguageId, string>;
  exampleMeaning: Record<LanguageId, string>;
}

export const LETTER_PRONUNCIATIONS: Record<string, LetterPronEntry> = {
  // URDU LETTERS
  'ا': {
    name: { urdu: 'الف', marathi: 'अलिफ', hindi: 'अलिफ़', english: 'Alif' },
    sound: { urdu: 'اَ / آ', marathi: 'अ / आ (a)', hindi: 'अ / आ', english: 'aa / a' },
    exampleWordPron: { urdu: 'انار (انار)', marathi: 'अनार', hindi: 'अनार', english: 'Anaar' },
    exampleMeaning: { urdu: 'ایک پھل', marathi: 'डाळिंब (Pomegranate)', hindi: 'अनार (Pomegranate)', english: 'Pomegranate' }
  },
  'ب': {
    name: { urdu: 'بے', marathi: 'बे', hindi: 'बे', english: 'Bay' },
    sound: { urdu: 'ب (b)', marathi: 'ब (b)', hindi: 'ब (b)', english: 'b' },
    exampleWordPron: { urdu: 'بلی', marathi: 'बिल्ली', hindi: 'बिल्ली', english: 'Billi' },
    exampleMeaning: { urdu: 'بلی کا بچہ', marathi: 'मांजर (Cat)', hindi: 'बिल्ली (Cat)', english: 'Cat' }
  },
  'پ': {
    name: { urdu: 'پے', marathi: 'पे', hindi: 'पे', english: 'Pay' },
    sound: { urdu: 'پ (p)', marathi: 'प (p)', hindi: 'प (p)', english: 'p' },
    exampleWordPron: { urdu: 'پانی', marathi: 'पानी', hindi: 'पानी', english: 'Paani' },
    exampleMeaning: { urdu: 'پینے کا پانی', marathi: 'पाणी / जल (Water)', hindi: 'पानी (Water)', english: 'Water' }
  },
  'ت': {
    name: { urdu: 'تے', marathi: 'ते', hindi: 'ते', english: 'Tay' },
    sound: { urdu: 'ت (t)', marathi: 'त (t)', hindi: 'त (t)', english: 't' },
    exampleWordPron: { urdu: 'تتلی', marathi: 'तितली', hindi: 'तितली', english: 'Titli' },
    exampleMeaning: { urdu: 'رنگ برنگی تتلی', marathi: 'फुलपाखरू (Butterfly)', hindi: 'तितली (Butterfly)', english: 'Butterfly' }
  },
  'ٹ': {
    name: { urdu: 'ٹے', marathi: 'टे', hindi: 'टे', english: 'Ttay' },
    sound: { urdu: 'ٹ (T)', marathi: 'ट (T)', hindi: 'ट (T)', english: 'T' },
    exampleWordPron: { urdu: 'ٹوپی', marathi: 'टोपी', hindi: 'टोपी', english: 'Topi' },
    exampleMeaning: { urdu: 'سر کی ٹوپی', marathi: 'टोपी (Cap)', hindi: 'टोपी (Cap)', english: 'Cap / Hat' }
  },
  'ث': {
    name: { urdu: 'ثے', marathi: 'से', hindi: 'से', english: 'Say' },
    sound: { urdu: 'ث (s)', marathi: 'स (s)', hindi: 'स (s)', english: 's' },
    exampleWordPron: { urdu: 'ثمر', marathi: 'समर', hindi: 'समर', english: 'Samar' },
    exampleMeaning: { urdu: 'پھل / میوہ', marathi: 'फळ (Fruit)', hindi: 'फल (Fruit)', english: 'Fruit' }
  },
  'ج': {
    name: { urdu: 'جیم', marathi: 'जीम', hindi: 'जीम', english: 'Jeem' },
    sound: { urdu: 'ج (j)', marathi: 'ज (j)', hindi: 'ज (j)', english: 'j' },
    exampleWordPron: { urdu: 'جوتا', marathi: 'जूता', hindi: 'जूता', english: 'Joota' },
    exampleMeaning: { urdu: 'پاؤں کا جوتا', marathi: 'बूट / जोडा (Shoe)', hindi: 'जूता (Shoe)', english: 'Shoe' }
  },
  'چ': {
    name: { urdu: 'چے', marathi: 'चे', hindi: 'चे', english: 'Cheem' },
    sound: { urdu: 'چ (ch)', marathi: 'च (ch)', hindi: 'च (ch)', english: 'ch' },
    exampleWordPron: { urdu: 'چاند', marathi: 'चांद', hindi: 'चाँद', english: 'Chaand' },
    exampleMeaning: { urdu: 'آسمان کا چاند', marathi: 'चंद्र / चांदोबा (Moon)', hindi: 'चाँद (Moon)', english: 'Moon' }
  },
  'ح': {
    name: { urdu: 'حے (بڑی ح)', marathi: 'हे / हा', hindi: 'हे (ह)', english: 'Hay' },
    sound: { urdu: 'ح (h)', marathi: 'ह (h)', hindi: 'ह (h)', english: 'h' },
    exampleWordPron: { urdu: 'حوض', marathi: 'हौज', hindi: 'हौज़', english: 'Hauz' },
    exampleMeaning: { urdu: 'پانی کا حوض', marathi: 'तलाव / हौद (Pond/Tank)', hindi: 'हौज़ (Water reservoir)', english: 'Water Pond/Tank' }
  },
  'خ': {
    name: { urdu: 'خے', marathi: 'खे / ख़े', hindi: 'ख़े', english: 'Khay' },
    sound: { urdu: 'خ (kh)', marathi: 'ख / ख़ (kh)', hindi: 'ख़ (kh)', english: 'kh' },
    exampleWordPron: { urdu: 'خرگوش', marathi: 'खरगोश', hindi: 'ख़रगोश', english: 'Khargosh' },
    exampleMeaning: { urdu: 'سفید خرگوش', marathi: 'ससा (Rabbit)', hindi: 'खरगोश (Rabbit)', english: 'Rabbit' }
  },
  'د': {
    name: { urdu: 'دال', marathi: 'दाल', hindi: 'दाल', english: 'Daal' },
    sound: { urdu: 'د (d)', marathi: 'द (d)', hindi: 'द (d)', english: 'd' },
    exampleWordPron: { urdu: 'درخت', marathi: 'दरख्त', hindi: 'दरख़्त', english: 'Darakht' },
    exampleMeaning: { urdu: 'درخت / پیڑ', marathi: 'झाड / वृक्ष (Tree)', hindi: 'पेड़ / वृक्ष (Tree)', english: 'Tree' }
  },
  'ڈ': {
    name: { urdu: 'ڈال', marathi: 'डाल', hindi: 'डाल', english: 'Ddaal' },
    sound: { urdu: 'ڈ (D)', marathi: 'ड (D)', hindi: 'ड (D)', english: 'D' },
    exampleWordPron: { urdu: 'ڈول', marathi: 'डोल', hindi: 'डोल', english: 'Dool' },
    exampleMeaning: { urdu: 'پانی نکالنے کا ڈول', marathi: 'बादली / बादलीचे भांडे (Bucket)', hindi: 'डोल (Bucket)', english: 'Bucket' }
  },
  'ذ': {
    name: { urdu: 'ذال', marathi: 'झाल / ज़ाल', hindi: 'ज़ाल', english: 'Zal' },
    sound: { urdu: 'ذ (z)', marathi: 'झ / ज़ (z)', hindi: 'ज़ (z)', english: 'z' },
    exampleWordPron: { urdu: 'ذخیرہ', marathi: 'झखीरा', hindi: 'ज़ख़ीरा', english: 'Zakheera' },
    exampleMeaning: { urdu: 'خزانہ / سامان کا ذخیرہ', marathi: 'साठा / खजिना (Treasure/Stock)', hindi: 'खज़ाना (Treasure)', english: 'Treasure / Storage' }
  },
  'ر': {
    name: { urdu: 'رے', marathi: 'रे', hindi: 'रे', english: 'Ray' },
    sound: { urdu: 'ر (r)', marathi: 'र (r)', hindi: 'र (r)', english: 'r' },
    exampleWordPron: { urdu: 'رات', marathi: 'रात', hindi: 'रात', english: 'Raat' },
    exampleMeaning: { urdu: 'اندھیری رات', marathi: 'रात्र (Night)', hindi: 'रात (Night)', english: 'Night' }
  },
  'ڑ': {
    name: { urdu: 'ڑے', marathi: 'डे / ड़े', hindi: 'ड़े', english: 'Rray' },
    sound: { urdu: 'ڑ (rr)', marathi: 'ड़ / ळ (rr)', hindi: 'ड़ (rr)', english: 'rr' },
    exampleWordPron: { urdu: 'پہاڑ', marathi: 'पहाड', hindi: 'पहाड़', english: 'Pahaar' },
    exampleMeaning: { urdu: 'اونچا پہاڑ', marathi: 'डोंगर / पर्वत (Mountain)', hindi: 'पहाड़ (Mountain)', english: 'Mountain' }
  },
  'ز': {
    name: { urdu: 'زے', marathi: 'झे / ज़े', hindi: 'ज़े', english: 'Zay' },
    sound: { urdu: 'ز (z)', marathi: 'झ / ज़ (z)', hindi: 'ज़ (z)', english: 'z' },
    exampleWordPron: { urdu: 'زمین', marathi: 'जमीन / झमीन', hindi: 'ज़मीन', english: 'Zameen' },
    exampleMeaning: { urdu: 'ہماری زمین', marathi: 'जमीन / पृथ्वी (Earth)', hindi: 'ज़मीन / धरती (Earth)', english: 'Earth / Soil' }
  },
  'س': {
    name: { urdu: 'سین', marathi: 'सीन', hindi: 'सीन', english: 'Seen' },
    sound: { urdu: 'س (s)', marathi: 'स (s)', hindi: 'स (s)', english: 's' },
    exampleWordPron: { urdu: 'سورج', marathi: 'सूरज', hindi: 'सूरज', english: 'Sooraj' },
    exampleMeaning: { urdu: 'چمکتاسورج', marathi: 'सूर्य / भास्कर (Sun)', hindi: 'सूर्य (Sun)', english: 'Sun' }
  },
  'ش': {
    name: { urdu: 'شین', marathi: 'शीन', hindi: 'शीन', english: 'Sheen' },
    sound: { urdu: 'ش (sh)', marathi: 'श (sh)', hindi: 'श (sh)', english: 'sh' },
    exampleWordPron: { urdu: 'شیر', marathi: 'शेर', hindi: 'शेर', english: 'Sher' },
    exampleMeaning: { urdu: 'جنگل کا شیر', marathi: 'सिंह / वाघ (Lion)', hindi: 'शेर (Lion)', english: 'Lion' }
  },
  'ص': {
    name: { urdu: 'صاد', marathi: 'स्वाद / साद', hindi: 'स्वाद / साद', english: 'Suad' },
    sound: { urdu: 'ص (s)', marathi: 'स (s)', hindi: 'स (s)', english: 's' },
    exampleWordPron: { urdu: 'صابن', marathi: 'साबुन', hindi: 'साबुन', english: 'Saaban' },
    exampleMeaning: { urdu: 'نہانے کا صابن', marathi: 'साबण (Soap)', hindi: 'साबुन (Soap)', english: 'Soap' }
  },
  'ض': {
    name: { urdu: 'ضاد', marathi: 'ज्वाद / जाद', hindi: 'ज़ुआद / ज़ाद', english: 'Zuad' },
    sound: { urdu: 'ض (z)', marathi: 'झ / ज़ (z)', hindi: 'ज़ (z)', english: 'z' },
    exampleWordPron: { urdu: 'ضعیف', marathi: 'झईफ', hindi: 'ज़ईफ़', english: 'Zaeef' },
    exampleMeaning: { urdu: 'بوڑھا شخص', marathi: 'म्हातारा / वृद्ध (Elderly)', hindi: 'बूढ़ा / वृद्ध (Elderly)', english: 'Elderly / Old' }
  },
  'ط': {
    name: { urdu: 'طوئے', marathi: 'तोय / तोए', hindi: 'तोए', english: 'Toey' },
    sound: { urdu: 'ط (t)', marathi: 'त / ट (t)', hindi: 'त (t)', english: 't' },
    exampleWordPron: { urdu: 'طوطا', marathi: 'तोता', hindi: 'तोता', english: 'Tota' },
    exampleMeaning: { urdu: 'ہرا طوطا', marathi: 'पोपट (Parrot)', hindi: 'तोता (Parrot)', english: 'Parrot' }
  },
  'ظ': {
    name: { urdu: 'ظوئے', marathi: 'झोय / जोए', hindi: 'ज़ोए', english: 'Zoey' },
    sound: { urdu: 'ظ (z)', marathi: 'झ / ज़ (z)', hindi: 'ज़ (z)', english: 'z' },
    exampleWordPron: { urdu: 'ظروف', marathi: 'झुरूफ', hindi: 'ज़ुरूफ़', english: 'Zuroof' },
    exampleMeaning: { urdu: 'برتن', marathi: 'भांडी (Utensils)', hindi: 'बर्तन (Utensils)', english: 'Utensils' }
  },
  'ع': {
    name: { urdu: 'عین', marathi: 'आईन', hindi: 'ऐन', english: 'Ain' },
    sound: { urdu: 'ع (a)', marathi: 'अ / आ (a)', hindi: 'अ (a)', english: 'a' },
    exampleWordPron: { urdu: 'عینک', marathi: 'आईनक', hindi: 'ऐनक', english: 'Ainak' },
    exampleMeaning: { urdu: 'نظر کا چشمہ', marathi: 'चष्मा (Glasses)', hindi: 'चश्मा (Glasses)', english: 'Glasses' }
  },
  'غ': {
    name: { urdu: 'غین', marathi: 'गईन / ग़ैन', hindi: 'ग़ैन', english: 'Ghain' },
    sound: { urdu: 'غ (gh)', marathi: 'घ / ग़ (gh)', hindi: 'ग़ (gh)', english: 'gh' },
    exampleWordPron: { urdu: 'غبارہ', marathi: 'गुब्बारा', hindi: 'गुब्बारा', english: 'Ghubara' },
    exampleMeaning: { urdu: 'ہوا کا غبارہ', marathi: 'फुगा (Balloon)', hindi: 'गुब्बारा (Balloon)', english: 'Balloon' }
  },
  'ف': {
    name: { urdu: 'فے', marathi: 'फे / फ़े', hindi: 'फ़े', english: 'Fay' },
    sound: { urdu: 'ف (f)', marathi: 'फ / फ़ (f)', hindi: 'फ़ (f)', english: 'f' },
    exampleWordPron: { urdu: 'فوارہ', marathi: 'फवारा', hindi: 'फव्वारा', english: 'Fawara' },
    exampleMeaning: { urdu: 'پانی کا فوارہ', marathi: 'कारंजे (Fountain)', hindi: 'फव्वारा (Fountain)', english: 'Fountain' }
  },
  'ق': {
    name: { urdu: 'قاف (بڑی ق)', marathi: 'काफ / क़ाफ़', hindi: 'क़ाफ़', english: 'Qaaf' },
    sound: { urdu: 'ق (q)', marathi: 'क / क़ (q)', hindi: 'क़ (q)', english: 'q' },
    exampleWordPron: { urdu: 'قلم', marathi: 'कलम', hindi: 'क़लम', english: 'Qalam' },
    exampleMeaning: { urdu: 'لکھنے کا قلم', marathi: 'लेखणी / पेन (Pen)', hindi: 'क़लम (Pen)', english: 'Pen' }
  },
  'ک': {
    name: { urdu: 'کاف', marathi: 'काफ', hindi: 'काफ', english: 'Kaaf' },
    sound: { urdu: 'ک (k)', marathi: 'क (k)', hindi: 'क (k)', english: 'k' },
    exampleWordPron: { urdu: 'کتاب', marathi: 'किताब', hindi: 'किताब', english: 'Kitaab' },
    exampleMeaning: { urdu: 'پڑھنے کی کتاب', marathi: 'पुस्तक / ग्रंथ (Book)', hindi: 'पुस्तक (Book)', english: 'Book' }
  },
  'گ': {
    name: { urdu: 'گاف', marathi: 'गाफ', hindi: 'गाफ', english: 'Gaaf' },
    sound: { urdu: 'گ (g)', marathi: 'ग (g)', hindi: 'ग (g)', english: 'g' },
    exampleWordPron: { urdu: 'گلاب', marathi: 'गुलाब', hindi: 'गुलाब', english: 'Gulaab' },
    exampleMeaning: { urdu: 'لال گلاب کا پھول', marathi: 'गुलाबाचे फूल (Rose)', hindi: 'गुलाब का फूल (Rose)', english: 'Rose' }
  },
  'ل': {
    name: { urdu: 'لام', marathi: 'लाम', hindi: 'लाम', english: 'Laam' },
    sound: { urdu: 'ل (l)', marathi: 'ल (l)', hindi: 'ल (l)', english: 'l' },
    exampleWordPron: { urdu: 'لڑکا', marathi: 'लडका', hindi: 'लड़का', english: 'Larka' },
    exampleMeaning: { urdu: 'ایک لڑکا', marathi: 'मुलगा (Boy)', hindi: 'लड़का (Boy)', english: 'Boy' }
  },
  'م': {
    name: { urdu: 'میم', marathi: 'मीम', hindi: 'मीम', english: 'Meem' },
    sound: { urdu: 'م (m)', marathi: 'म (m)', hindi: 'म (m)', english: 'm' },
    exampleWordPron: { urdu: 'مچھلی', marathi: 'मछली', hindi: 'मछली', english: 'Machhli' },
    exampleMeaning: { urdu: 'پانی کی مچھلی', marathi: 'मासा (Fish)', hindi: 'मछली (Fish)', english: 'Fish' }
  },
  'ن': {
    name: { urdu: 'نون', marathi: 'नून', hindi: 'नून', english: 'Noon' },
    sound: { urdu: 'ن (n)', marathi: 'न (n)', hindi: 'न (n)', english: 'n' },
    exampleWordPron: { urdu: 'نہر', marathi: 'नहर', hindi: 'नहर', english: 'Nahar' },
    exampleMeaning: { urdu: 'پانی کی نہر', marathi: 'कालवा / नदी (Canal)', hindi: 'नहर (Canal)', english: 'Canal' }
  },
  'و': {
    name: { urdu: 'واؤ', marathi: 'वाव', hindi: 'वाव', english: 'Wao' },
    sound: { urdu: 'و (w / o / oo)', marathi: 'व / ओ (w/o)', hindi: 'व / ओ (w/o)', english: 'w / o / oo' },
    exampleWordPron: { urdu: 'وردی', marathi: 'वर्दी', hindi: 'वर्दी', english: 'Wardi' },
    exampleMeaning: { urdu: 'سکول کی وردی', marathi: 'गणवेश / वर्दी (Uniform)', hindi: 'वर्दी (Uniform)', english: 'Uniform' }
  },
  'ہ': {
    name: { urdu: 'ہے (چھوٹی ہ)', marathi: 'हे', hindi: 'हे', english: 'Hey' },
    sound: { urdu: 'ہ (h)', marathi: 'ह (h)', hindi: 'ह (h)', english: 'h' },
    exampleWordPron: { urdu: 'ہاتھی', marathi: 'हाथी', hindi: 'हाथी', english: 'Haathi' },
    exampleMeaning: { urdu: 'بڑا ہاتھی', marathi: 'हत्ती (Elephant)', hindi: 'हाथी (Elephant)', english: 'Elephant' }
  },
  'ء': {
    name: { urdu: 'ہمزہ', marathi: 'हमजा', hindi: 'हमज़ा', english: 'Hamza' },
    sound: { urdu: 'ء (a / break)', marathi: 'अ (स्वर विभक्ती)', hindi: 'अ (स्वर ध्वनि)', english: 'glottal sound' },
    exampleWordPron: { urdu: 'چائے', marathi: 'चाय', hindi: 'चाय', english: 'Chaye' },
    exampleMeaning: { urdu: 'گرم چائے', marathi: 'गरम चहा (Tea)', hindi: 'चाय (Tea)', english: 'Tea' }
  },
  'ی': {
    name: { urdu: 'چھوٹی یے', marathi: 'छोटी ये', hindi: 'छोटी ये', english: 'Chhoti Yay' },
    sound: { urdu: 'ی (y / ee)', marathi: 'य / ई (ee)', hindi: 'य / ई (ee)', english: 'y / ee' },
    exampleWordPron: { urdu: 'یکہ', marathi: 'यक्का', hindi: 'यक्का', english: 'Yakka' },
    exampleMeaning: { urdu: 'گھوڑا گاڑی', marathi: 'घोडागाडी (Horse Cart)', hindi: 'घोड़ा गाड़ी (Cart)', english: 'Horse Cart' }
  },
  'ے': {
    name: { urdu: 'بڑی یے', marathi: 'बडी ये', hindi: 'बड़ी ये', english: 'Badi Yay' },
    sound: { urdu: 'ے (ey / ay)', marathi: 'ए (ey)', hindi: 'ए (ey)', english: 'ey / ay' },
    exampleWordPron: { urdu: 'کپڑے', marathi: 'कपडे', hindi: 'कपड़े', english: 'Kapray' },
    exampleMeaning: { urdu: 'پہننے کے کپڑے', marathi: 'कपडे / वस्त्रे (Clothes)', hindi: 'कपड़े (Clothes)', english: 'Clothes' }
  },

  // MARATHI & HINDI LETTERS
  'अ': {
    name: { urdu: 'ا (الف)', marathi: 'अ', hindi: 'अ', english: 'A' },
    sound: { urdu: 'اَ (a)', marathi: 'अ (a)', hindi: 'अ (a)', english: 'a' },
    exampleWordPron: { urdu: 'انار (انار)', marathi: 'अननस / डाळिंब', hindi: 'अनार', english: 'Anaar' },
    exampleMeaning: { urdu: 'انار کا پھل', marathi: 'अननस / डाळिंब (Pomegranate)', hindi: 'अनार (Pomegranate)', english: 'Pomegranate' }
  },
  'आ': {
    name: { urdu: 'آ (الف مد)', marathi: 'आ', hindi: 'आ', english: 'Aa' },
    sound: { urdu: 'آ (aa)', marathi: 'आ (aa)', hindi: 'आ (aa)', english: 'aa' },
    exampleWordPron: { urdu: 'آم (عام)', marathi: 'आंबा (आम)', hindi: 'आम', english: 'Aam' },
    exampleMeaning: { urdu: 'پھلوں کا راجہ آم', marathi: 'आंबा (Mango)', hindi: 'आम (Mango)', english: 'Mango' }
  },
  'क': {
    name: { urdu: 'ک (کاف)', marathi: 'क', hindi: 'क', english: 'Ka' },
    sound: { urdu: 'ک (k)', marathi: 'क (k)', hindi: 'क (k)', english: 'k' },
    exampleWordPron: { urdu: 'کمل (کمڑ)', marathi: 'कमळ (कमल)', hindi: 'कमल', english: 'Kamal' },
    exampleMeaning: { urdu: 'کنول کا پھول', marathi: 'कमळाचे फूल (Lotus)', hindi: 'कमल का फूल (Lotus)', english: 'Lotus Flower' }
  },
  'ख': {
    name: { urdu: 'کھ (کھے / خ)', marathi: 'ख', hindi: 'ख', english: 'Kha' },
    sound: { urdu: 'کھ (kh)', marathi: 'ख (kh)', hindi: 'ख (kh)', english: 'kh' },
    exampleWordPron: { urdu: 'خرگوش (کھرگوش)', marathi: 'खडू / ससा', hindi: 'खरगोश', english: 'Khargosh' },
    exampleMeaning: { urdu: 'سفید خرگوش', marathi: 'खडू / ससा (Rabbit)', hindi: 'खरगोश (Rabbit)', english: 'Rabbit' }
  },
  'ग': {
    name: { urdu: 'گ (گاف)', marathi: 'ग', hindi: 'ग', english: 'Ga' },
    sound: { urdu: 'گ (g)', marathi: 'ग (g)', hindi: 'ग (g)', english: 'g' },
    exampleWordPron: { urdu: 'گملہ (گملا)', marathi: 'गणपती / गवत', hindi: 'गमला', english: 'Gamla' },
    exampleMeaning: { urdu: 'پھولوں کا گملہ', marathi: 'गवत / झाडाचे कुंडी (Flowerpot)', hindi: 'गमला (Flowerpot)', english: 'Flowerpot' }
  },
  'घ': {
    name: { urdu: 'گھ (گھے)', marathi: 'घ', hindi: 'घ', english: 'Gha' },
    sound: { urdu: 'گھ (gh)', marathi: 'घ (gh)', hindi: 'घ (gh)', english: 'gh' },
    exampleWordPron: { urdu: 'گھر', marathi: 'घर', hindi: 'घर', english: 'Ghar' },
    exampleMeaning: { urdu: 'رہنے کا گھر / مکان', marathi: 'घर / निवास (Home)', hindi: 'घर (Home)', english: 'Home' }
  },
  'च': {
    name: { urdu: 'چ (چے)', marathi: 'च', hindi: 'च', english: 'Cha' },
    sound: { urdu: 'چ (ch)', marathi: 'च (ch)', hindi: 'च (ch)', english: 'ch' },
    exampleWordPron: { urdu: 'چمچ', marathi: 'चमचा', hindi: 'चम्मच', english: 'Chamach' },
    exampleMeaning: { urdu: 'کھانے کا چمچ', marathi: 'चमचा (Spoon)', hindi: 'चम्मच (Spoon)', english: 'Spoon' }
  },
  'ज': {
    name: { urdu: 'ج (جیم)', marathi: 'ज', hindi: 'ज', english: 'Ja' },
    sound: { urdu: 'ج (j)', marathi: 'ज (j)', hindi: 'ज (j)', english: 'j' },
    exampleWordPron: { urdu: 'جل (پانی)', marathi: 'जल (पाणी)', hindi: 'जल', english: 'Jal' },
    exampleMeaning: { urdu: 'پانی / آب', marathi: 'पाणी / जल (Water)', hindi: 'जल / पानी (Water)', english: 'Water' }
  },
  'त': {
    name: { urdu: 'ت (تے)', marathi: 'त', hindi: 'त', english: 'Ta' },
    sound: { urdu: 'ت (t)', marathi: 'त (t)', hindi: 'त (t)', english: 't' },
    exampleWordPron: { urdu: 'تبلا (طبلہ)', marathi: 'तबला', hindi: 'तबला', english: 'Tabla' },
    exampleMeaning: { urdu: 'بجانے کا طبلہ', marathi: 'तबला (Tabla)', hindi: 'तबला (Tabla)', english: 'Tabla' }
  },
  'प': {
    name: { urdu: 'پ (پے)', marathi: 'प', hindi: 'प', english: 'Pa' },
    sound: { urdu: 'پ (p)', marathi: 'प (p)', hindi: 'प (p)', english: 'p' },
    exampleWordPron: { urdu: 'پتنگ', marathi: 'पतंग', hindi: 'पतंग', english: 'Patang' },
    exampleMeaning: { urdu: 'اڑانے کی پتنگ', marathi: 'पतंग (Kite)', hindi: 'पतंग (Kite)', english: 'Kite' }
  },
  'ब': {
    name: { urdu: 'ب (بے)', marathi: 'ब', hindi: 'ब', english: 'Ba' },
    sound: { urdu: 'ب (b)', marathi: 'ब (b)', hindi: 'ब (b)', english: 'b' },
    exampleWordPron: { urdu: 'بطخ (بتخ)', marathi: 'बदक', hindi: 'बत्तख', english: 'Battakh' },
    exampleMeaning: { urdu: 'پانی کی بتخ', marathi: 'बदक (Duck)', hindi: 'बत्तख (Duck)', english: 'Duck' }
  },
  'म': {
    name: { urdu: 'م (میم)', marathi: 'म', hindi: 'म', english: 'Ma' },
    sound: { urdu: 'م (m)', marathi: 'म (m)', hindi: 'म (m)', english: 'm' },
    exampleWordPron: { urdu: 'مچھلی', marathi: 'मासा / मगर', hindi: 'मछली', english: 'Machhli' },
    exampleMeaning: { urdu: 'پانی کی مچھلی', marathi: 'मासा (Fish)', hindi: 'मछली (Fish)', english: 'Fish' }
  },
  'र': {
    name: { urdu: 'ر (رے)', marathi: 'र', hindi: 'र', english: 'Ra' },
    sound: { urdu: 'ر (r)', marathi: 'र (r)', hindi: 'र (r)', english: 'r' },
    exampleWordPron: { urdu: 'رتھ', marathi: 'रथ', hindi: 'रथ', english: 'Rath' },
    exampleMeaning: { urdu: 'گھوڑا گاڑی / رتھ', marathi: 'रथ (Chariot)', hindi: 'रथ (Chariot)', english: 'Chariot' }
  },
  'ळ': {
    name: { urdu: 'ڑ / ل (بڑی ळ)', marathi: 'ळ', hindi: 'ळ / ल', english: 'Lla' },
    sound: { urdu: 'ل / ڑ (ll)', marathi: 'ळ (ll)', hindi: 'ळ (ll)', english: 'll' },
    exampleWordPron: { urdu: 'بال (باڑ)', marathi: 'बाळ (बाळ)', hindi: 'बाल / बाळ', english: 'Baal' },
    exampleMeaning: { urdu: 'چھوٹا بچہ', marathi: 'लहान मूल / बाळ (Baby)', hindi: 'छोटा बच्चा (Baby)', english: 'Baby' }
  }
};

// ==============================================================
// WORDS MULTI-LANGUAGE PRONUNCIATION & MEANING
// ==============================================================
interface WordPronEntry {
  pronunciation: Record<LanguageId, string>;
  meaning: Record<LanguageId, string>;
  breakdown: Record<LanguageId, string[]>;
}

export const WORD_PRONUNCIATIONS: Record<string, WordPronEntry> = {
  // URDU WORDS
  'اب': {
    pronunciation: { urdu: 'اَب', marathi: 'अब', hindi: 'अब', english: 'Ab' },
    meaning: { urdu: 'اس وقت / فوراً', marathi: 'आता (Now)', hindi: 'अभी (Now)', english: 'Now' },
    breakdown: { urdu: ['الف', 'بے'], marathi: ['अलिफ', 'बे'], hindi: ['अलिफ़', 'बे'], english: ['Alif', 'Bay'] }
  },
  'رب': {
    pronunciation: { urdu: 'رَب', marathi: 'रब', hindi: 'रब', english: 'Rab' },
    meaning: { urdu: 'پیدا کرنے والا / مالک', marathi: 'ईश्वर / निर्माता (Lord)', hindi: 'ईश्वर / पालनहार (Creator)', english: 'Lord / Creator' },
    breakdown: { urdu: ['رے', 'بے'], marathi: ['रे', 'बे'], hindi: ['रे', 'बे'], english: ['Ray', 'Bay'] }
  },
  'دس': {
    pronunciation: { urdu: 'دَس', marathi: 'दस', hindi: 'दस', english: 'Das' },
    meaning: { urdu: 'گنتی کا دس (10)', marathi: 'दहा (१०)', hindi: 'दस (10)', english: 'Ten (10)' },
    breakdown: { urdu: ['دال', 'سین'], marathi: ['दाल', 'सीन'], hindi: ['दाल', 'सीन'], english: ['Daal', 'Seen'] }
  },
  'دن': {
    pronunciation: { urdu: 'دِن', marathi: 'दिन', hindi: 'दिन', english: 'Din' },
    meaning: { urdu: 'روز / دن کا وقت', marathi: 'दिवस (Day)', hindi: 'दिन / दिवस (Day)', english: 'Day' },
    breakdown: { urdu: ['دال', 'نون'], marathi: ['दाल', 'नून'], hindi: ['दाल', 'नून'], english: ['Daal', 'Noon'] }
  },
  'پر': {
    pronunciation: { urdu: 'پَر', marathi: 'पर', hindi: 'पर', english: 'Par' },
    meaning: { urdu: 'پرندہ کا پر / اوپر', marathi: 'पंख / वर (Feather/On)', hindi: 'पंख / ऊपर (Feather/On)', english: 'Feather / On' },
    breakdown: { urdu: ['پے', 'رے'], marathi: ['पे', 'रे'], hindi: ['पे', 'रे'], english: ['Pay', 'Ray'] }
  },
  'آگ': {
    pronunciation: { urdu: 'آگ', marathi: 'आग', hindi: 'आग', english: 'Aag' },
    meaning: { urdu: 'آگ کے شعلے', marathi: 'अग्नी / विस्तव (Fire)', hindi: 'आग / अग्नि (Fire)', english: 'Fire' },
    breakdown: { urdu: ['الف مد', 'گاف'], marathi: ['अलिफ मद', 'गाफ'], hindi: ['अलिफ़ मद', 'गाफ'], english: ['Alif-Madd', 'Gaaf'] }
  },
  'عام': {
    pronunciation: { urdu: 'عام', marathi: 'आम', hindi: 'आम', english: 'Aam' },
    meaning: { urdu: 'معمولی / سب کے لیے', marathi: 'साधारण / सर्वांसाठी (Common)', hindi: 'साधारण (Common)', english: 'Common / General' },
    breakdown: { urdu: ['عین', 'میم'], marathi: ['आईन', 'मीम'], hindi: ['ऐन', 'मीम'], english: ['Ain', 'Meem'] }
  },
  'آج': {
    pronunciation: { urdu: 'آج', marathi: 'आज', hindi: 'आज', english: 'Aaj' },
    meaning: { urdu: 'موجودہ دن', marathi: 'आजचा दिवस (Today)', hindi: 'आज का दिन (Today)', english: 'Today' },
    breakdown: { urdu: ['الف مد', 'جیم'], marathi: ['अलिफ मद', 'जीम'], hindi: ['अलिफ़ मद', 'जीम'], english: ['Alif-Madd', 'Jeem'] }
  },
  'دل': {
    pronunciation: { urdu: 'دِل', marathi: 'दिल', hindi: 'दिल', english: 'Dil' },
    meaning: { urdu: 'انسانی دل', marathi: 'हृदय / मन (Heart)', hindi: 'हृदय / मन (Heart)', english: 'Heart' },
    breakdown: { urdu: ['دال', 'لام'], marathi: ['दाल', 'लाम'], hindi: ['दाल', 'लाम'], english: ['Daal', 'Laam'] }
  },
  'سبق': {
    pronunciation: { urdu: 'سَبَق', marathi: 'सबक', hindi: 'सबक़', english: 'Sabaq' },
    meaning: { urdu: 'درس / پڑھائی کا سبق', marathi: 'धडा / पाठ (Lesson)', hindi: 'पाठ / सीख (Lesson)', english: 'Lesson' },
    breakdown: { urdu: ['سین', 'بے', 'قاف'], marathi: ['सीन', 'बे', 'काफ'], hindi: ['सीन', 'बे', 'क़ाफ़'], english: ['Seen', 'Bay', 'Qaaf'] }
  },
  'قلم': {
    pronunciation: { urdu: 'قَلَم', marathi: 'कलम', hindi: 'क़लम', english: 'Qalam' },
    meaning: { urdu: 'لکھنے کا قلم', marathi: 'लेखणी / पेन (Pen)', hindi: 'क़लम (Pen)', english: 'Pen' },
    breakdown: { urdu: ['قاف', 'لام', 'میم'], marathi: ['काफ', 'लाम', 'मीम'], hindi: ['क़ाफ़', 'लाम', 'मीम'], english: ['Qaaf', 'Laam', 'Meem'] }
  },
  'نہر': {
    pronunciation: { urdu: 'نَہَر', marathi: 'नहर', hindi: 'नहर', english: 'Nahar' },
    meaning: { urdu: 'پانی کی چھوٹی ندی', marathi: 'कालवा / छोटी नदी (Canal)', hindi: 'नहर / जलधारा (Canal)', english: 'Canal' },
    breakdown: { urdu: ['نون', 'ہے', 'رے'], marathi: ['नून', 'हे', 'रे'], hindi: ['नून', 'हे', 'रे'], english: ['Noon', 'Hey', 'Ray'] }
  },
  'وطن': {
    pronunciation: { urdu: 'وَطَن', marathi: 'वतन', hindi: 'वतन', english: 'Watan' },
    meaning: { urdu: 'ہماری پیاری جائے پیدائش', marathi: 'देश / मातृभूमी (Homeland)', hindi: 'देश / मातृभूमि (Homeland)', english: 'Homeland' },
    breakdown: { urdu: ['واؤ', 'طوئے', 'نون'], marathi: ['वाव', 'तोय', 'नून'], hindi: ['वाव', 'तोए', 'नून'], english: ['Wao', 'Toey', 'Noon'] }
  },
  'کتاب': {
    pronunciation: { urdu: 'کِتاب', marathi: 'किताब', hindi: 'किताब', english: 'Kitaab' },
    meaning: { urdu: 'پڑھنے کی کتاب', marathi: 'पुस्तक / ग्रंथ (Book)', hindi: 'पुस्तक (Book)', english: 'Book' },
    breakdown: { urdu: ['کاف', 'تے', 'الف', 'بے'], marathi: ['काफ', 'ते', 'अलिफ', 'बे'], hindi: ['काफ', 'ते', 'अलिफ़', 'बे'], english: ['Kaaf', 'Tay', 'Alif', 'Bay'] }
  },
  'بارش': {
    pronunciation: { urdu: 'بارِش', marathi: 'बारिश', hindi: 'बारिश', english: 'Baarish' },
    meaning: { urdu: 'آسمان سے پانی برسنا', marathi: 'पाऊस / जलवृष्टी (Rain)', hindi: 'वर्षा / बारिश (Rain)', english: 'Rain' },
    breakdown: { urdu: ['بے', 'الف', 'رے', 'شین'], marathi: ['बे', 'अलिफ', 'रे', 'शीन'], hindi: ['बे', 'अलिफ़', 'रे', 'शीन'], english: ['Bay', 'Alif', 'Ray', 'Sheen'] }
  },
  'گلاب': {
    pronunciation: { urdu: 'گُلاب', marathi: 'गुलाब', hindi: 'गुलाब', english: 'Gulaab' },
    meaning: { urdu: 'خوشبودار پھول', marathi: 'गुलाबाचे फूल (Rose)', hindi: 'गुलाब का फूल (Rose)', english: 'Rose' },
    breakdown: { urdu: ['گاف', 'لام', 'الف', 'بے'], marathi: ['गाफ', 'लाम', 'अलिफ', 'बे'], hindi: ['गाफ', 'लाम', 'अलिफ़', 'बे'], english: ['Gaaf', 'Laam', 'Alif', 'Bay'] }
  },
  'درخت': {
    pronunciation: { urdu: 'دَرَخْت', marathi: 'दरख्त', hindi: 'दरख़्त', english: 'Darakht' },
    meaning: { urdu: 'ہرا بھرا پیڑ', marathi: 'झाड / वृक्ष (Tree)', hindi: 'पेड़ / वृक्ष (Tree)', english: 'Tree' },
    breakdown: { urdu: ['دال', 'رے', 'خے', 'تے'], marathi: ['दाल', 'रे', 'खे', 'ते'], hindi: ['दाल', 'रे', 'ख़े', 'ते'], english: ['Daal', 'Ray', 'Khay', 'Tay'] }
  },
  'استاد': {
    pronunciation: { urdu: 'اُسْتاد', marathi: 'उस्ताद', hindi: 'उस्ताद', english: 'Ustaad' },
    meaning: { urdu: 'سبق سکھانے والا معلم', marathi: 'शिक्षक / गुरुजी (Teacher)', hindi: 'शिक्षक / अध्यापक (Teacher)', english: 'Teacher' },
    breakdown: { urdu: ['الف', 'سین', 'تے', 'الف', 'دال'], marathi: ['अलिफ', 'सीन', 'ते', 'अलिफ', 'दाल'], hindi: ['अलिफ़', 'सीन', 'ते', 'अलिफ़', 'दाल'], english: ['Alif', 'Seen', 'Tay', 'Alif', 'Daal'] }
  },
  'سکول': {
    pronunciation: { urdu: 'سَکُول', marathi: 'स्कूल / स्कुल', hindi: 'स्कूल', english: 'School' },
    meaning: { urdu: 'مدرسہ / تعلیم گاہ', marathi: 'शाळा (School)', hindi: 'विद्यालय / स्कूल (School)', english: 'School' },
    breakdown: { urdu: ['سین', 'کاف', 'واؤ', 'لام'], marathi: ['सीन', 'काफ', 'वाव', 'लाम'], hindi: ['सीन', 'काफ', 'वाव', 'लाम'], english: ['Seen', 'Kaaf', 'Wao', 'Laam'] }
  },
  'سورج': {
    pronunciation: { urdu: 'سُورَج', marathi: 'सूरज', hindi: 'सूरज', english: 'Sooraj' },
    meaning: { urdu: 'آسمان کا چمکتا سورج', marathi: 'सूर्य / रवी (Sun)', hindi: 'सूर्य / दिनकर (Sun)', english: 'Sun' },
    breakdown: { urdu: ['سین', 'واؤ', 'رے', 'جیم'], marathi: ['सीन', 'वाव', 'रे', 'जीम'], hindi: ['सीन', 'वाव', 'रे', 'जीम'], english: ['Seen', 'Wao', 'Ray', 'Jeem'] }
  },
  'زمین': {
    pronunciation: { urdu: 'زَمِین', marathi: 'जमीन / झमीन', hindi: 'ज़मीन', english: 'Zameen' },
    meaning: { urdu: 'ہماری دھرتی', marathi: 'जमीन / भूमी (Earth)', hindi: 'धरती / ज़मीन (Earth)', english: 'Earth / Ground' },
    breakdown: { urdu: ['زے', 'میم', 'یے', 'نون'], marathi: ['झे', 'मीम', 'ये', 'नून'], hindi: ['ज़े', 'मीम', 'ये', 'नून'], english: ['Zay', 'Meem', 'Yay', 'Noon'] }
  },

  // MARATHI WORDS
  'घर': {
    pronunciation: { urdu: 'گھر', marathi: 'घर', hindi: 'घर', english: 'Ghar' },
    meaning: { urdu: 'رہنے کا مکان / گھر', marathi: 'घर / निवासस्थान (Home)', hindi: 'घर / मकान (Home)', english: 'Home / House' },
    breakdown: { urdu: ['گھ', 'ر'], marathi: ['घ', 'र'], hindi: ['घ', 'र'], english: ['Gha', 'Ra'] }
  },
  'कप': {
    pronunciation: { urdu: 'کپ', marathi: 'कप', hindi: 'कप', english: 'Kap' },
    meaning: { urdu: 'چائے کا پیالہ', marathi: 'चहाचा कप (Cup)', hindi: 'चाय का कप (Cup)', english: 'Tea Cup' },
    breakdown: { urdu: ['ک', 'پ'], marathi: ['क', 'प'], hindi: ['क', 'प'], english: ['Ka', 'Pa'] }
  },
  'बस': {
    pronunciation: { urdu: 'بس', marathi: 'बस', hindi: 'बस', english: 'Bas' },
    meaning: { urdu: 'مسافر بس گاڑی / کافی ہے', marathi: 'प्रवासी बस / पुरे (Bus)', hindi: 'बस गाड़ी / काफ़ी (Bus)', english: 'Bus vehicle' },
    breakdown: { urdu: ['ب', 'س'], marathi: ['ब', 'स'], hindi: ['ब', 'स'], english: ['Ba', 'Sa'] }
  },
  'जल': {
    pronunciation: { urdu: 'جل', marathi: 'जल', hindi: 'जल', english: 'Jal' },
    meaning: { urdu: 'پانی / آب', marathi: 'पाणी / नीर (Water)', hindi: 'जल / पानी (Water)', english: 'Water' },
    breakdown: { urdu: ['ج', 'ل'], marathi: ['ज', 'ल'], hindi: ['ज', 'ल'], english: ['Ja', 'La'] }
  },
  'कर': {
    pronunciation: { urdu: 'کر', marathi: 'कर', hindi: 'कर', english: 'Kar' },
    meaning: { urdu: 'کام کرنا / ہاتھ', marathi: 'करणे / हात (Do)', hindi: 'करना (Do)', english: 'Do work' },
    breakdown: { urdu: ['ک', 'ر'], marathi: ['क', 'र'], hindi: ['क', 'र'], english: ['Ka', 'Ra'] }
  },
  'चल': {
    pronunciation: { urdu: 'چل', marathi: 'चल', hindi: 'चल', english: 'Chal' },
    meaning: { urdu: 'آگے چلو', marathi: 'पुढे चाल (Walk / Move)', hindi: 'चलना (Walk)', english: 'Walk / Go' },
    breakdown: { urdu: ['چ', 'ل'], marathi: ['च', 'ल'], hindi: ['च', 'ल'], english: ['Cha', 'La'] }
  },
  'फळ': {
    pronunciation: { urdu: 'پھل (پھڑ)', marathi: 'फळ', hindi: 'फल', english: 'Phal' },
    meaning: { urdu: 'میٹھا پھل', marathi: 'गोड फळ (Fruit)', hindi: 'फल (Fruit)', english: 'Fruit' },
    breakdown: { urdu: ['پھ', 'ڑ/ل'], marathi: ['फ', 'ळ'], hindi: ['फ', 'ल'], english: ['Pha', 'Lla'] }
  },
  'नळ': {
    pronunciation: { urdu: 'نل (نڑ)', marathi: 'नळ', hindi: 'नल', english: 'Nal' },
    meaning: { urdu: 'پانی کا نلکا', marathi: 'पाण्याचा नळ (Water Tap)', hindi: 'नल (Water Tap)', english: 'Water Tap' },
    breakdown: { urdu: ['ن', 'ڑ/ل'], marathi: ['न', 'ळ'], hindi: ['न', 'ल'], english: ['Na', 'Lla'] }
  },
  'कमळ': {
    pronunciation: { urdu: 'کمل (کمڑ)', marathi: 'कमळ', hindi: 'कमल', english: 'Kamal' },
    meaning: { urdu: 'کنول کا پھول', marathi: 'कमळाचे फूल (Lotus)', hindi: 'कमल (Lotus)', english: 'Lotus Flower' },
    breakdown: { urdu: ['ک', 'م', 'ڑ/ل'], marathi: ['क', 'म', 'ळ'], hindi: ['क', 'म', 'ल'], english: ['Ka', 'Ma', 'Lla'] }
  },
  'नमन': {
    pronunciation: { urdu: 'نمن', marathi: 'नमन', hindi: 'नमन', english: 'Naman' },
    meaning: { urdu: 'سلام / جھک کر تعظیم', marathi: 'वंदन / नमस्कार (Bow/Respect)', hindi: 'प्रणाम / नमन (Salutation)', english: 'Salutation / Respect' },
    breakdown: { urdu: ['ن', 'م', 'ن'], marathi: ['न', 'म', 'न'], hindi: ['न', 'म', 'न'], english: ['Na', 'Ma', 'Na'] }
  },
  'वजन': {
    pronunciation: { urdu: 'وزن', marathi: 'वजन', hindi: 'वज़न', english: 'Vajan' },
    meaning: { urdu: 'بھاری پن / تول', marathi: 'भार / वजन (Weight)', hindi: 'वज़न / भार (Weight)', english: 'Weight' },
    breakdown: { urdu: ['و', 'ز', 'ن'], marathi: ['व', 'ज', 'न'], hindi: ['व', 'ज़', 'न'], english: ['Va', 'Ja', 'Na'] }
  },
  'पुस्तक': {
    pronunciation: { urdu: 'پستک', marathi: 'पुस्तक', hindi: 'पुस्तक', english: 'Pustak' },
    meaning: { urdu: 'کتاب', marathi: 'वाचनाचे पुस्तक (Book)', hindi: 'किताब / पुस्तक (Book)', english: 'Reading Book' },
    breakdown: { urdu: ['پ', 'س', 'ت', 'ک'], marathi: ['पु', 'स्त', 'क'], hindi: ['पु', 'स्त', 'क'], english: ['Pu', 'sta', 'k'] }
  },
  'शाळा': {
    pronunciation: { urdu: 'شالا', marathi: 'शाळा', hindi: 'शाला / स्कूल', english: 'Shaala' },
    meaning: { urdu: 'اسکول / درسگاہ', marathi: 'ज्ञान मंदिर / शाळा (School)', hindi: 'विद्यालय / स्कूल (School)', english: 'School' },
    breakdown: { urdu: ['ش', 'ا', 'ل', 'ا'], marathi: ['शा', 'ळा'], hindi: ['शा', 'ला'], english: ['Shaa', 'Llaa'] }
  },
  'भारत': {
    pronunciation: { urdu: 'بھارت', marathi: 'भारत', hindi: 'भारत', english: 'Bhaarat' },
    meaning: { urdu: 'ہمارا پیارا دیش', marathi: 'आपला देश भारत (India)', hindi: 'हमारा देश भारत (India)', english: 'India (Our Homeland)' },
    breakdown: { urdu: ['بھ', 'ا', 'ر', 'ت'], marathi: ['भा', 'र', 'त'], hindi: ['भा', 'र', 'त'], english: ['Bhaa', 'Ra', 'Ta'] }
  },
  'पाणी': {
    pronunciation: { urdu: 'پانی', marathi: 'पाणी', hindi: 'पानी', english: 'Paani' },
    meaning: { urdu: 'پینے کا صاف پانی', marathi: 'पिण्याचे शुद्ध पाणी (Water)', hindi: 'शुद्ध पानी (Water)', english: 'Drinking Water' },
    breakdown: { urdu: ['پ', 'ا', 'ن', 'ی'], marathi: ['पा', 'णी'], hindi: ['पा', 'नी'], english: ['Paa', 'Nee'] }
  },

  // ENGLISH WORDS
  'cat': {
    pronunciation: { urdu: 'کیٹ', marathi: 'कॅट', hindi: 'कैट', english: 'Cat' },
    meaning: { urdu: 'بلی', marathi: 'मांजर (Cat)', hindi: 'बिल्ली (Cat)', english: 'Pet Cat' },
    breakdown: { urdu: ['سی', 'اے', 'ٹی'], marathi: ['क', 'अॅ', 'ट'], hindi: ['क', 'ऐ', 'ट'], english: ['C', 'A', 'T'] }
  },
  'dog': {
    pronunciation: { urdu: 'ڈاگ', marathi: 'डॉग', hindi: 'डॉग', english: 'Dog' },
    meaning: { urdu: 'کتا', marathi: 'कुत्रा (Dog)', hindi: 'कुत्ता (Dog)', english: 'Pet Dog' },
    breakdown: { urdu: ['ڈی', 'او', 'جی'], marathi: ['ड', 'ऑ', 'ग'], hindi: ['ड', 'ओ', 'ग'], english: ['D', 'O', 'G'] }
  },
  'sun': {
    pronunciation: { urdu: 'سن', marathi: 'सन', hindi: 'सन', english: 'Sun' },
    meaning: { urdu: 'سورج', marathi: 'सूर्य (Sun)', hindi: 'सूर्य (Sun)', english: 'Sun' },
    breakdown: { urdu: ['ایس', 'یو', 'این'], marathi: ['स', 'अ', 'न'], hindi: ['स', 'अ', 'न'], english: ['S', 'U', 'N'] }
  },
  'book': {
    pronunciation: { urdu: 'بک', marathi: 'बुक', hindi: 'बुक', english: 'Book' },
    meaning: { urdu: 'کتاب', marathi: 'पुस्तक (Book)', hindi: 'किताब (Book)', english: 'Book' },
    breakdown: { urdu: ['بی', 'او', 'او', 'کے'], marathi: ['ब', 'उ', 'क'], hindi: ['ब', 'उ', 'क'], english: ['B', 'OO', 'K'] }
  }
};

// ==============================================================
// SENTENCE PRONUNCIATIONS
// ==============================================================
interface SentencePronEntry {
  pronunciation: Record<LanguageId, string>;
  meaning: Record<LanguageId, string>;
}

export const SENTENCE_PRONUNCIATIONS: Record<string, SentencePronEntry> = {
  // URDU SENTENCES
  'رب کا نام لو۔': {
    pronunciation: { urdu: 'رَب کا نام لو۔', marathi: 'रब का नाम लो.', hindi: 'रब का नाम लो।', english: 'Rab ka naam lo.' },
    meaning: { urdu: 'اپنے پروردگار کو یاد کرو۔', marathi: 'ईश्वराचे नाव घ्या.', hindi: 'ईश्वर का नाम लो।', english: 'Remember the name of Creator.' }
  },
  'سبق کاپی پر لکھو۔': {
    pronunciation: { urdu: 'سَبَق کاپی پر لِکھو۔', marathi: 'सबक कॉपी पर लिखो.', hindi: 'सबक़ कॉपी पर लिखो।', english: 'Sabaq copy par likho.' },
    meaning: { urdu: 'پڑھائی کا سبق نوٹ بک پر لکھو۔', marathi: 'धडा वहीवर सुंदर अक्षरात लिहा.', hindi: 'पाठ को कॉपी पर लिखो।', english: 'Write the lesson on your notebook.' }
  },
  'سچ بات کہو۔': {
    pronunciation: { urdu: 'سَچ بات کَہو۔', marathi: 'सच बात कहो.', hindi: 'सच बात कहो।', english: 'Sach baat kaho.' },
    meaning: { urdu: 'ہمیشہ سچی اور سیدھی بات بولو۔', marathi: 'नेहमी खरे बोला.', hindi: 'हमेशा सच बोलो।', english: 'Always speak the truth.' }
  },
  'قلم سے خوب لکھو۔': {
    pronunciation: { urdu: 'قَلَم سے خُوب لِکھو۔', marathi: 'कलम से खूब लिखो.', hindi: 'क़लम से खूब लिखो।', english: 'Qalam se khoob likho.' },
    meaning: { urdu: 'قلم سے خوشخط لکھائی کرو۔', marathi: 'पेनाने सुंदर अक्षर काढा.', hindi: 'क़लम से सुंदर लिखो।', english: 'Write beautifully with your pen.' }
  },
  'استاد کا ادب کرو۔': {
    pronunciation: { urdu: 'اُسْتاد کا اَدَب کرو۔', marathi: 'उस्ताद का अदब करो.', hindi: 'उस्ताद का अदब करो।', english: 'Ustaad ka adab karo.' },
    meaning: { urdu: 'اپنے معلم اور استاد کی عزت کرو۔', marathi: 'शिक्षकांचा आणि गुरुजींचा आदर करा.', hindi: 'शिक्षक का सम्मान करो।', english: 'Respect your teacher.' }
  },
  'وقت پر سکول جاؤ۔': {
    pronunciation: { urdu: 'وَقْت پر سَکُول جاؤ۔', marathi: 'वक्त पर स्कूल जाओ.', hindi: 'वक़्त पर स्कूल जाओ।', english: 'Waqt par school jao.' },
    meaning: { urdu: 'پابندی کے ساتھ اسکول جاؤ۔', marathi: 'वेळेवर शाळेत जा.', hindi: 'समय पर विद्यालय जाओ।', english: 'Go to school on time.' }
  },
  'صاف پانی پیو۔': {
    pronunciation: { urdu: 'صاف پانی پِیو۔', marathi: 'साफ पानी पियो.', hindi: 'साफ़ पानी पियो।', english: 'Saaf paani peeyo.' },
    meaning: { urdu: 'ہمیشہ صاف اور پاک پانی پیو۔', marathi: 'शुद्ध आणि स्वच्छ पाणी प्या.', hindi: 'साफ़ पानी पियो।', english: 'Drink clean and safe water.' }
  },
  'بڑوں کی عزت کرو۔': {
    pronunciation: { urdu: 'بَڑوں کی عِزَّت کرو۔', marathi: 'बडों की इज्जत करो.', hindi: 'बड़ों की इज़्ज़त करो।', english: 'Baron ki izzat karo.' },
    meaning: { urdu: 'اپنے بزرگوں اور والدین کا احترام کرو۔', marathi: 'मोठ्यांचा आदर करा.', hindi: 'बड़ों का आदर करो।', english: 'Respect elders and parents.' }
  },
  'روزانہ کتاب پڑھو۔': {
    pronunciation: { urdu: 'روزانہ کِتاب پَڑھو۔', marathi: 'रोजाना किताब पढो.', hindi: 'रोज़ाना किताब पढ़ो।', english: 'Rozana kitaab parho.' },
    meaning: { urdu: 'ہر روز مطالعہ کرو۔', marathi: 'दररोज पुस्तक वाचा.', hindi: 'प्रतिदिन किताब पढ़ो।', english: 'Read books every day.' }
  },
  'سچ بولنا اچھی عادت ہے۔': {
    pronunciation: { urdu: 'سَچ بولنا اَچّھی عادَت ہے۔', marathi: 'सच बोलना अच्छी आदत है.', hindi: 'सच बोलना अच्छी आदत है।', english: 'Sach bolna achhi aadat hai.' },
    meaning: { urdu: 'سچائی انسان کی بہترین خوبی ہے۔', marathi: 'खरे बोलणे ही चांगली सवय आहे.', hindi: 'सच बोलना बहुत अच्छी आदत है।', english: 'Speaking the truth is a noble habit.' }
  },
  'درخت لگانا ثواب ہے۔': {
    pronunciation: { urdu: 'دَرَخْت لگانا ثَواب ہے۔', marathi: 'दरख्त लगाना सवाब है.', hindi: 'दरख़्त लगाना सवाब है।', english: 'Darakht lagana sawaab hai.' },
    meaning: { urdu: 'پیڑ لگانے سے ماحول اچھا رہتا ہے۔', marathi: 'झाडे लावणे हे पुण्याचे काम आहे.', hindi: 'पेड़ लगाना पुण्य का कार्य है।', english: 'Planting trees is a noble deed.' }
  },

  // MARATHI SENTENCES
  'घर बघ.': {
    pronunciation: { urdu: 'گھر بگھ۔', marathi: 'घर बघ.', hindi: 'घर देख।', english: 'Ghar bagh.' },
    meaning: { urdu: 'گھر دیکھو۔', marathi: 'घर पहा / बघ.', hindi: 'घर देखो।', english: 'Look at the house.' }
  },
  'आई पाणी दे.': {
    pronunciation: { urdu: 'آئی پانی دے۔', marathi: 'आई पाणी दे.', hindi: 'माँ पानी दो।', english: 'Aai paani de.' },
    meaning: { urdu: 'امی پانی دیجیے۔', marathi: 'आई, मला पाणी दे.', hindi: 'माता जी, पानी दीजिए।', english: 'Mother, please give water.' }
  },
  'शाळेत वेळेवर जा.': {
    pronunciation: { urdu: 'شالیت ویلیور جا۔', marathi: 'शाळेत वेळेवर जा.', hindi: 'स्कूल समय पर जाओ।', english: 'Shaalet velevar jaa.' },
    meaning: { urdu: 'اسکول وقت پر جاؤ۔', marathi: 'वेळेचे पालन करून शाळेत जा.', hindi: 'विद्यालय समय पर जाओ।', english: 'Go to school on time.' }
  },
  'सत्य बोला.': {
    pronunciation: { urdu: 'ستیہ بولا۔', marathi: 'सत्य बोला.', hindi: 'सत्य बोलो।', english: 'Satya bola.' },
    meaning: { urdu: 'ہمیشہ سچ بولو۔', marathi: 'कधीही खोटे बोलू नका, सत्य बोला.', hindi: 'हमेशा सत्य बोलो।', english: 'Always speak the truth.' }
  },
  'झाडे लावा.': {
    pronunciation: { urdu: 'جھاڑے لاوا۔', marathi: 'झाडे लावा.', hindi: 'पेड़ लगाओ।', english: 'Jhaade laava.' },
    meaning: { urdu: 'درخت لگاؤ۔', marathi: 'झाडे लावा, झाडे जगवा.', hindi: 'पेड़ लगाओ, पर्यावरण बचाओ।', english: 'Plant trees for nature.' }
  },
  'रोज अभ्यास करा.': {
    pronunciation: { urdu: 'روز ابھیاس کرا۔', marathi: 'रोज अभ्यास करा.', hindi: 'प्रतिदिन अभ्यास करो।', english: 'Roz abhyaas karaa.' },
    meaning: { urdu: 'روزانہ پڑھائی اور مشق کرو۔', marathi: 'दररोज मन लावून अभ्यास करा.', hindi: 'रोज़ाना पढ़ाई करो।', english: 'Study and practice daily.' }
  },
  'मोठ्यांचा आदर करा.': {
    pronunciation: { urdu: 'موٹھیاں چا آدر کرا۔', marathi: 'मोठ्यांचा आदर करा.', hindi: 'बड़ों का आदर करो।', english: 'Mothyaancha aadar karaa.' },
    meaning: { urdu: 'بڑوں اور اساتذہ کی عزت کرو۔', marathi: 'आई-वडील व शिक्षकांचा आदर करा.', hindi: 'बड़ों का सम्मान करो।', english: 'Respect your elders and parents.' }
  },

  // HINDI SENTENCES
  'जल भर कर रख।': {
    pronunciation: { urdu: 'جل بھر کر رکھ۔', marathi: 'जल भर कर रख.', hindi: 'जल भर कर रख।', english: 'Jal bhar kar rakh.' },
    meaning: { urdu: 'پانی بھر کر رکھو۔', marathi: 'पाणी भरून ठेव.', hindi: 'पानी भरकर रखो।', english: 'Fill water and keep it.' }
  },
  'सत्य की जय होती है।': {
    pronunciation: { urdu: 'ستیہ کی جے ہوتی ہے۔', marathi: 'सत्य की जय होती है.', hindi: 'सत्य की जय होती है।', english: 'Satya ki jay hoti hai.' },
    meaning: { urdu: 'ہمیشہ سچائی کی جیت ہوتی ہے۔', marathi: 'सत्याचा नेहमी विजय होतो.', hindi: 'सत्य की हमेशा विजय होती है।', english: 'Truth always triumphs.' }
  },

  // ENGLISH SENTENCES
  'The cat sat on the mat.': {
    pronunciation: { urdu: 'دی کیٹ سیٹ آن دی میٹ۔', marathi: 'द कॅट सॅट ऑन द मॅट.', hindi: 'द कैट सैट ऑन द मैट।', english: 'The cat sat on the mat.' },
    meaning: { urdu: 'بلی چٹائی پر بیٹھی تھی۔', marathi: 'मांजर चटईवर बसली.', hindi: 'बिल्ली चटाई पर बैठी थी।', english: 'The cat sat on the floor mat.' }
  },
  'Read your book every day.': {
    pronunciation: { urdu: 'ریڈ یور بک ایوری ڈے۔', marathi: 'रीड युवर बुक एव्हरी डे.', hindi: 'रीड योर बुक एवरी डे।', english: 'Read your book every day.' },
    meaning: { urdu: 'روزانہ اپنی کتاب پڑھو۔', marathi: 'दररोज आपले पुस्तक वाचा.', hindi: 'प्रतिदिन अपनी किताब पढ़ो।', english: 'Read your textbook every day.' }
  }
};

/**
 * Universal Transliteration Helper
 * Maps native text, roman, or breakdown into the requested pronunciation language
 */
export function getWordDisplay(
  word: { native: string; roman?: string; englishMeaning?: string; breakdown?: string[]; breakdownRoman?: string[] },
  targetLanguage: LanguageId,
  pronunciationLanguage: LanguageId
): {
  pronunciation: string;
  meaning: string;
  breakdown: string[];
  breakdownLabels: string[];
  langConfig: PronunciationLanguageConfig;
} {
  const cfg = PRONUNCIATION_LANGUAGES[pronunciationLanguage] || PRONUNCIATION_LANGUAGES.english;
  const rawNative = word.native.trim();

  // 1. Exact dictionary match
  if (WORD_PRONUNCIATIONS[rawNative]) {
    const entry = WORD_PRONUNCIATIONS[rawNative];
    const pron = entry.pronunciation[pronunciationLanguage] || word.roman || rawNative;
    const mean = entry.meaning[pronunciationLanguage] || word.englishMeaning || '';
    const bLabels = entry.breakdown[pronunciationLanguage] || word.breakdownRoman || word.breakdown || [];
    return {
      pronunciation: pron,
      meaning: mean,
      breakdown: word.breakdown || [],
      breakdownLabels: bLabels,
      langConfig: cfg
    };
  }

  // 2. Transliterate fallback
  let pron = word.roman || rawNative;
  let mean = word.englishMeaning || '';

  if (pronunciationLanguage === 'urdu') {
    // If learning English/Marathi/Hindi in Urdu, return phonetic Urdu
    pron = transliterateToUrdu(rawNative, word.roman);
    mean = word.englishMeaning || rawNative;
  } else if (pronunciationLanguage === 'marathi' || pronunciationLanguage === 'hindi') {
    // If learning Urdu in Marathi/Hindi, return Devanagari script
    pron = transliterateToDevanagari(rawNative, word.roman);
  }

  const breakdownLabels = (word.breakdown || []).map((letter) => {
    if (LETTER_PRONUNCIATIONS[letter]) {
      return LETTER_PRONUNCIATIONS[letter].name[pronunciationLanguage] || letter;
    }
    return letter;
  });

  return {
    pronunciation: pron,
    meaning: mean,
    breakdown: word.breakdown || [],
    breakdownLabels,
    langConfig: cfg
  };
}

export function getLetterDisplay(
  letter: LetterPhonics,
  targetLanguage: LanguageId,
  pronunciationLanguage: LanguageId
): {
  letterName: string;
  sound: string;
  exampleWordPron: string;
  exampleMeaning: string;
  langConfig: PronunciationLanguageConfig;
} {
  const cfg = PRONUNCIATION_LANGUAGES[pronunciationLanguage] || PRONUNCIATION_LANGUAGES.english;
  const rawNative = letter.letterNative.trim();

  if (LETTER_PRONUNCIATIONS[rawNative]) {
    const entry = LETTER_PRONUNCIATIONS[rawNative];
    return {
      letterName: entry.name[pronunciationLanguage] || letter.letterName,
      sound: entry.sound[pronunciationLanguage] || letter.soundRoman,
      exampleWordPron: entry.exampleWordPron[pronunciationLanguage] || letter.exampleWordRoman,
      exampleMeaning: entry.exampleMeaning[pronunciationLanguage] || letter.exampleMeaning,
      langConfig: cfg
    };
  }

  return {
    letterName: letter.letterName,
    sound: letter.soundRoman,
    exampleWordPron: letter.exampleWordRoman,
    exampleMeaning: letter.exampleMeaning,
    langConfig: cfg
  };
}

export function getSentenceDisplay(
  sentence: ReadingSentence,
  targetLanguage: LanguageId,
  pronunciationLanguage: LanguageId
): {
  pronunciation: string;
  meaning: string;
  langConfig: PronunciationLanguageConfig;
} {
  const cfg = PRONUNCIATION_LANGUAGES[pronunciationLanguage] || PRONUNCIATION_LANGUAGES.english;
  const rawNative = sentence.nativeText.trim();

  if (SENTENCE_PRONUNCIATIONS[rawNative]) {
    const entry = SENTENCE_PRONUNCIATIONS[rawNative];
    return {
      pronunciation: entry.pronunciation[pronunciationLanguage] || sentence.romanText,
      meaning: entry.meaning[pronunciationLanguage] || sentence.englishMeaning,
      langConfig: cfg
    };
  }

  // Fallback
  let pron = sentence.romanText;
  if (pronunciationLanguage === 'marathi' || pronunciationLanguage === 'hindi') {
    pron = transliterateToDevanagari(rawNative, sentence.romanText);
  } else if (pronunciationLanguage === 'urdu') {
    pron = transliterateToUrdu(rawNative, sentence.romanText);
  }

  return {
    pronunciation: pron,
    meaning: sentence.englishMeaning,
    langConfig: cfg
  };
}

// Simple fallback converters
function transliterateToDevanagari(native: string, roman?: string): string {
  if (roman) {
    // Map common roman phonetic patterns to Devanagari
    const map: Record<string, string> = {
      'ab': 'अब', 'rab': 'रब', 'das': 'दस', 'din': 'दिन', 'par': 'पर', 'aag': 'आग',
      'aam': 'आम', 'aaj': 'आज', 'dil': 'दिल', 'sabaq': 'सबक़', 'qalam': 'क़लम',
      'nahar': 'नहर', 'watan': 'वतन', 'kitaab': 'किताब', 'baarish': 'बारिश',
      'gulaab': 'गुलाब', 'darakht': 'दरख़्त', 'ustaad': 'उस्ताद', 'school': 'स्कूल',
      'titli': 'तितली', 'machhli': 'मछली', 'sooraj': 'सूरज', 'zameen': 'ज़मीन'
    };
    const lower = roman.toLowerCase().trim();
    if (map[lower]) return map[lower];
  }
  return roman || native;
}

function transliterateToUrdu(native: string, roman?: string): string {
  if (roman) {
    const map: Record<string, string> = {
      'cat': 'کیٹ', 'dog': 'ڈاگ', 'sun': 'سن', 'book': 'بک', 'rain': 'رین',
      'ghar': 'گھر', 'kap': 'کپ', 'bas': 'بس', 'jal': 'جل', 'chal': 'چل',
      'phal': 'پھل', 'nal': 'نل', 'kamal': 'کمل', 'naman': 'نمن', 'vajan': 'وزن',
      'pustak': 'پستک', 'shaala': 'شالا', 'bhaarat': 'بھارت', 'paani': 'پانی'
    };
    const lower = roman.toLowerCase().trim();
    if (map[lower]) return map[lower];
  }
  return roman || native;
}
