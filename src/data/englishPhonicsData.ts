export interface EnglishPhonicsFamily {
  id: string;
  category: 'short_vowels' | 'long_vowels' | 'digraphs' | 'blends' | 'vowel_teams' | 'magic_e';
  title: string;
  symbolOrPattern: string;
  ipaSound: string;
  hindiSound: string;
  urduSound: string;
  explanationEnglish: string;
  explanationHindi: string;
  explanationUrdu: string;
  ruleFormula: string;
  exampleWords: {
    word: string;
    phonetics: string;
    meaningHindi: string;
    meaningUrdu: string;
    meaningEnglish: string;
  }[];
}

export const ENGLISH_PHONICS_RULES: EnglishPhonicsFamily[] = [
  // 1. SHORT VOWEL A
  {
    id: 'ep-short-a',
    category: 'short_vowels',
    title: 'Short Vowel "A" (/æ/)',
    symbolOrPattern: 'Short A (ă)',
    ipaSound: '/æ/ (as in cat)',
    hindiSound: 'ऐ / ॅ (कैट, बैट)',
    urduSound: 'ای / زبر کے ساتھ (کیٹ، بیٹ)',
    explanationEnglish: 'Short "A" makes the /æ/ sound when followed by a consonant in a closed syllable (CVC pattern).',
    explanationHindi: 'जब अक्षर A किसी व्यंजन (Consonant) के पहले या बीच में आता है (जैसे Cat, Hat), तो इसकी आवाज़ "ऐ" या "ॅ" निकलती है।',
    explanationUrdu: 'جب حرف A کسی بند لفظ (CVC) کے درمیان آئے تو اس کی آواز ہلکی "اے / زبر" کی طرح نکلتی ہے جیسے Cat، Bat۔',
    ruleFormula: 'Consonant + A + Consonant ➔ /æ/ sound',
    exampleWords: [
      { word: 'cat', phonetics: '/kæt/', meaningHindi: 'बिल्ली', meaningUrdu: 'بلی', meaningEnglish: 'Feline pet' },
      { word: 'bat', phonetics: '/bæt/', meaningHindi: 'बल्ला / चमगादड़', meaningUrdu: 'بلا', meaningEnglish: 'Cricket bat / animal' },
      { word: 'map', phonetics: '/mæp/', meaningHindi: 'नक्शा', meaningUrdu: 'نقشہ', meaningEnglish: 'Geographical chart' },
      { word: 'van', phonetics: '/væn/', meaningHindi: 'गाड़ी', meaningUrdu: 'گاڑی', meaningEnglish: 'Motor vehicle' }
    ]
  },

  // 2. SHORT VOWEL E
  {
    id: 'ep-short-e',
    category: 'short_vowels',
    title: 'Short Vowel "E" (/e/)',
    symbolOrPattern: 'Short E (ĕ)',
    ipaSound: '/e/ (as in bed)',
    hindiSound: 'ए (बेड, पेन, रेड)',
    urduSound: 'زیر کے ساتھ ہلکی "اے" (بیڈ، پین)',
    explanationEnglish: 'Short "E" sounds like /e/ in closed syllables between consonants.',
    explanationHindi: 'जब E दो व्यंजनों के बीच में आता है तो इसका उच्चारण छोटा "ए" (जैसे Bed, Pen, Red) होता है।',
    explanationUrdu: 'جب E دو ساکن حروف کے درمیان آئے تو اس کی آواز "اے" کی طرح ہوتی ہے جیسے Bed، Red۔',
    ruleFormula: 'Consonant + E + Consonant ➔ /e/ sound',
    exampleWords: [
      { word: 'bed', phonetics: '/bed/', meaningHindi: 'बिस्तर', meaningUrdu: 'بستر', meaningEnglish: 'Sleeping furniture' },
      { word: 'pen', phonetics: '/pen/', meaningHindi: 'कलम', meaningUrdu: 'قلم', meaningEnglish: 'Writing tool' },
      { word: 'red', phonetics: '/red/', meaningHindi: 'लाल', meaningUrdu: 'سرخ', meaningEnglish: 'Red color' },
      { word: 'hen', phonetics: '/hen/', meaningHindi: 'मुर्गी', meaningUrdu: 'مرغی', meaningEnglish: 'Female bird' }
    ]
  },

  // 3. SHORT VOWEL I
  {
    id: 'ep-short-i',
    category: 'short_vowels',
    title: 'Short Vowel "I" (/ɪ/)',
    symbolOrPattern: 'Short I (ĭ)',
    ipaSound: '/ɪ/ (as in pin)',
    hindiSound: 'इ (पिन, सिट, बिग)',
    urduSound: 'معروف زیر (پِن، سِٹ)',
    explanationEnglish: 'Short "I" makes a crisp /ɪ/ sound, like in pin, tin, win.',
    explanationHindi: 'जब I व्यंजन के साथ आता है, तो छोटी "इ" (ि) की तरह पढ़ा जाता है जैसे Pin, Sit, Pig।',
    explanationUrdu: 'Short I کی آواز چھوٹی زیر کی طرح ہوتی ہے جیسے Pin، Sit۔',
    ruleFormula: 'Consonant + I + Consonant ➔ /ɪ/ sound',
    exampleWords: [
      { word: 'pin', phonetics: '/pɪn/', meaningHindi: 'पिन / आलपिन', meaningUrdu: 'پن', meaningEnglish: 'Sharp fastener' },
      { word: 'sit', phonetics: '/sɪt/', meaningHindi: 'बैठना', meaningUrdu: 'بیٹھنا', meaningEnglish: 'Take a seat' },
      { word: 'pig', phonetics: '/pɪɡ/', meaningHindi: 'सुअर', meaningUrdu: 'سور', meaningEnglish: 'Farm animal' },
      { word: 'win', phonetics: '/wɪn/', meaningHindi: 'जीतना', meaningUrdu: 'جیتنا', meaningEnglish: 'Be victorious' }
    ]
  },

  // 4. SHORT VOWEL O
  {
    id: 'ep-short-o',
    category: 'short_vowels',
    title: 'Short Vowel "O" (/ɒ/ or /ɑː/)',
    symbolOrPattern: 'Short O (ŏ)',
    ipaSound: '/ɒ/ (as in dog, hot)',
    hindiSound: 'ऑ (डॉग, हॉट, पॉट)',
    urduSound: 'کھلا واؤ / زبر (ہاٹ، ڈاگ)',
    explanationEnglish: 'Short "O" makes the open /ɒ/ sound in words like dog, hot, box.',
    explanationHindi: 'Short O का उच्चारण खुला "ऑ" होता है जैसे Hot, Dog, Box, Pot।',
    explanationUrdu: 'Short O کا تلفظ کھلا واؤ ہوتا ہے جیسے Hot، Box، Dog۔',
    ruleFormula: 'Consonant + O + Consonant ➔ /ɒ/ sound',
    exampleWords: [
      { word: 'dog', phonetics: '/dɒɡ/', meaningHindi: 'कुत्ता', meaningUrdu: 'کتا', meaningEnglish: 'Canine pet' },
      { word: 'hot', phonetics: '/hɒt/', meaningHindi: 'गर्म', meaningUrdu: 'گرم', meaningEnglish: 'High temperature' },
      { word: 'box', phonetics: '/bɒks/', meaningHindi: 'डिब्बा', meaningUrdu: 'ڈبہ', meaningEnglish: 'Container' },
      { word: 'pot', phonetics: '/pɒt/', meaningHindi: 'मटका / बर्तन', meaningUrdu: 'برتن', meaningEnglish: 'Cooking pot' }
    ]
  },

  // 5. SHORT VOWEL U
  {
    id: 'ep-short-u',
    category: 'short_vowels',
    title: 'Short Vowel "U" (/ʌ/)',
    symbolOrPattern: 'Short U (ŭ)',
    ipaSound: '/ʌ/ (as in sun, bus)',
    hindiSound: 'अ (सन, बस, कप)',
    urduSound: 'زبر والی الف آواز (سن، بس، کپ)',
    explanationEnglish: 'Short "U" sounds like /ʌ/ (an open "uh" sound) in closed syllables.',
    explanationHindi: 'Short U का उच्चारण "अ" होता है (जैसे Sun = सन, Bus = बस, Cup = कप)। इसे "यू" नहीं पढ़ा जाता।',
    explanationUrdu: 'Short U کا تلفظ "اَ" کی طرح ہوتا ہے جیسے Sun، Bus، Cup۔',
    ruleFormula: 'Consonant + U + Consonant ➔ /ʌ/ sound',
    exampleWords: [
      { word: 'sun', phonetics: '/sʌn/', meaningHindi: 'सूरज', meaningUrdu: 'سورج', meaningEnglish: 'Solar star' },
      { word: 'bus', phonetics: '/bʌs/', meaningHindi: 'बस', meaningUrdu: 'بس', meaningEnglish: 'Vehicle' },
      { word: 'cup', phonetics: '/kʌp/', meaningHindi: 'प्याला', meaningUrdu: 'پیالہ', meaningEnglish: 'Drinking cup' },
      { word: 'run', phonetics: '/rʌn/', meaningHindi: 'दौड़ना', meaningUrdu: 'دوڑنا', meaningEnglish: 'Move fast' }
    ]
  },

  // 6. MAGIC E (SILENT E) RULE
  {
    id: 'ep-magic-e',
    category: 'magic_e',
    title: 'Magic "E" / Silent "E" Rule',
    symbolOrPattern: 'Vowel + Consonant + E',
    ipaSound: 'Changes short vowel to Long Vowel sound',
    hindiSound: 'अंतिम E शांत रहता है और पहला स्वर लंबा हो जाता है',
    urduSound: 'آخری E خاموش رہتا ہے اور پہلا واؤل لمبا ہو جاتا ہے',
    explanationEnglish: 'When a word ends with "E" separated from a vowel by a consonant, the "E" is silent and the previous vowel says its own name (Long sound).',
    explanationHindi: 'जादुई नियम: जब शब्द के अंत में E आता है, तो E बोला नहीं जाता बल्कि पहले स्वर को लंबा कर देता है (उदा: Cap ➔ Cape, Pin ➔ Pine, Not ➔ Note, Tub ➔ Tube)।',
    explanationUrdu: 'جادوئی ای: جب آخر میں E آئے تو وہ بولا نہیں جاتا مگر پہلے واؤل کو لمبا کر دیتا ہے (جیسے Kit سے Kite، Hop سے Hope)۔',
    ruleFormula: 'V + C + E ➔ Long Vowel + Silent E',
    exampleWords: [
      { word: 'cake', phonetics: '/keɪk/', meaningHindi: 'केक (A का लंबा स्वर)', meaningUrdu: 'کیک', meaningEnglish: 'Sweet dessert' },
      { word: 'kite', phonetics: '/kaɪt/', meaningHindi: 'पतंग (I का लंबा स्वर)', meaningUrdu: 'پتنگ', meaningEnglish: 'Flying kite' },
      { word: 'home', phonetics: '/həʊm/', meaningHindi: 'घर (O का लंबा स्वर)', meaningUrdu: 'گھر', meaningEnglish: 'Dwelling place' },
      { word: 'cute', phonetics: '/kjuːt/', meaningHindi: 'प्यारा (U का लंबा स्वर)', meaningUrdu: 'پیارا', meaningEnglish: 'Charming' }
    ]
  },

  // 7. DIGRAPH SH & CH
  {
    id: 'ep-digraph-sh-ch',
    category: 'digraphs',
    title: 'Digraphs: SH (/ʃ/) & CH (/tʃ/)',
    symbolOrPattern: 'sh & ch',
    ipaSound: '/ʃ/ & /tʃ/',
    hindiSound: 'श (sh) और च (ch)',
    urduSound: 'شین (sh) اور چے (ch)',
    explanationEnglish: 'Two letters come together to make one distinct sound: "sh" makes /ʃ/ and "ch" makes /tʃ/.',
    explanationHindi: 'जब S और H मिलते हैं तो "श" (Ship, Fish) बनता है। जब C और H मिलते हैं तो "च" (Chair, Chin) बनता है।',
    explanationUrdu: 'SH سے "ش" اور CH سے "چ" کی آواز بنتی ہے جیسے Ship اور Chair۔',
    ruleFormula: 'S + H ➔ /ʃ/ (श/ش) | C + H ➔ /tʃ/ (च/چ)',
    exampleWords: [
      { word: 'ship', phonetics: '/ʃɪp/', meaningHindi: 'पानी का जहाज', meaningUrdu: 'بحری جہاز', meaningEnglish: 'Large boat' },
      { word: 'fish', phonetics: '/fɪʃ/', meaningHindi: 'मछली', meaningUrdu: 'مچھلی', meaningEnglish: 'Water fish' },
      { word: 'chin', phonetics: '/tʃɪn/', meaningHindi: 'ठोड़ी (चिन)', meaningUrdu: 'ٹھوڑی', meaningEnglish: 'Lower jaw' },
      { word: 'rich', phonetics: '/rɪtʃ/', meaningHindi: 'अमीर / धनवान', meaningUrdu: 'امیر', meaningEnglish: 'Wealthy' }
    ]
  },

  // 8. DIGRAPH TH & WH
  {
    id: 'ep-digraph-th-wh',
    category: 'digraphs',
    title: 'Digraphs: TH (/θ/, /ð/) & WH (/w/)',
    symbolOrPattern: 'th & wh',
    ipaSound: '/θ/, /ð/ & /w/',
    hindiSound: 'थ / द (th) और व्ह (wh)',
    urduSound: 'تھ / دال (th) اور واؤ (wh)',
    explanationEnglish: '"TH" can make an unvoiced /θ/ sound (thin, math) or voiced /ð/ sound (this, that). "WH" makes a smooth /w/ sound.',
    explanationHindi: 'TH से "थ" (Thank, Math) या "द" (This, That) बनता है। WH से प्रश्न शब्द (What, When, Where) बनते हैं।',
    explanationUrdu: 'TH سے "تھ" یا "د" کی آواز اور WH سے سوالیہ الفاظ جیسے What، When بنتے ہیں۔',
    ruleFormula: 'T + H ➔ /θ/ (थ) or /ð/ (द) | W + H ➔ /w/',
    exampleWords: [
      { word: 'this', phonetics: '/ðɪs/', meaningHindi: 'यह (द)', meaningUrdu: 'یہ', meaningEnglish: 'Specific near item' },
      { word: 'math', phonetics: '/mæθ/', meaningHindi: 'गणित (थ)', meaningUrdu: 'حساب / ریاضی', meaningEnglish: 'Mathematics' },
      { word: 'what', phonetics: '/wɒt/', meaningHindi: 'क्या', meaningUrdu: 'کیا', meaningEnglish: 'Question word' },
      { word: 'when', phonetics: '/wen/', meaningHindi: 'कब', meaningUrdu: 'کب', meaningEnglish: 'At what time' }
    ]
  },

  // 9. BLENDS (L-Blends & R-Blends)
  {
    id: 'ep-blends',
    category: 'blends',
    title: 'Consonant Blends (BL, CL, FL, BR, CR, DR, TR, ST)',
    symbolOrPattern: 'Initial & Final Blends',
    ipaSound: 'Two consonant sounds blended together smoothly',
    hindiSound: 'संयुक्त व्यंजन (ब्ल, क्ल, ड्र, ट्र, स्ट)',
    urduSound: 'ملی جلی ساکن آوازیں (بل، کل، ٹر، سٹ)',
    explanationEnglish: 'In blends, both letters keep their sounds but are spoken closely together.',
    explanationHindi: 'ब्लेंड्स में दोनों अक्षरों की आवाज़ जल्दी से मिलकर बोली जाती है जैसे BL (ब्लू), TR (ट्री), ST (स्टार)।',
    explanationUrdu: 'بلینڈز میں دونوں حروف کی آوازیں مل کر بولی جاتی ہیں جیسے Star، Tree، Blue۔',
    ruleFormula: 'C1 + C2 ➔ Blended Phonic Unit',
    exampleWords: [
      { word: 'blue', phonetics: '/bluː/', meaningHindi: 'नीला (BL blend)', meaningUrdu: 'نیلا', meaningEnglish: 'Blue color' },
      { word: 'tree', phonetics: '/triː/', meaningHindi: 'पेड़ (TR blend)', meaningUrdu: 'درخت', meaningEnglish: 'Plant' },
      { word: 'star', phonetics: '/stɑːr/', meaningHindi: 'तारा (ST blend)', meaningUrdu: 'ستارہ', meaningEnglish: 'Celestial star' },
      { word: 'frog', phonetics: '/frɒɡ/', meaningHindi: 'मेंढक (FR blend)', meaningUrdu: 'مینڈک', meaningEnglish: 'Amphibian' }
    ]
  },

  // 10. VOWEL TEAMS (EE, EA, OO, AI, OA)
  {
    id: 'ep-vowel-teams',
    category: 'vowel_teams',
    title: 'Vowel Teams (EE, EA, OO, AI, OA)',
    symbolOrPattern: 'Double Vowels / Teams',
    ipaSound: 'Two vowels make one long sound',
    hindiSound: 'ई (ee/ea), ऊ (oo), ए (ai), ओ (oa)',
    urduSound: 'لمبی آوازیں (ee، oo، oa)',
    explanationEnglish: '"When two vowels go walking, the first one does the talking!" - they combine to make a single long sound.',
    explanationHindi: 'जब दो स्वर एक साथ आते हैं (जैसे EE, EA, OO, AI, OA) तो वे एक लंबी स्पष्ट ध्वनि बनाते हैं (उदा. Seed, Rain, Boat, Moon)।',
    explanationUrdu: 'جب دو واؤل ساتھ آئیں تو وہ ایک مضبوط آواز بناتے ہیں جیسے Rain، Boat، Moon۔',
    ruleFormula: 'V1 + V2 ➔ Single Long Vowel Sound',
    exampleWords: [
      { word: 'rain', phonetics: '/reɪn/', meaningHindi: 'बारिश (AI team)', meaningUrdu: 'بارش', meaningEnglish: 'Precipitation' },
      { word: 'boat', phonetics: '/bəʊt/', meaningHindi: 'नाव (OA team)', meaningUrdu: 'کشتی', meaningEnglish: 'Water craft' },
      { word: 'moon', phonetics: '/muːn/', meaningHindi: 'चाँद (OO sound)', meaningUrdu: 'چاند', meaningEnglish: 'Night moon' },
      { word: 'tree', phonetics: '/triː/', meaningHindi: 'पेड़ (EE team)', meaningUrdu: 'درخت', meaningEnglish: 'Tree' }
    ]
  }
];

// 26 English Consonants & Key Blends for the Phonics Matrix (Barakhadi Grid equivalent)
export const ENGLISH_CONSONANTS_LIST = [
  'B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M',
  'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z',
  'SH', 'CH', 'TH', 'BL', 'CL', 'FL', 'GR', 'TR', 'ST'
];

export interface PhonicsMatrixRowItem {
  vowel: string;
  combination: string;
  ipaSound: string;
  hindiSound: string;
  urduSound: string;
  exampleWord: string;
}

export function generateEnglishPhonicsRow(consonant: string): PhonicsMatrixRowItem[] {
  const c = consonant.toLowerCase();
  const cUpper = consonant.toUpperCase();

  return [
    {
      vowel: 'Short A (ă)',
      combination: `${cUpper}a`,
      ipaSound: `/${c}æ/`,
      hindiSound: `${c} + ऐ`,
      urduSound: `${c} + زبر`,
      exampleWord: c === 'b' ? 'bat' : c === 'c' ? 'cat' : c === 'm' ? 'mat' : `${c}at`
    },
    {
      vowel: 'Short E (ĕ)',
      combination: `${cUpper}e`,
      ipaSound: `/${c}e/`,
      hindiSound: `${c} + ए`,
      urduSound: `${c} + زیر`,
      exampleWord: c === 'b' ? 'bed' : c === 'p' ? 'pen' : c === 'r' ? 'red' : `${c}et`
    },
    {
      vowel: 'Short I (ĭ)',
      combination: `${cUpper}i`,
      ipaSound: `/${c}ɪ/`,
      hindiSound: `${c} + इ`,
      urduSound: `${c} + معروف زیر`,
      exampleWord: c === 'p' ? 'pin' : c === 's' ? 'sit' : c === 'b' ? 'big' : `${c}it`
    },
    {
      vowel: 'Short O (ŏ)',
      combination: `${cUpper}o`,
      ipaSound: `/${c}ɒ/`,
      hindiSound: `${c} + ऑ`,
      urduSound: `${c} + واؤ`,
      exampleWord: c === 'd' ? 'dog' : c === 'h' ? 'hot' : c === 'b' ? 'box' : `${c}ot`
    },
    {
      vowel: 'Short U (ŭ)',
      combination: `${cUpper}u`,
      ipaSound: `/${c}ʌ/`,
      hindiSound: `${c} + अ`,
      urduSound: `${c} + زبر`,
      exampleWord: c === 's' ? 'sun' : c === 'b' ? 'bus' : c === 'c' ? 'cup' : `${c}ut`
    },
    {
      vowel: 'Long A (ay)',
      combination: `${cUpper}a_e`,
      ipaSound: `/${c}eɪ/`,
      hindiSound: `${c} + ए (लंबा)`,
      urduSound: `${c} + لمبی اے`,
      exampleWord: c === 'c' ? 'cake' : c === 'm' ? 'make' : c === 'g' ? 'game' : `${c}ake`
    },
    {
      vowel: 'Long E (ee)',
      combination: `${cUpper}ee`,
      ipaSound: `/${c}iː/`,
      hindiSound: `${c} + ई (लंबी)`,
      urduSound: `${c} + لمبی ای`,
      exampleWord: c === 's' ? 'see' : c === 'f' ? 'feet' : c === 't' ? 'tree' : `${c}ee`
    },
    {
      vowel: 'Long I (eye)',
      combination: `${cUpper}i_e`,
      ipaSound: `/${c}aɪ/`,
      hindiSound: `${c} + आइ`,
      urduSound: `${c} + آئی`,
      exampleWord: c === 'k' ? 'kite' : c === 'b' ? 'bike' : c === 't' ? 'time' : `${c}ite`
    },
    {
      vowel: 'Long O (oh)',
      combination: `${cUpper}o_e`,
      ipaSound: `/${c}əʊ/`,
      hindiSound: `${c} + ओ (लंबा)`,
      urduSound: `${c} + لمبا او`,
      exampleWord: c === 'h' ? 'home' : c === 'r' ? 'rose' : c === 'b' ? 'bone' : `${c}one`
    },
    {
      vowel: 'Long U (oo/you)',
      combination: `${cUpper}u_e`,
      ipaSound: `/${c}juː/`,
      hindiSound: `${c} + यू`,
      urduSound: `${c} + یو`,
      exampleWord: c === 'c' ? 'cute' : c === 't' ? 'tune' : c === 'm' ? 'mule' : `${c}ute`
    },
    {
      vowel: 'OO (Moon)',
      combination: `${cUpper}oo`,
      ipaSound: `/${c}uː/`,
      hindiSound: `${c} + ऊ`,
      urduSound: `${c} + پیش واؤ`,
      exampleWord: c === 'm' ? 'moon' : c === 'b' ? 'book' : c === 'f' ? 'food' : `${c}ool`
    },
    {
      vowel: 'AR Sound',
      combination: `${cUpper}ar`,
      ipaSound: `/${c}ɑːr/`,
      hindiSound: `${c} + आर`,
      urduSound: `${c} + ار`,
      exampleWord: c === 's' ? 'star' : c === 'p' ? 'park' : c === 'c' ? 'car' : `${c}ar`
    }
  ];
}
