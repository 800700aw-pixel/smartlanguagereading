import { ReadingWord } from '../types';

// Helper to decompose Devanagari Hindi word into character units
function decomposeHindiWord(word: string): string[] {
  const matches = word.match(/[\u0900-\u097F][\u093E-\u094D\u0901-\u0903\u0945-\u0949]?/g);
  return matches && matches.length > 0 ? matches : Array.from(word);
}

// 1. 100 2-Letter Hindi Words (२ अक्षरी शब्द)
const RAW_HINDI_2_LETTER_WORDS = [
  'अब', 'तब', 'कब', 'जब', 'सब', 'घर', 'नल', 'जल', 'फल', 'कल',
  'चल', 'हल', 'पल', 'बल', 'दल', 'थल', 'तल', 'तन', 'मन', 'धन',
  'जन', 'वन', 'बन', 'रन', 'सुन', 'बुन', 'चुन', 'धुन', 'सच', 'रच',
  'बच', 'खत', 'छत', 'मत', 'सत', 'पत', 'रात', 'बात', 'सात', 'मात',
  'हाथ', 'साथ', 'माथ', 'काम', 'नाम', 'दाम', 'राम', 'शाम', 'आम', 'धाम',
  'जाम', 'गाम', 'कान', 'मान', 'पान', 'तान', 'जान', 'शान', 'दान', 'धान',
  'बान', 'काल', 'लाल', 'बाल', 'गाल', 'हाल', 'डाल', 'चाल', 'दाल', 'माल',
  'पाल', 'ताल', 'जाल', 'साल', 'आग', 'बाग', 'साग', 'राग', 'झाग', 'नाग',
  'नाक', 'शाक', 'ताक', 'डाक', 'पाक', 'काक', 'चाक', 'पीक', 'जीत', 'मीत',
  'गीत', 'शीत', 'चील', 'कील', 'नील', 'झील', 'वीर', 'तीर', 'खीर', 'नीर'
];

const HINDI_2_LETTER_DETAILS: Record<string, { roman: string; meaning: string; urdu: string }> = {
  'अब': { roman: 'Ab', meaning: 'Now', urdu: 'اب' },
  'तब': { roman: 'Tab', meaning: 'Then', urdu: 'تب' },
  'कब': { roman: 'Kab', meaning: 'When', urdu: 'کب' },
  'जब': { roman: 'Jab', meaning: 'Whenever', urdu: 'جب' },
  'सब': { roman: 'Sab', meaning: 'All / Everyone', urdu: 'سب' },
  'घर': { roman: 'Ghar', meaning: 'Home / House', urdu: 'گھر' },
  'नल': { roman: 'Nal', meaning: 'Water Tap', urdu: 'نل' },
  'जल': { roman: 'Jal', meaning: 'Water', urdu: 'پانی / جل' },
  'फल': { roman: 'Fal', meaning: 'Fruit', urdu: 'پھل' },
  'कल': { roman: 'Kal', meaning: 'Tomorrow / Yesterday', urdu: 'کل' },
  'चल': { roman: 'Chal', meaning: 'Walk / Come along', urdu: 'چل' },
  'हल': { roman: 'Hal', meaning: 'Plow / Solution', urdu: 'حل' },
  'पल': { roman: 'Pal', meaning: 'Moment', urdu: 'پل' },
  'बल': { roman: 'Bal', meaning: 'Strength / Force', urdu: 'طاقت / بل' },
  'दल': { roman: 'Dal', meaning: 'Group / Party', urdu: 'گروہ / دل' },
  'थल': { roman: 'Thal', meaning: 'Land / Ground', urdu: 'زمین / تھل' },
  'तल': { roman: 'Tal', meaning: 'Bottom / Surface', urdu: 'تہہ / تل' },
  'तन': { roman: 'Tan', meaning: 'Body', urdu: 'بدن / تن' },
  'मन': { roman: 'Man', meaning: 'Mind / Heart', urdu: 'دل / من' },
  'धन': { roman: 'Dhan', meaning: 'Wealth', urdu: 'دولت / دھن' },
  'जन': { roman: 'Jan', meaning: 'People', urdu: 'لوگ / جن' },
  'वन': { roman: 'Van', meaning: 'Forest', urdu: 'جنگل / بن' },
  'बन': { roman: 'Ban', meaning: 'Become / Forest', urdu: 'بننا' },
  'रन': { roman: 'Ran', meaning: 'Cricket Run', urdu: 'رن' },
  'सुन': { roman: 'Sun', meaning: 'Listen', urdu: 'سن' },
  'बुन': { roman: 'Bun', meaning: 'Knit / Weave', urdu: 'بُن' },
  'चुन': { roman: 'Chun', meaning: 'Choose / Select', urdu: 'چن' },
  'धुन': { roman: 'Dhun', meaning: 'Tune / Passion', urdu: 'دھن' },
  'सच': { roman: 'Sach', meaning: 'True / Truth', urdu: 'سچ' },
  'रच': { roman: 'Rach', meaning: 'Create / Compose', urdu: 'رچنا' },
  'बच': { roman: 'Bach', meaning: 'Save / Escape', urdu: 'بچ' },
  'खत': { roman: 'Khat', meaning: 'Letter', urdu: 'خط' },
  'छत': { roman: 'Chhat', meaning: 'Roof / Ceiling', urdu: 'چھت' },
  'मत': { roman: 'Mat', meaning: 'Do not / Vote', urdu: 'مت / رائے' },
  'सत': { roman: 'Sat', meaning: 'Truth / Essence', urdu: 'ست / سچائی' },
  'पत': { roman: 'Pat', meaning: 'Honor / Reputation', urdu: 'عزت' },
  'रात': { roman: 'Raat', meaning: 'Night', urdu: 'رات' },
  'बात': { roman: 'Baat', meaning: 'Talk / Matter', urdu: 'بات' },
  'सात': { roman: 'Saat', meaning: 'Seven (7)', urdu: 'سات' },
  'मात': { roman: 'Maat', meaning: 'Defeat', urdu: 'مات' },
  'हाथ': { roman: 'Haath', meaning: 'Hand', urdu: 'ہاتھ' },
  'साथ': { roman: 'Saath', meaning: 'Together / With', urdu: 'ساتھ' },
  'माथ': { roman: 'Maath', meaning: 'Forehead', urdu: 'ماتھا' },
  'काम': { roman: 'Kaam', meaning: 'Work', urdu: 'کام' },
  'नाम': { roman: 'Naam', meaning: 'Name', urdu: 'نام' },
  'दाम': { roman: 'Daam', meaning: 'Price', urdu: 'قیمت / دام' },
  'राम': { roman: 'Raam', meaning: 'Lord Rama', urdu: 'رام' },
  'शाम': { roman: 'Shaam', meaning: 'Evening', urdu: 'شام' },
  'आम': { roman: 'Aam', meaning: 'Mango / Common', urdu: 'عام / آم' },
  'धाम': { roman: 'Dhaam', meaning: 'Holy Place', urdu: 'مقدس مقام' },
  'जाम': { roman: 'Jaam', meaning: 'Traffic Jam / Glass', urdu: 'جام' },
  'गाम': { roman: 'Gaam', meaning: 'Village / Step', urdu: 'گاؤں' },
  'कान': { roman: 'Kaan', meaning: 'Ear', urdu: 'کان' },
  'मान': { roman: 'Maan', meaning: 'Respect', urdu: 'مان / عزت' },
  'पान': { roman: 'Paan', meaning: 'Betel Leaf', urdu: 'پان' },
  'तान': { roman: 'Taan', meaning: 'Musical Note', urdu: 'تان' },
  'जान': { roman: 'Jaan', meaning: 'Life / Soul', urdu: 'جان' },
  'शान': { roman: 'Shaan', meaning: 'Glory / Pride', urdu: 'شان' },
  'दान': { roman: 'Daan', meaning: 'Charity / Donation', urdu: 'دانات / دان' },
  'धान': { roman: 'Dhaan', meaning: 'Paddy grain', urdu: 'دھان' },
  'बान': { roman: 'Baan', meaning: 'Habit', urdu: 'عادت' },
  'काल': { roman: 'Kaal', meaning: 'Time / Era', urdu: 'وقت / کال' },
  'लाल': { roman: 'Laal', meaning: 'Red Color', urdu: 'لال / سرخ' },
  'बाल': { roman: 'Baal', meaning: 'Hair / Child', urdu: 'بال / بچہ' },
  'गाल': { roman: 'Gaal', meaning: 'Cheek', urdu: 'گال' },
  'हाल': { roman: 'Haal', meaning: 'Condition / State', urdu: 'حال' },
  'डाल': { roman: 'Daal', meaning: 'Branch / Pour', urdu: 'شاخ / ڈال' },
  'चाल': { roman: 'Chaal', meaning: 'Move / Pace', urdu: 'چال' },
  'दाल': { roman: 'Daal', meaning: 'Lentils', urdu: 'دال' },
  'माल': { roman: 'Maal', meaning: 'Goods', urdu: 'مال' },
  'पाल': { roman: 'Paal', meaning: 'Sail / Tent', urdu: 'پال' },
  'ताल': { roman: 'Taal', meaning: 'Rhythm / Pond', urdu: 'تال / تالاب' },
  'जाल': { roman: 'Jaal', meaning: 'Net / Trap', urdu: 'جال' },
  'साल': { roman: 'Saal', meaning: 'Year', urdu: 'سال' },
  'आग': { roman: 'Aag', meaning: 'Fire', urdu: 'آگ' },
  'बाग': { roman: 'Baag', meaning: 'Garden', urdu: 'باغ' },
  'साग': { roman: 'Saag', meaning: 'Greens / Spinach', urdu: 'ساگ' },
  'राग': { roman: 'Raag', meaning: 'Melody', urdu: 'راگ' },
  'झाग': { roman: 'Jhaag', meaning: 'Foam / Lather', urdu: 'جھاگ' },
  'नाग': { roman: 'Naag', meaning: 'Cobra Snake', urdu: 'ناگ' },
  'नाक': { roman: 'Naak', meaning: 'Nose', urdu: 'ناک' },
  'शाक': { roman: 'Shaak', meaning: 'Vegetables', urdu: 'سبزی' },
  'ताक': { roman: 'Taak', meaning: 'Stare / Look', urdu: 'تاک' },
  'डाक': { roman: 'Daak', meaning: 'Post / Mail', urdu: 'ڈاک' },
  'पाक': { roman: 'Paak', meaning: 'Pure / Holy', urdu: 'پاک' },
  'काक': { roman: 'Kaak', meaning: 'Crow', urdu: 'کوا' },
  'चाक': { roman: 'Chaak', meaning: 'Potter wheel', urdu: 'چاک' },
  'पीक': { roman: 'Peek', meaning: 'Betel spit', urdu: 'پیک' },
  'जीत': { roman: 'Jeet', meaning: 'Victory', urdu: 'جیت' },
  'मीत': { roman: 'Meet', meaning: 'Friend', urdu: 'دوست / میت' },
  'गीत': { roman: 'Geet', meaning: 'Song', urdu: 'گیت' },
  'शीत': { roman: 'Sheet', meaning: 'Cold / Winter', urdu: 'سردی' },
  'चील': { roman: 'Cheel', meaning: 'Eagle / Kite', urdu: 'چیل' },
  'कील': { roman: 'Keel', meaning: 'Nail', urdu: 'کیل' },
  'नील': { roman: 'Neel', meaning: 'Blue Color', urdu: 'نیل / نیلا' },
  'झील': { roman: 'Jheel', meaning: 'Lake', urdu: 'جھیل' },
  'वीर': { roman: 'Veer', meaning: 'Brave Warrior', urdu: 'بہادر / ویر' },
  'तीर': { roman: 'Teer', meaning: 'Arrow', urdu: 'تیر' },
  'खीर': { roman: 'Kheer', meaning: 'Sweet Pudding', urdu: 'کھیر' },
  'नीर': { roman: 'Neer', meaning: 'Pure Water', urdu: 'پانی' }
};

export const HINDI_2_LETTER_WORDS: ReadingWord[] = RAW_HINDI_2_LETTER_WORDS.map((w, idx) => {
  const details = HINDI_2_LETTER_DETAILS[w] || {
    roman: w,
    meaning: 'Hindi Word',
    urdu: w
  };
  const parts = decomposeHindiWord(w);
  return {
    id: `hw-2-${idx + 1}-${w}`,
    language: 'hindi',
    stage: 'do_hurufi',
    native: w,
    roman: details.roman,
    englishMeaning: details.meaning,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 2. 100 3-Letter Hindi Words (३ अक्षरी शब्द)
const RAW_HINDI_3_LETTER_WORDS = [
  'कमल', 'कलम', 'गगन', 'मदन', 'नमन', 'चमन', 'पवन', 'हवन', 'भजन', 'जतन',
  'रतन', 'वतन', 'सहन', 'दहन', 'कड़क', 'सड़क', 'धड़क', 'भड़क', 'अमर', 'समर',
  'नजर', 'शहर', 'लहर', 'पहर', 'कहर', 'असर', 'मगर', 'नगर', 'जिगर', 'बदल',
  'गजल', 'अचल', 'महल', 'चहल', 'गरम', 'नरम', 'करम', 'शर्म', 'धर्म', 'कर्म',
  'मर्म', 'कागज', 'गाजर', 'हाजिर', 'ताजिर', 'सूरज', 'धीरज', 'नीरज', 'सरोज', 'मनोज',
  'बादल', 'काजल', 'पायल', 'घायल', 'कोयल', 'चावल', 'पागल', 'सावन', 'पावन', 'जीवन',
  'भुवन', 'मोहन', 'सोहन', 'रोहन', 'चेतन', 'किरण', 'हिरण', 'शरण', 'चरण', 'तरण',
  'वरण', 'समय', 'नयन', 'चयन', 'शयन', 'अभय', 'उदय', 'विनय', 'मलय', 'अजय',
  'विजय', 'संजय', 'भारत', 'औरत', 'दौलत', 'गैरत', 'हिम्मत', 'मेहनत', 'किस्मत', 'इज्जत',
  'रहमत', 'जन्नत', 'बरकत', 'हरकत', 'ताकत', 'आदत', 'इलाज', 'समाज', 'जहाज', 'तराजू'
];

export const HINDI_3_LETTER_WORDS: ReadingWord[] = RAW_HINDI_3_LETTER_WORDS.map((w, idx) => {
  const parts = decomposeHindiWord(w);
  return {
    id: `hw-3-${idx + 1}-${w}`,
    language: 'hindi',
    stage: 'teen_hurufi',
    native: w,
    roman: w,
    englishMeaning: `Hindi 3-letter word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 3. 100 4-Letter Hindi Words (४ अक्षरी शब्द)
const RAW_HINDI_4_LETTER_WORDS = [
  'अजगर', 'अनवर', 'अनबन', 'अचकन', 'अदरक', 'अकरम', 'अहमद', 'अकबर', 'असलम', 'अरशद',
  'कसरत', 'करवट', 'कटहल', 'कसमस', 'खटमल', 'खटपट', 'गड़बड़', 'गपशप', 'गर्दन', 'चकमक',
  'चमचम', 'चटपट', 'जलचर', 'झटपट', 'टमटम', 'तरकश', 'थरमस', 'दमकल', 'दशरथ', 'नटखट',
  'नफरत', 'परवर', 'पचपन', 'पनघट', 'पलटन', 'पतझड़', 'बरगद', 'बचपन', 'बर्तन', 'बलबल',
  'भगदड़', 'मखमली', 'मतलब', 'मरहम', 'मलमल', 'रसमलाई', 'लटपट', 'शबनम', 'शलगम', 'शरबत',
  'सरगम', 'सरपट', 'सर्कस', 'हलचल', 'हमदम', 'हरदम', 'हलधर', 'पाठशाला', 'विद्यालय', 'महाविद्यालय',
  'पुस्तकालय', 'वाचनालय', 'अस्पताल', 'कारखाना', 'डाकखाना', 'दवाखाना', 'मेहमान', 'मेजबान', 'बागबान', 'पहलवान',
  'मेहरबान', 'कद्रदान', 'साहिबान', 'गुलदस्ता', 'गुलशन', 'हिंदुस्तान', 'पाकिस्तान', 'राजस्थान', 'गुलजार', 'दिलदार',
  'सरदार', 'पहरेदार', 'चौकीदार', 'समझदार', 'ईमानदार', 'वफादार', 'चमकदार', 'खबरदार', 'असरदार', 'वजनदार',
  'फलदार', 'शानदार', 'जानदार', 'जमींदार', 'रिश्तेदार', 'दुकानदार', 'हवलदार', 'थानदार', 'जागीरदार', 'किराएदार'
];

export const HINDI_4_LETTER_WORDS: ReadingWord[] = RAW_HINDI_4_LETTER_WORDS.map((w, idx) => {
  const parts = decomposeHindiWord(w);
  return {
    id: `hw-4-${idx + 1}-${w}`,
    language: 'hindi',
    stage: 'char_hurufi',
    native: w,
    roman: w,
    englishMeaning: `Hindi 4-letter compound word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});
