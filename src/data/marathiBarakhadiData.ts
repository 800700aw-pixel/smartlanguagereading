export interface MarathiMatraInfo {
  id: string;
  symbol: string; // e.g. "ा"
  nameMarathi: string; // e.g. "काना (ा)"
  vowelBase: string; // e.g. "आ"
  soundIpa: string; // e.g. "aa"
  soundUrdu: string; // e.g. "آ / ا کی آواز"
  formulaExample: string; // e.g. "क + ा = का"
  explanationMarathi: string;
  explanationUrdu: string;
  explanationEnglish: string;
  exampleWords: { word: string; roman: string; meaning: string; urdu: string }[];
  audioExample: string;
}

export const MARATHI_MATRAS: MarathiMatraInfo[] = [
  {
    id: 'm-matra-a',
    symbol: 'अ',
    nameMarathi: 'अ (मूळ अक्षर / मात्रा नाही)',
    vowelBase: 'अ',
    soundIpa: 'a (अ)',
    soundUrdu: 'زبر / ا کی بنیادی آواز',
    formulaExample: 'क् + अ = क',
    explanationMarathi: 'प्रत्येक व्यंजनात मूळ स्वर "अ" मिसळलेला असतो. याला कोणतेही वेगळे चिन्ह नसते.',
    explanationUrdu: 'ہر بنیادی حرف میں "ا" کی آواز شامل ہوتی ہے، اس کی کوئی الگ علامت نہیں ہوتی۔',
    explanationEnglish: 'Default inherent short "a" vowel present in all consonants.',
    exampleWords: [
      { word: 'घर', roman: 'Ghar', meaning: 'Home', urdu: 'گھر' },
      { word: 'कप', roman: 'Kap', meaning: 'Cup', urdu: 'کپ' },
      { word: 'कमळ', roman: 'Kamal', meaning: 'Lotus', urdu: 'کنول' },
      { word: 'बस', roman: 'Bas', meaning: 'Bus / Sit', urdu: 'بس' }
    ],
    audioExample: 'क'
  },
  {
    id: 'm-matra-aa',
    symbol: 'ा',
    nameMarathi: 'काना ( ा )',
    vowelBase: 'आ',
    soundIpa: 'aa (आ)',
    soundUrdu: 'الف مد / آ کی لمبی آواز',
    formulaExample: 'क + ा = का',
    explanationMarathi: 'अक्षराच्या उजव्या बाजूला एक उभी दांडी जोडली जाते. यामुळे "आ" असा लांबट उच्चार होतो.',
    explanationUrdu: 'حرف کے دائیں جانب الف کی طرح ایک سیدھی لکیر جوڑی جاتی ہے، جس سے "آ" کی آواز نکلتی ہے۔',
    explanationEnglish: 'A vertical line added to the right of consonant, producing a long "aa" sound.',
    exampleWords: [
      { word: 'हात', roman: 'Haat', meaning: 'Hand', urdu: 'ہاتھ' },
      { word: 'कान', roman: 'Kaan', meaning: 'Ear', urdu: 'کان' },
      { word: 'पान', roman: 'Paan', meaning: 'Leaf', urdu: 'پتہ' },
      { word: 'झाड', roman: 'Jhaad', meaning: 'Tree', urdu: 'درخت' }
    ],
    audioExample: 'का'
  },
  {
    id: 'm-matra-i',
    symbol: 'ि',
    nameMarathi: 'पहिली वेलांटी / ऱ्हस्व वेलांटी ( ि )',
    vowelBase: 'इ',
    soundIpa: 'i (इ - लहान)',
    soundUrdu: 'زیر / چھوٹی ای کی آواز',
    formulaExample: 'क + ि = कि',
    explanationMarathi: 'अक्षराच्या डाव्या बाजूने उभी दांडी काढून वरून अक्षराकडे वळविली जाते. यामुळे "इ" असा लहान व जलद उच्चार होतो.',
    explanationUrdu: 'حرف کے بائیں طرف سے اوپر کی جانب مڑنے والی علامت، جو زیر یا چھوٹی "اِ" کی تیز آواز پیدا کرتی ہے۔',
    explanationEnglish: 'Short "i" vowel sign placed on the left side of the letter with a top hook.',
    exampleWords: [
      { word: 'किरण', roman: 'Kiran', meaning: 'Ray of Light', urdu: 'کرن' },
      { word: 'दिवस', roman: 'Divas', meaning: 'Day', urdu: 'دن' },
      { word: 'मित्र', roman: 'Mitra', meaning: 'Friend', urdu: 'دوست' },
      { word: 'विचार', roman: 'Vichaar', meaning: 'Thought', urdu: 'سوچ / خیال' }
    ],
    audioExample: 'कि'
  },
  {
    id: 'm-matra-ee',
    symbol: 'ी',
    nameMarathi: 'दुसरी वेलांटी / दीर्घ वेलांटी ( ी )',
    vowelBase: 'ई',
    soundIpa: 'ee (ई - लांब)',
    soundUrdu: 'بڑی ای / معروف ای کی لمبی آواز',
    formulaExample: 'क + ी = की',
    explanationMarathi: 'अक्षराच्या उजव्या बाजूने उभी दांडी काढून वरून डावीकडे वळविली जाते. यामुळे "ई" असा लांब उच्चार होतो.',
    explanationUrdu: 'حرف کے دائیں طرف سے اوپر مڑنے والی علامت، جو لمبی "ای" (دیگھ) آواز دیتی ہے۔',
    explanationEnglish: 'Long "ee" vowel sign placed on the right side of the consonant.',
    exampleWords: [
      { word: 'पीक', roman: 'Peek', meaning: 'Crop', urdu: 'فصل' },
      { word: 'नीट', roman: 'Neet', meaning: 'Proper / Neat', urdu: 'صاف ستھرا' },
      { word: 'पाणी', roman: 'Paani', meaning: 'Water', urdu: 'پانی' },
      { word: 'श्रीमंत', roman: 'Shreemant', meaning: 'Rich / Wealthy', urdu: 'امیر' }
    ],
    audioExample: 'की'
  },
  {
    id: 'm-matra-u',
    symbol: 'ु',
    nameMarathi: 'पहिला उकार / ऱ्हस्व उकार ( ु )',
    vowelBase: 'उ',
    soundIpa: 'u (उ - लहान)',
    soundUrdu: 'پیش / چھوٹا ا پیش کی آواز',
    formulaExample: 'क + ु = कु',
    explanationMarathi: 'अक्षराच्या खाली डावीकडे वळविलेली गाठ. यामुळे "उ" असा लहान व हलका उच्चार होतो.',
    explanationUrdu: 'حرف کے نیچے بائیں جانب مڑی ہوئی علامت (پیش جیسی مختصر "اُ" آواز)۔',
    explanationEnglish: 'Short "u" vowel sign hooked towards left beneath the letter.',
    exampleWords: [
      { word: 'तुकडा', roman: 'Tukada', meaning: 'Piece', urdu: 'ٹکڑا' },
      { word: 'सुधार', roman: 'Sudhaar', meaning: 'Improvement', urdu: 'سدھار' },
      { word: 'मुकुट', roman: 'Mukut', meaning: 'Crown', urdu: 'تاج' },
      { word: 'मजूर', roman: 'Majoor', meaning: 'Laborer', urdu: 'مزدور' }
    ],
    audioExample: 'कु'
  },
  {
    id: 'm-matra-oo',
    symbol: 'ू',
    nameMarathi: 'दुसरा उकार / दीर्घ उकार ( ू )',
    vowelBase: 'ऊ',
    soundIpa: 'oo (ऊ - लांब)',
    soundUrdu: 'واؤ مجہول / لمبی "اوو" کی آواز',
    formulaExample: 'क + ू = कू',
    explanationMarathi: 'अक्षराच्या खाली उजवीकडे वळविलेली गाठ/रेघ. यामुळे "ऊ" असा लांबट उच्चार होतो.',
    explanationUrdu: 'حرف کے نیچے دائیں جانب کھینچی گئی علامت (لمبی "اوو" آواز)۔',
    explanationEnglish: 'Long "oo" vowel sign swept towards right beneath the letter.',
    exampleWords: [
      { word: 'कापूस', roman: 'Kaapoos', meaning: 'Cotton', urdu: 'کپاس' },
      { word: 'माणूस', roman: 'Maanoos', meaning: 'Human / Man', urdu: 'انسان' },
      { word: 'जासूस', roman: 'Jaasoos', meaning: 'Spy / Detective', urdu: 'جاسوس' },
      { word: 'खजूर', roman: 'Khajoor', meaning: 'Date fruit', urdu: 'کھجور' }
    ],
    audioExample: 'कू'
  },
  {
    id: 'm-matra-e',
    symbol: 'े',
    nameMarathi: 'एक मात्रा ( े )',
    vowelBase: 'ए',
    soundIpa: 'e (ए)',
    soundUrdu: 'بڑی ے / "اے" کی آواز',
    formulaExample: 'क + े = के',
    explanationMarathi: 'अक्षराच्या डोक्यावर (शिरोरेषेवर) एक तिरपी रेघ दिली जाते. यामुळे "ए" चा उच्चार होतो.',
    explanationUrdu: 'حرف کے سر پر ایک ترچھی لکیر، جس سے "اے" کی صاف آواز بنتی ہے۔',
    explanationEnglish: 'Single slanted stroke placed on top of the letter for "e" sound (as in Play).',
    exampleWords: [
      { word: 'खेळ', roman: 'Khel', meaning: 'Game / Play', urdu: 'کھیل' },
      { word: 'शेत', roman: 'Shet', meaning: 'Farm / Field', urdu: 'کھیت' },
      { word: 'मेघ', roman: 'Megh', meaning: 'Cloud', urdu: 'بادل' },
      { word: 'देव', roman: 'Dev', meaning: 'God / Divine', urdu: 'دیوتا' }
    ],
    audioExample: 'के'
  },
  {
    id: 'm-matra-ai',
    symbol: 'ै',
    nameMarathi: 'दोन मात्रे ( ै )',
    vowelBase: 'ऐ',
    soundIpa: 'ai (ऐ)',
    soundUrdu: '"اَے" کی دوہری آواز',
    formulaExample: 'क + ै = कै',
    explanationMarathi: 'अक्षराच्या डोक्यावर दोन तिरप्या रेघा दिल्या जातात. यामुळे "ऐ" (आई) असा उच्चार होतो.',
    explanationUrdu: 'حرف کے اوپر دو ترچھی لکیریں، جو "اَے" (جیسے پیسہ، کیلاش) کی آواز پیدا کرتی ہیں۔',
    explanationEnglish: 'Two slanted strokes on top of the letter for diphthong "ai" sound.',
    exampleWords: [
      { word: 'सैलप', roman: 'Sailap', meaning: 'Looseness', urdu: 'ڈھیلا پن' },
      { word: 'कैलास', roman: 'Kailas', meaning: 'Mount Kailash', urdu: 'کیلاش' },
      { word: 'पैसे', roman: 'Paise', meaning: 'Money', urdu: 'پیسے' },
      { word: 'बैल', roman: 'Bail', meaning: 'Bullock / Ox', urdu: 'بیل' }
    ],
    audioExample: 'कै'
  },
  {
    id: 'm-matra-o',
    symbol: 'ो',
    nameMarathi: 'एक काना एक मात्रा ( ो )',
    vowelBase: 'ओ',
    soundIpa: 'o (ओ)',
    soundUrdu: 'واؤ مجہول / "او" کی آواز',
    formulaExample: 'क + ो = को',
    explanationMarathi: 'अक्षराच्या बाजूला एक काना (उभी रेघ) आणि डोक्यावर एक मात्रा दिली जाते. यामुळे "ओ" चा उच्चार होतो.',
    explanationUrdu: 'ایک الف (کانا) اور اوپر ایک ترچھی لکیر (ماترا)، جس سے "او" کی آواز بنتی ہے۔',
    explanationEnglish: 'A vertical bar + single top stroke producing the pure "o" sound (as in Go).',
    exampleWords: [
      { word: 'ओठ', roman: 'Oth', meaning: 'Lips', urdu: 'ہونٹ' },
      { word: 'पोशाख', roman: 'Poshaakh', meaning: 'Dress / Attire', urdu: 'لباس / پوشاک' },
      { word: 'सरोज', roman: 'Saroj', meaning: 'Lotus', urdu: 'کنول' },
      { word: 'सोलापूर', roman: 'Solapur', meaning: 'Solapur City', urdu: 'سولاپور' }
    ],
    audioExample: 'को'
  },
  {
    id: 'm-matra-au',
    symbol: 'ौ',
    nameMarathi: 'एक काना दोन मात्रे ( ौ )',
    vowelBase: 'औ',
    soundIpa: 'au (औ)',
    soundUrdu: '"اَؤ" کی آواز',
    formulaExample: 'क + ौ = कौ',
    explanationMarathi: 'अक्षराच्या बाजूला एक काना आणि डोक्यावर दोन मात्रे दिली जातात. यामुळे "औ" असा उच्चार होतो.',
    explanationUrdu: 'ایک کانا اور اوپر دو لکیریں، جو "اَؤ" (جیسے عورت، اوزار) کی آواز پیدا کرتی ہیں۔',
    explanationEnglish: 'A vertical bar + two top strokes producing the diphthong "au" sound (as in Cow).',
    exampleWords: [
      { word: 'अवजार', roman: 'Avjaar / Auzar', meaning: 'Tool', urdu: 'اوزار' },
      { word: 'औषध', roman: 'Aushadh', meaning: 'Medicine', urdu: 'دوا' },
      { word: 'कौतुक', roman: 'Kautuk', meaning: 'Appreciation', urdu: 'تعریف' },
      { word: 'गौतम', roman: 'Gautam', meaning: 'Gautam', urdu: 'گوتم' }
    ],
    audioExample: 'कौ'
  },
  {
    id: 'm-matra-am',
    symbol: 'ं',
    nameMarathi: 'अनुस्वार ( ं )',
    vowelBase: 'अं',
    soundIpa: 'am / an (अं)',
    soundUrdu: 'نون غنہ / ان کی ناک سے نکلنے والی آواز',
    formulaExample: 'क + ं = कं',
    explanationMarathi: 'अक्षराच्या डोक्यावर एक भरीव गोल टिंब दिला जातो. यामुळे नासिकातून (नाकातून) उच्चार होतो.',
    explanationUrdu: 'حرف کے سر پر نکتہ (بندھی)، جو ناک سے غنہ والی "م / ن" کی آواز پیدا کرتا ہے۔',
    explanationEnglish: 'Nasal dot above the letter giving "am/an" nasal vibration sound.',
    exampleWords: [
      { word: 'अंगूर', roman: 'Angoor', meaning: 'Grapes', urdu: 'انگور' },
      { word: 'अंगणवाडी', roman: 'Anganwadi', meaning: 'Pre-school center', urdu: 'آنگن واڑی' },
      { word: 'गणपती', roman: 'Ganapati', meaning: 'Lord Ganesha', urdu: 'گنپتی' },
      { word: 'श्रीमंत', roman: 'Shreemant', meaning: 'Rich', urdu: 'شریمنت' }
    ],
    audioExample: 'कं'
  },
  {
    id: 'm-matra-aha',
    symbol: 'ः',
    nameMarathi: 'विसर्ग ( ः )',
    vowelBase: 'अः',
    soundIpa: 'aha (अः)',
    soundUrdu: 'چھوٹی ہائے کی سانس والی آواز (ہ)',
    formulaExample: 'क + ः = कः',
    explanationMarathi: 'अक्षराच्या उजव्या बाजूला दोन उभी टिंबे दिली जातात. यामुळे हलका "ह" असा हवेचा आवाज येतो.',
    explanationUrdu: 'حرف کے آگے دو عمودی نقطے، جو ہلکی "ہ" کی سانس نما آواز دیتے ہیں۔',
    explanationEnglish: 'Two vertical dots to the right creating an aspirated breath sound "aha".',
    exampleWords: [
      { word: 'स्वतः', roman: 'Svatah', meaning: 'By Oneself', urdu: 'خود' },
      { word: 'दुःख', roman: 'Duhkha', meaning: 'Sorrow / Pain', urdu: 'غم / تکلیف' },
      { word: 'नमः', roman: 'Namah', meaning: 'Salutations', urdu: 'نمن' },
      { word: 'उषःकाल', roman: 'Ushahkaal', meaning: 'Dawn', urdu: 'صبح صادق' }
    ],
    audioExample: 'कः'
  },
  {
    id: 'm-matra-candra-a',
    symbol: 'ॅ',
    nameMarathi: 'ॲ ची मात्रा / चंद्र ( ॅ ) [चवदाखडी]',
    vowelBase: 'ॲ',
    soundIpa: 'æ (कॅ)',
    soundUrdu: 'انگریزی کی "اے" آواز (جیسے Cat, Bat)',
    formulaExample: 'क + ॅ = कॅ',
    explanationMarathi: 'इंग्रजी शब्दांतील "a" च्या उच्चारासाठी अक्षरावर अर्धचंद्र काढला जातो.',
    explanationUrdu: 'انگریزی الفاظ کے لیے "اے" کا تلفظ (جیسے کیمرہ، کیپ)۔',
    explanationEnglish: 'Crescent symbol for English short "a" sound (e.g. Cat, Cap).',
    exampleWords: [
      { word: 'कॅप', roman: 'Cap', meaning: 'Cap', urdu: 'کیپ' },
      { word: 'बॅट', roman: 'Bat', meaning: 'Cricket Bat', urdu: 'بیٹ' },
      { word: 'कॅमेरा', roman: 'Camera', meaning: 'Camera', urdu: 'کیمرا' },
      { word: 'फॅन', roman: 'Fan', meaning: 'Fan', urdu: 'پنکھا' }
    ],
    audioExample: 'कॅ'
  },
  {
    id: 'm-matra-candra-o',
    symbol: 'ॉ',
    nameMarathi: 'ऑ ची मात्रा / काना चंद्र ( ॉ ) [चवदाखडी]',
    vowelBase: 'ऑ',
    soundIpa: 'ɒ (कॉ)',
    soundUrdu: 'انگریزی کی "او" آواز (جیسے Ball, Call)',
    formulaExample: 'क + ॉ = कॉ',
    explanationMarathi: 'इंग्रजी शब्दांतील "o/aw" च्या उच्चारासाठी काना देऊन त्यावर अर्धचंद्र काढला जातो.',
    explanationUrdu: 'انگریزی الفاظ کے لیے "او" کا تلفظ (جیسے کال، کافی)۔',
    explanationEnglish: 'Vertical bar + crescent for English open "o" sound (e.g. Ball, Call).',
    exampleWords: [
      { word: 'कॉल', roman: 'Call', meaning: 'Phone Call', urdu: 'کال' },
      { word: 'बॉल', roman: 'Ball', meaning: 'Ball', urdu: 'گیند' },
      { word: 'डॉक्टर', roman: 'Doctor', meaning: 'Doctor', urdu: 'ڈاکٹر' },
      { word: 'हॉल', roman: 'Hall', meaning: 'Hall', urdu: 'ہال' }
    ],
    audioExample: 'कॉ'
  }
];

export const MARATHI_CONSONANTS = [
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
  { char: 'ळ', name: 'Lla (ळ)' },
  { char: 'क्ष', name: 'Ksha (क्ष)' },
  { char: 'ज्ञ', name: 'Dnya (ज्ञ)' }
];

export interface BarakhadiVariant {
  signName: string;
  charCombined: string;
  romanSound: string;
  urduSound: string;
  formula: string;
}

export function generateMarathiBarakhadi(consonant: string): BarakhadiVariant[] {
  return [
    { signName: 'मूळ (अ)', charCombined: consonant, romanSound: `${consonant}a`, urduSound: 'زبر / ا', formula: `${consonant}` },
    { signName: 'काना (ा)', charCombined: `${consonant}ा`, romanSound: `${consonant}aa`, urduSound: 'الف / آ', formula: `${consonant} + ा` },
    { signName: '१ली वेलांटी (ि)', charCombined: `${consonant}ि`, romanSound: `${consonant}i`, urduSound: 'زیر / چھوٹی ای', formula: `${consonant} + ि` },
    { signName: '२री वेलांटी (ी)', charCombined: `${consonant}ी`, romanSound: `${consonant}ee`, urduSound: 'بڑی ای', formula: `${consonant} + ी` },
    { signName: '१ला उकार (ु)', charCombined: `${consonant}ु`, romanSound: `${consonant}u`, urduSound: 'پیش / چھوٹا او', formula: `${consonant} + ु` },
    { signName: '२रा उकार (ू)', charCombined: `${consonant}ू`, romanSound: `${consonant}oo`, urduSound: 'بڑا اوو', formula: `${consonant} + ू` },
    { signName: '१ मात्रा (े)', charCombined: `${consonant}े`, romanSound: `${consonant}e`, urduSound: 'بڑی ے', formula: `${consonant} + े` },
    { signName: '२ मात्रे (ै)', charCombined: `${consonant}ै`, romanSound: `${consonant}ai`, urduSound: 'اَے', formula: `${consonant} + ै` },
    { signName: 'काना-मात्रा (ो)', charCombined: `${consonant}ो`, romanSound: `${consonant}o`, urduSound: 'واؤ / او', formula: `${consonant} + ो` },
    { signName: 'काना-२ मात्रे (ौ)', charCombined: `${consonant}ौ`, romanSound: `${consonant}au`, urduSound: 'اَؤ', formula: `${consonant} + ौ` },
    { signName: 'अनुस्वार (ं)', charCombined: `${consonant}ं`, romanSound: `${consonant}am`, urduSound: 'غنّہ / ان', formula: `${consonant} + ं` },
    { signName: 'विसर्ग (ः)', charCombined: `${consonant}ः`, romanSound: `${consonant}aha`, urduSound: 'اہا', formula: `${consonant} + ः` },
    { signName: 'चन्द्र ॲ (ॅ)', charCombined: `${consonant}ॅ`, romanSound: `${consonant}æ`, urduSound: 'اے (Cat)', formula: `${consonant} + ॅ` },
    { signName: 'चन्द्र ऑ (ॉ)', charCombined: `${consonant}ॉ`, romanSound: `${consonant}ɒ`, urduSound: 'او (Call)', formula: `${consonant} + ॉ` }
  ];
}
