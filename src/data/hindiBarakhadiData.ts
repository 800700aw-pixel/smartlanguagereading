export interface HindiMatraInfo {
  id: string;
  symbol: string; // e.g. "ा"
  nameHindi: string; // e.g. "आ की मात्रा ( ा )"
  vowelBase: string; // e.g. "आ"
  soundIpa: string; // e.g. "aa (आ)"
  soundUrdu: string; // e.g. "الف مد / آ کی لمبی آواز"
  formulaExample: string; // e.g. "क + ा = का"
  explanationHindi: string;
  explanationUrdu: string;
  explanationEnglish: string;
  exampleWords: { word: string; roman: string; meaning: string; urdu: string }[];
  audioExample: string;
}

export const HINDI_MATRAS: HindiMatraInfo[] = [
  {
    id: 'h-matra-a',
    symbol: 'अ',
    nameHindi: 'अ (मूल वर्ण / बिना मात्रा)',
    vowelBase: 'अ',
    soundIpa: 'a (अ)',
    soundUrdu: 'زبر / ا کی بنیادی آواز',
    formulaExample: 'क् + अ = क',
    explanationHindi: 'प्रत्येक व्यंजन में स्वाभाविक रूप से "अ" स्वर शामिल रहता है। इसकी अलग से कोई मात्रा नहीं होती।',
    explanationUrdu: 'ہر حرفِ صحیح میں پہلے سے "اَ" کی آواز ملی ہوتی ہے، اس کی کوئی الگ علامت نہیں ہوتی۔',
    explanationEnglish: 'Default inherent short "a" vowel sound present in all Hindi consonants.',
    exampleWords: [
      { word: 'घर', roman: 'Ghar', meaning: 'Home / House', urdu: 'گھر' },
      { word: 'फल', roman: 'Fal', meaning: 'Fruit', urdu: 'پھل' },
      { word: 'कमल', roman: 'Kamal', meaning: 'Lotus', urdu: 'کنول' },
      { word: 'सड़क', roman: 'Sadak', meaning: 'Road', urdu: 'سڑک' }
    ],
    audioExample: 'क'
  },
  {
    id: 'h-matra-aa',
    symbol: 'ा',
    nameHindi: 'आ की मात्रा ( ा )',
    vowelBase: 'आ',
    soundIpa: 'aa (आ - लंबा स्वर)',
    soundUrdu: 'الف / آ کی لمبی آواز',
    formulaExample: 'क + ा = का',
    explanationHindi: 'अक्षर के दाईं ओर एक सीधी खड़ी रेखा लगाई जाती है। इससे "आ" का लंबा और खुला उच्चारण होता है।',
    explanationUrdu: 'حرف کے دائیں جانب الف کی طرح سیدھی لکیر جوڑی جاتی ہے، جس سے لمبی "آ" کی آواز نکلتی ہے۔',
    explanationEnglish: 'Vertical line placed to the right of the consonant producing a long "aa" sound.',
    exampleWords: [
      { word: 'हाथ', roman: 'Haath', meaning: 'Hand', urdu: 'ہاتھ' },
      { word: 'कान', roman: 'Kaan', meaning: 'Ear', urdu: 'کان' },
      { word: 'राजा', roman: 'Raaja', meaning: 'King', urdu: 'راجا' },
      { word: 'बादल', roman: 'Baadal', meaning: 'Cloud', urdu: 'بادل' }
    ],
    audioExample: 'का'
  },
  {
    id: 'h-matra-i',
    symbol: 'ि',
    nameHindi: 'इ की मात्रा / छोटी इ ( ि )',
    vowelBase: 'इ',
    soundIpa: 'i (इ - छोटा व हल्का)',
    soundUrdu: 'زیر / چھوٹی اِ کی آواز',
    formulaExample: 'क + ि = कि',
    explanationHindi: 'यह मात्रा अक्षर के बाईं ओर से ऊपर उठकर दाईं ओर झुकती है। इसका उच्चारण हल्का व छोटा "इ" होता है।',
    explanationUrdu: 'حرف کے بائیں طرف سے لگائی جانے والی علامت، جو زیر جیسی چھوٹی "اِ" کی تیز آواز دیتی ہے۔',
    explanationEnglish: 'Short "i" vowel sign placed on the left side of the letter with a top curve.',
    exampleWords: [
      { word: 'किताब', roman: 'Kitaab', meaning: 'Book', urdu: 'کتاب' },
      { word: 'दिन', roman: 'Din', meaning: 'Day', urdu: 'دن' },
      { word: 'मित्र', roman: 'Mitra', meaning: 'Friend', urdu: 'دوست' },
      { word: 'हिरण', roman: 'Hiran', meaning: 'Deer', urdu: 'ہرن' }
    ],
    audioExample: 'कि'
  },
  {
    id: 'h-matra-ee',
    symbol: 'ी',
    nameHindi: 'ई की मात्रा / बड़ी ई ( ी )',
    vowelBase: 'ई',
    soundIpa: 'ee (ई - लंबा स्वर)',
    soundUrdu: 'بڑی ای / معروف ای کی آواز',
    formulaExample: 'क + ी = की',
    explanationHindi: 'यह मात्रा अक्षर के दाईं ओर से ऊपर उठकर बाईं ओर झुकती है। इसका उच्चारण खिंचाव के साथ "ई" होता है।',
    explanationUrdu: 'حرف کے دائیں طرف سے لگنے والی علامت، جو لمبی "ای" (دیگھ) آواز پیدا کرتی ہے۔',
    explanationEnglish: 'Long "ee" vowel sign placed on the right side curving towards the left.',
    exampleWords: [
      { word: 'पानी', roman: 'Paani', meaning: 'Water', urdu: 'پانی' },
      { word: 'हाथी', roman: 'Haathi', meaning: 'Elephant', urdu: 'ہاتھی' },
      { word: 'चाबी', roman: 'Chaabi', meaning: 'Key', urdu: 'چابی' },
      { word: 'नदी', roman: 'Nadi', meaning: 'River', urdu: 'ندی' }
    ],
    audioExample: 'की'
  },
  {
    id: 'h-matra-u',
    symbol: 'ु',
    nameHindi: 'उ की मात्रा / छोटा उ ( ु )',
    vowelBase: 'उ',
    soundIpa: 'u (उ - छोटा स्वर)',
    soundUrdu: 'پیش / چھوٹا ا پیش کی آواز',
    formulaExample: 'क + ु = कु',
    explanationHindi: 'अक्षर के नीचे बाईं ओर घुमावदार गांठ लगाई जाती है। इसका उच्चारण संक्षिप्त "उ" होता है।',
    explanationUrdu: 'حرف کے نیچے بائیں طرف مڑی ہوئی علامت (پیش جیسی مختصر "اُ" آواز)۔',
    explanationEnglish: 'Short "u" vowel sign hooked towards left below the consonant.',
    exampleWords: [
      { word: 'गुलाब', roman: 'Gulaab', meaning: 'Rose', urdu: 'گلاب' },
      { word: 'पुल', roman: 'Pul', meaning: 'Bridge', urdu: 'پل' },
      { word: 'साबुन', roman: 'Saabun', meaning: 'Soap', urdu: 'صابن' },
      { word: 'मुकुट', roman: 'Mukut', meaning: 'Crown', urdu: 'تاج' }
    ],
    audioExample: 'कु'
  },
  {
    id: 'h-matra-oo',
    symbol: 'ू',
    nameHindi: 'ऊ की मात्रा / बड़ा ऊ ( ू )',
    vowelBase: 'ऊ',
    soundIpa: 'oo (ऊ - लंबा स्वर)',
    soundUrdu: 'واؤ مجہول / لمبی "اوو" آواز',
    formulaExample: 'क + ू = कू',
    explanationHindi: 'अक्षर के नीचे दाईं ओर खींची गई पूंछ/गांठ। इससे लंबा खिंचने वाला "ऊ" का उच्चारण होता है।',
    explanationUrdu: 'حرف کے نیچے دائیں جانب کھینچی گئی علامت (لمبی "اوو" آواز)۔',
    explanationEnglish: 'Long "oo" vowel sign swept towards right below the consonant.',
    exampleWords: [
      { word: 'सूरज', roman: 'Sooraj', meaning: 'Sun', urdu: 'سورج' },
      { word: 'दूध', roman: 'Doodh', meaning: 'Milk', urdu: 'دودھ' },
      { word: 'फूल', roman: 'Phool', meaning: 'Flower', urdu: 'پھول' },
      { word: 'भालू', roman: 'Bhaalu', meaning: 'Bear', urdu: 'بھالو' }
    ],
    audioExample: 'कू'
  },
  {
    id: 'h-matra-ri',
    symbol: 'ृ',
    nameHindi: 'ऋ की मात्रा ( ृ )',
    vowelBase: 'ऋ',
    soundIpa: 'ri (ऋ)',
    soundUrdu: 'ر زیر (رِ) کی آواز',
    formulaExample: 'क + ृ = कृ',
    explanationHindi: 'अक्षर के नीचे छोटा आधा गोला (c आकार) लगाया जाता है। इसका उच्चारण "रि" जैसा होता है।',
    explanationUrdu: 'حرف کے نیچے چھوٹا دائرہ، جو "رِ" (جیسے کرپا، رِشی) کی آواز دیتا ہے۔',
    explanationEnglish: 'Small semi-circle below the consonant producing the "ri" sound (e.g. Kripa, Vriksh).',
    exampleWords: [
      { word: 'कृपा', roman: 'Kripa', meaning: 'Grace / Kindness', urdu: 'فضل / کرپا' },
      { word: 'वृक्ष', roman: 'Vriksh', meaning: 'Tree', urdu: 'درخت' },
      { word: 'गृह', roman: 'Griha', meaning: 'Home', urdu: 'گھر' },
      { word: 'अमृत', roman: 'Amrit', meaning: 'Nectar of Life', urdu: 'آب حیات' }
    ],
    audioExample: 'कृ'
  },
  {
    id: 'h-matra-e',
    symbol: 'े',
    nameHindi: 'ए की मात्रा ( े )',
    vowelBase: 'ए',
    soundIpa: 'e (ए)',
    soundUrdu: 'بڑی ے / "اے" کی آواز',
    formulaExample: 'क + े = के',
    explanationHindi: 'शिरोरेखा के ऊपर एक तिरछी रेखा लगाई जाती है। इससे शुद्ध "ए" का उच्चारण होता है।',
    explanationUrdu: 'حرف کے سر پر ایک ترچھی لکیر، جس سے "اے" کی صاف آواز نکلتی ہے۔',
    explanationEnglish: 'Single slanted stroke above the top line producing the "e" sound (as in May).',
    exampleWords: [
      { word: 'सेब', roman: 'Seb', meaning: 'Apple', urdu: 'سیب' },
      { word: 'पेड़', roman: 'Ped', meaning: 'Tree', urdu: 'درخت' },
      { word: 'रेल', roman: 'Rel', meaning: 'Train', urdu: 'ریل' },
      { word: 'केला', roman: 'Kela', meaning: 'Banana', urdu: 'کیلا' }
    ],
    audioExample: 'के'
  },
  {
    id: 'h-matra-ai',
    symbol: 'ै',
    nameHindi: 'ऐ की मात्रा ( ै )',
    vowelBase: 'ऐ',
    soundIpa: 'ai (ऐ)',
    soundUrdu: '"اَے" کی دوہری آواز',
    formulaExample: 'क + ै = कै',
    explanationHindi: 'शिरोरेखा के ऊपर दो तिरछी रेखाएं लगाई जाती हैं। इससे "ऐ" (जैसे पैसा, बैल) का उच्चारण होता है।',
    explanationUrdu: 'حرف کے اوپر دو ترچھی لکیریں، جو "اَے" (جیسے پیسہ، کیمرہ) کی آواز پیدا کرتی ہیں۔',
    explanationEnglish: 'Two slanted strokes on top of the letter for the "ai" sound.',
    exampleWords: [
      { word: 'पैसा', roman: 'Paisa', meaning: 'Money', urdu: 'پیسہ' },
      { word: 'बैल', roman: 'Bail', meaning: 'Bull / Ox', urdu: 'بیل' },
      { word: 'सैनिक', roman: 'Sainik', meaning: 'Soldier', urdu: 'سپاہی' },
      { word: 'थैला', roman: 'Thaila', meaning: 'Bag', urdu: 'تھیلا' }
    ],
    audioExample: 'कै'
  },
  {
    id: 'h-matra-o',
    symbol: 'ो',
    nameHindi: 'ओ की मात्रा ( ो )',
    vowelBase: 'ओ',
    soundIpa: 'o (ओ)',
    soundUrdu: 'واؤ / "او" کی آواز',
    formulaExample: 'क + ो = को',
    explanationHindi: 'अक्षर के दाईं ओर एक डंडा और उसके ऊपर एक मात्रा। इससे "ओ" (जैसे मोर, तोता) की ध्वनि निकलती है।',
    explanationUrdu: 'ایک الف اور اوپر ایک ترچھی لکیر، جس سے "او" کی آواز بنتی ہے۔',
    explanationEnglish: 'A vertical line + one top stroke producing the pure "o" sound (as in Boat).',
    exampleWords: [
      { word: 'मोर', roman: 'Mor', meaning: 'Peacock', urdu: 'مور' },
      { word: 'तोता', roman: 'Tota', meaning: 'Parrot', urdu: 'طوطا' },
      { word: 'बोतल', roman: 'Botal', meaning: 'Bottle', urdu: 'بوتل' },
      { word: 'कोयल', roman: 'Koyal', meaning: 'Cuckoo bird', urdu: 'کوئل' }
    ],
    audioExample: 'को'
  },
  {
    id: 'h-matra-au',
    symbol: 'ौ',
    nameHindi: 'औ की मात्रा ( ौ )',
    vowelBase: 'औ',
    soundIpa: 'au (औ)',
    soundUrdu: '"اَؤ" کی آواز',
    formulaExample: 'क + ौ = कौ',
    explanationHindi: 'अक्षर के दाईं ओर एक डंडा और उसके ऊपर दो मात्राएं। इससे "औ" (जैसे औरत, पौधा) का उच्चारण होता है।',
    explanationUrdu: 'ایک الف اور اوپر دو لکیریں، جو "اَؤ" (جیسے عورت، پودا) کی آواز پیدا کرتی ہیں۔',
    explanationEnglish: 'A vertical line + two top strokes producing the diphthong "au" sound (as in Cow).',
    exampleWords: [
      { word: 'पौधा', roman: 'Paudha', meaning: 'Plant', urdu: 'پودا' },
      { word: 'औरत', roman: 'Aurat', meaning: 'Woman', urdu: 'عورت' },
      { word: 'कौआ', roman: 'Kauaa', meaning: 'Crow', urdu: 'کوا' },
      { word: 'खिलौना', roman: 'Khilauna', meaning: 'Toy', urdu: 'کھلونا' }
    ],
    audioExample: 'कौ'
  },
  {
    id: 'h-matra-am',
    symbol: 'ं',
    nameHindi: 'अनुस्वार ( ं )',
    vowelBase: 'अं',
    soundIpa: 'am / an (अं)',
    soundUrdu: 'نون غنہ / ان کی ناک سے آواز',
    formulaExample: 'क + ं = कं',
    explanationHindi: 'शिरोरेखा के ऊपर एक बिंदी लगाई जाती है। यह नासिका (नाक) से निकलने वाली ध्वनि "ं" (म्/न्) उत्पन्न करती है।',
    explanationUrdu: 'حرف کے سر پر نکتہ (بندھی)، جو ناک سے غنہ والی "م / ن" کی آواز پیدا کرتا ہے۔',
    explanationEnglish: 'Nasal dot placed above the headline for "am/an" nasal sound.',
    exampleWords: [
      { word: 'पतंग', roman: 'Patang', meaning: 'Kite', urdu: 'پتنگ' },
      { word: 'अंगूर', roman: 'Angoor', meaning: 'Grapes', urdu: 'انگور' },
      { word: 'बंदर', roman: 'Bandar', meaning: 'Monkey', urdu: 'بندر' },
      { word: 'हंस', roman: 'Hans', meaning: 'Swan', urdu: 'ہنس' }
    ],
    audioExample: 'कं'
  },
  {
    id: 'h-matra-aha',
    symbol: 'ः',
    nameHindi: 'विसर्ग ( ः )',
    vowelBase: 'अः',
    soundIpa: 'aha (अः)',
    soundUrdu: 'ہائے مخلوط / سانس والی آواز (ہ)',
    formulaExample: 'क + ः = कः',
    explanationHindi: 'अक्षर के दाईं ओर दो खड़ी बिंदियां लगाई जाती हैं। इससे हलका "ह" का सस्वर वायु उच्चारण होता है।',
    explanationUrdu: 'حرف کے آگے دو عمودی نقطے، جو ہلکی "ہ" کی سانس نما آواز دیتے ہیں۔',
    explanationEnglish: 'Two vertical dots creating an aspirated breath sound "aha".',
    exampleWords: [
      { word: 'प्रातः', roman: 'Praatah', meaning: 'Morning / Dawn', urdu: 'صبح' },
      { word: 'नमः', roman: 'Namah', meaning: 'Salutations', urdu: 'سلام / نمن' },
      { word: 'दुःख', roman: 'Duhkha', meaning: 'Sorrow / Pain', urdu: 'دکھ / تکلیف' },
      { word: 'पुनः', roman: 'Punah', meaning: 'Again', urdu: 'دوبارہ' }
    ],
    audioExample: 'कः'
  },
  {
    id: 'h-matra-anunasik',
    symbol: 'ँ',
    nameHindi: 'चन्द्रबिन्दु / अनुनासिक ( ँ )',
    vowelBase: 'अँ',
    soundIpa: 'añ (अनुनासिक)',
    soundUrdu: 'نون غنہ مع چندر بندھی',
    formulaExample: 'क + ँ = कँ',
    explanationHindi: 'शिरोरेखा के ऊपर अर्धचंद्र और बिंदी। इसका उच्चारण मुख और नासिका दोनों से मिलकर होता है।',
    explanationUrdu: 'حرف کے اوپر چاند اور نکتہ، جس سے منہ اور ناک دونوں سے مل کر غنہ والی آواز نکلتی ہے۔',
    explanationEnglish: 'Crescent + dot on top for nasalized vowel sound (e.g. Chand, Aankh).',
    exampleWords: [
      { word: 'चाँद', roman: 'Chaand', meaning: 'Moon', urdu: 'چاند' },
      { word: 'आँख', roman: 'Aankh', meaning: 'Eye', urdu: 'آنکھ' },
      { word: 'गाँव', roman: 'Gaanv', meaning: 'Village', urdu: 'گاؤں' },
      { word: 'ऊँट', roman: 'Oont', meaning: 'Camel', urdu: 'اونٹ' }
    ],
    audioExample: 'कँ'
  }
];

export const HINDI_CONSONANTS = [
  { char: 'क', name: 'Ka (क)' },
  { char: 'ख', name: 'Kha (ख)' },
  { char: 'ग', name: 'Ga (ग)' },
  { char: 'घ', name: 'Gha (घ)' },
  { char: 'च', name: 'Cha (च)' },
  { char: 'छ', name: 'Chha (छ)' },
  { char: 'ज', name: 'Ja (ज)' },
  { char: 'झ', name: 'Jha (झ)' },
  { char: 'ट', name: 'Tta (ट)' },
  { char: 'ठ', name: 'Ttha (ठ)' },
  { char: 'ड', name: 'Dda (ड)' },
  { char: 'ढ', name: 'Ddha (ढ)' },
  { char: 'ण', name: 'Nna (ण)' },
  { char: 'त', name: 'Ta (त)' },
  { char: 'थ', name: 'Tha (थ)' },
  { char: 'द', name: 'Da (द)' },
  { char: 'ध', name: 'Dha (ध)' },
  { char: 'न', name: 'Na (न)' },
  { char: 'प', name: 'Pa (प)' },
  { char: 'फ', name: 'Pha (फ)' },
  { char: 'ब', name: 'Ba (ब)' },
  { char: 'भ', name: 'Bha (भ)' },
  { char: 'म', name: 'Ma (म)' },
  { char: 'य', name: 'Ya (य)' },
  { char: 'र', name: 'Ra (र)' },
  { char: 'ल', name: 'La (ल)' },
  { char: 'व', name: 'Va (व)' },
  { char: 'श', name: 'Sha (श)' },
  { char: 'ष', name: 'Ssha (ष)' },
  { char: 'स', name: 'Sa (स)' },
  { char: 'ह', name: 'Ha (ह)' },
  { char: 'क्ष', name: 'Ksha (क्ष)' },
  { char: 'त्र', name: 'Tra (त्र)' },
  { char: 'ज्ञ', name: 'Gya (ज्ञ)' },
  { char: 'श्र', name: 'Shra (श्र)' }
];

export interface HindiBarakhadiVariant {
  signName: string;
  charCombined: string;
  romanSound: string;
  urduSound: string;
  formula: string;
}

export function generateHindiBarakhadi(consonant: string): HindiBarakhadiVariant[] {
  return [
    { signName: 'मूल (अ)', charCombined: consonant, romanSound: `${consonant}a`, urduSound: 'زبر / ا', formula: `${consonant}` },
    { signName: 'आ की मात्रा (ा)', charCombined: `${consonant}ा`, romanSound: `${consonant}aa`, urduSound: 'الف / آ', formula: `${consonant} + ा` },
    { signName: 'छोटी इ (ि)', charCombined: `${consonant}ि`, romanSound: `${consonant}i`, urduSound: 'زیر / چھوٹی ای', formula: `${consonant} + ि` },
    { signName: 'बड़ी ई (ी)', charCombined: `${consonant}ी`, romanSound: `${consonant}ee`, urduSound: 'بڑی ای', formula: `${consonant} + ी` },
    { signName: 'छोटा उ (ु)', charCombined: `${consonant}ु`, romanSound: `${consonant}u`, urduSound: 'پیش / چھوٹا او', formula: `${consonant} + ु` },
    { signName: 'बड़ा ऊ (ू)', charCombined: `${consonant}ू`, romanSound: `${consonant}oo`, urduSound: 'بڑا اوو', formula: `${consonant} + ू` },
    { signName: 'ऋ की मात्रा (ृ)', charCombined: `${consonant}ृ`, romanSound: `${consonant}ri`, urduSound: 'ر زیر (رِ)', formula: `${consonant} + ृ` },
    { signName: 'ए की मात्रा (े)', charCombined: `${consonant}े`, romanSound: `${consonant}e`, urduSound: 'بڑی ے', formula: `${consonant} + े` },
    { signName: 'ऐ की मात्रा (ै)', charCombined: `${consonant}ै`, romanSound: `${consonant}ai`, urduSound: 'اَے', formula: `${consonant} + ै` },
    { signName: 'ओ की मात्रा (ो)', charCombined: `${consonant}ो`, romanSound: `${consonant}o`, urduSound: 'واؤ / او', formula: `${consonant} + ो` },
    { signName: 'औ की मात्रा (ौ)', charCombined: `${consonant}ौ`, romanSound: `${consonant}au`, urduSound: 'اَؤ', formula: `${consonant} + ौ` },
    { signName: 'अनुस्वार (ं)', charCombined: `${consonant}ं`, romanSound: `${consonant}am`, urduSound: 'غنّہ / ان', formula: `${consonant} + ं` },
    { signName: 'विसर्ग (ः)', charCombined: `${consonant}ः`, romanSound: `${consonant}aha`, urduSound: 'اہا', formula: `${consonant} + ः` },
    { signName: 'चन्द्रबिन्दु (ँ)', charCombined: `${consonant}ँ`, romanSound: `${consonant}añ`, urduSound: 'چاند بندھی', formula: `${consonant} + ँ` }
  ];
}
