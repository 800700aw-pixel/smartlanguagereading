import { ReadingWord } from '../types';

// Helper to auto-breakdown devanagari characters into phonetic units
function decomposeMarathiWord(word: string): string[] {
  // Regex to match Devanagari base consonant/vowel + combining marks
  const matches = word.match(/[\u0900-\u097F][\u093E-\u094D\u0901-\u0903\u0945-\u0949]?/g);
  return matches && matches.length > 0 ? matches : Array.from(word);
}

// 1. 100 2-Letter Marathi Words (२ अक्षरी शब्द)
const RAW_MARATHI_2_LETTER_WORDS = [
  'घर', 'कर', 'वर', 'तर', 'जर', 'पर', 'भर', 'मर', 'सर', 'नर',
  'कप', 'नळ', 'जळ', 'फळ', 'वळ', 'बळ', 'दळ', 'तळ', 'मळ', 'खळ',
  'रस', 'बस', 'दस', 'नस', 'हस', 'उस', 'खत', 'छत', 'मत', 'सत',
  'पत', 'हात', 'सात', 'बात', 'जात', 'खात', 'भात', 'रात', 'कात', 'काठ',
  'काम', 'नाम', 'दाम', 'राम', 'शाम', 'ठाम', 'जाम', 'धाम', 'आम', 'काच',
  'कान', 'मान', 'रान', 'पान', 'तान', 'वान', 'छान', 'ज्ञान', 'बान', 'धान',
  'काल', 'लाल', 'बाल', 'गाल', 'हाल', 'ढाल', 'चाल', 'दाल', 'माल', 'पाल',
  'आग', 'वाघ', 'ढग', 'मग', 'जग', 'नग', 'झाड', 'लाड', 'झाक', 'नाक',
  'ताक', 'हाक', 'काक', 'पीक', 'नीट', 'वीट', 'पाठ', 'ओठ', 'मूळ', 'वेळ',
  'खेळ', 'मेळ', 'शेत', 'रेघ', 'मेघ', 'देव', 'पेव', 'नाव', 'घाव', 'भाव'
];

// Meaning & transliteration lookup for high-frequency 2-letter words
const MARATHI_2_LETTER_DETAILS: Record<string, { roman: string; meaning: string; urdu: string }> = {
  'घर': { roman: 'Ghar', meaning: 'Home / House', urdu: 'گھر' },
  'कर': { roman: 'Kar', meaning: 'Do / Hand', urdu: 'کر / ہاتھ' },
  'वर': { roman: 'Var', meaning: 'Above / Groom', urdu: 'اوپر' },
  'तर': { roman: 'Tar', meaning: 'Then / So', urdu: 'تو / پھر' },
  'जर': { roman: 'Jar', meaning: 'If', urdu: 'اگر' },
  'पर': { roman: 'Par', meaning: 'Feather / Foreign', urdu: 'پر / پرایا' },
  'भर': { roman: 'Bhar', meaning: 'Fill / Full', urdu: 'بھر' },
  'मर': { roman: 'Mar', meaning: 'Die', urdu: 'مر' },
  'सर': { roman: 'Sar', meaning: 'Master / Head', urdu: 'سر' },
  'नर': { roman: 'Nar', meaning: 'Man / Male', urdu: 'مرد / نر' },
  'कप': { roman: 'Kap', meaning: 'Cup', urdu: 'کپ' },
  'नळ': { roman: 'Nal', meaning: 'Water Tap', urdu: 'نل' },
  'जळ': { roman: 'Jal', meaning: 'Burn / Water', urdu: 'جل' },
  'फळ': { roman: 'Phal', meaning: 'Fruit', urdu: 'پھل' },
  'वळ': { roman: 'Val', meaning: 'Turn / Bend', urdu: 'مڑ' },
  'बळ': { roman: 'Bal', meaning: 'Strength / Power', urdu: 'طاقت / بل' },
  'दळ': { roman: 'Dal', meaning: 'Grind grain', urdu: 'دلنا / پیسنا' },
  'तळ': { roman: 'Tal', meaning: 'Bottom / Fry', urdu: 'تلوہ / تلنا' },
  'मळ': { roman: 'Mal', meaning: 'Dirt / Rub', urdu: 'میل / ملنا' },
  'खळ': { roman: 'Khal', meaning: 'Mortar / Wicked', urdu: 'کھل' },
  'रस': { roman: 'Ras', meaning: 'Juice', urdu: 'رس / شربت' },
  'बस': { roman: 'Bas', meaning: 'Sit / Bus', urdu: 'بیٹھ / بس' },
  'दस': { roman: 'Das', meaning: 'Ten (10)', urdu: 'دس' },
  'नस': { roman: 'Nas', meaning: 'Vein', urdu: 'نس / رگ' },
  'हस': { roman: 'Has', meaning: 'Smile / Laugh', urdu: 'ہنس' },
  'उस': { roman: 'Oos', meaning: 'Sugarcane', urdu: 'گنا' },
  'खत': { roman: 'Khat', meaning: 'Fertilizer / Letter', urdu: 'کھاد / خط' },
  'छत': { roman: 'Chhat', meaning: 'Roof / Ceiling', urdu: 'چھت' },
  'मत': { roman: 'Mat', meaning: 'Vote / Opinion', urdu: 'رائے / ووٹ' },
  'सत': { roman: 'Sat', meaning: 'Essence / Truth', urdu: 'ست / سچائی' },
  'पत': { roman: 'Pat', meaning: 'Reputation / Honor', urdu: 'عزت / ساکھ' },
  'हात': { roman: 'Haat', meaning: 'Hand', urdu: 'ہاتھ' },
  'सात': { roman: 'Saat', meaning: 'Seven (7)', urdu: 'سات' },
  'बात': { roman: 'Baat', meaning: 'News / Matter', urdu: 'بات / خبر' },
  'जात': { roman: 'Jaat', meaning: 'Caste / Going', urdu: 'ذات / جانا' },
  'खात': { roman: 'Khaat', meaning: 'Eating', urdu: 'کھاتے ہوئے' },
  'भात': { roman: 'Bhaat', meaning: 'Cooked Rice', urdu: 'پکا چاول' },
  'रात': { roman: 'Raat', meaning: 'Night', urdu: 'رات' },
  'कात': { roman: 'Kaat', meaning: 'Catechu / Cut', urdu: 'کتھ / کاٹ' },
  'काठ': { roman: 'Kaath', meaning: 'Bank / Edge / Shore', urdu: 'کنارہ' },
  'काम': { roman: 'Kaam', meaning: 'Work / Task', urdu: 'کام' },
  'नाम': { roman: 'Naam', meaning: 'Name', urdu: 'نام' },
  'दाम': { roman: 'Daam', meaning: 'Price / Money', urdu: 'قیمت / دام' },
  'राम': { roman: 'Raam', meaning: 'Ram / Divine', urdu: 'رام' },
  'शाम': { roman: 'Shaam', meaning: 'Evening', urdu: 'شام' },
  'ठाम': { roman: 'Thaam', meaning: 'Firm / Resolute', urdu: 'پکا / مضبوط' },
  'जाम': { roman: 'Jaam', meaning: 'Tight / Guava', urdu: 'جام / امرود' },
  'धाम': { roman: 'Dhaam', meaning: 'Sacred Abode', urdu: 'مقدس مقام' },
  'आम': { roman: 'Aam', meaning: 'Mango / Us', urdu: 'عام / آم' },
  'काच': { roman: 'Kaach', meaning: 'Glass', urdu: 'شیشہ / کانچ' },
  'कान': { roman: 'Kaan', meaning: 'Ear', urdu: 'کان' },
  'मान': { roman: 'Maan', meaning: 'Neck / Respect', urdu: 'گردن / عزت' },
  'रान': { roman: 'Raan', meaning: 'Forest / Field', urdu: 'جنگل / کھیت' },
  'पान': { roman: 'Paan', meaning: 'Leaf / Betel leaf', urdu: 'پتہ / پان' },
  'तान': { roman: 'Taan', meaning: 'Musical tone / Tension', urdu: 'تان / سر' },
  'वान': { roman: 'Vaan', meaning: 'Color / Complexion', urdu: 'رنگ روپ' },
  'छान': { roman: 'Chhaan', meaning: 'Nice / Beautiful', urdu: 'عمدہ / اچھا' },
  'ज्ञान': { roman: 'Gyaan / Dnyan', meaning: 'Knowledge / Wisdom', urdu: 'علم / گیان' },
  'बान': { roman: 'Baan', meaning: 'Habit / Nature', urdu: 'عادت' },
  'धान': { roman: 'Dhaan', meaning: 'Paddy grain', urdu: 'دھان / اناج' },
  'काल': { roman: 'Kaal', meaning: 'Yesterday / Time', urdu: 'کل / گزرا وقت' },
  'लाल': { roman: 'Laal', meaning: 'Red Color', urdu: 'سرخ / لال' },
  'बाल': { roman: 'Baal', meaning: 'Child / Hair', urdu: 'بچہ / بال' },
  'गाल': { roman: 'Gaal', meaning: 'Cheek', urdu: 'گال' },
  'हाल': { roman: 'Haal', meaning: 'Condition / Plight', urdu: 'حال / حالت' },
  'ढाल': { roman: 'Dhaal', meaning: 'Shield', urdu: 'ڈھال' },
  'चाल': { roman: 'Chaal', meaning: 'Move / Walk', urdu: 'چال / رفتار' },
  'दाल': { roman: 'Daal', meaning: 'Lentils', urdu: 'دال' },
  'माल': { roman: 'Maal', meaning: 'Goods / Material', urdu: 'سامان / مال' },
  'पाल': { roman: 'Paal', meaning: 'House Gecko / Tent', urdu: 'چھپکلی / پال' },
  'आग': { roman: 'Aag', meaning: 'Fire', urdu: 'آگ' },
  'वाघ': { roman: 'Vaagh', meaning: 'Tiger', urdu: 'شیر / باگھ' },
  'ढग': { roman: 'Dhag', meaning: 'Cloud', urdu: 'بادل' },
  'मग': { roman: 'Mag', meaning: 'Then / After that', urdu: 'پھر' },
  'जग': { roman: 'Jag', meaning: 'World / Live', urdu: 'دنیا / جینا' },
  'नग': { roman: 'Nag', meaning: 'Gem / Item', urdu: 'نگینہ / عدد' },
  'झाड': { roman: 'Jhaad', meaning: 'Tree', urdu: 'درخت' },
  'लाड': { roman: 'Laad', meaning: 'Pampering / Affection', urdu: 'لاڈ / پیار' },
  'झाक': { roman: 'Jhaak', meaning: 'Cover', urdu: 'ڈھانپنا' },
  'नाक': { roman: 'Naak', meaning: 'Nose', urdu: 'ناک' },
  'ताक': { roman: 'Taak', meaning: 'Buttermilk', urdu: 'چھاچھ / مٹھا' },
  'हाक': { roman: 'Haak', meaning: 'Call / Shout', urdu: 'آواز دینا / پکار' },
  'काक': { roman: 'Kaak', meaning: 'Crow', urdu: 'کوا' },
  'पीक': { roman: 'Peek', meaning: 'Harvest / Crop', urdu: 'فصل' },
  'नीट': { roman: 'Neet', meaning: 'Neat / Proper', urdu: 'صاف / ٹھیک' },
  'वीट': { roman: 'Veet', meaning: 'Brick / Weariness', urdu: 'اینٹ' },
  'पाठ': { roman: 'Paath', meaning: 'Lesson / Back', urdu: 'سبق / پیٹھ' },
  'ओठ': { roman: 'Oth', meaning: 'Lips', urdu: 'ہونٹ' },
  'मूळ': { roman: 'Mool', meaning: 'Root / Origin', urdu: 'جڑ / اصل' },
  'वेळ': { roman: 'Vel', meaning: 'Time', urdu: 'وقت' },
  'खेळ': { roman: 'Khel', meaning: 'Play / Game', urdu: 'کھیل' },
  'मेळ': { roman: 'Mel', meaning: 'Harmony / Match', urdu: 'میل جول' },
  'शेत': { roman: 'Shet', meaning: 'Farm / Field', urdu: 'کھیت' },
  'रेघ': { roman: 'Regh', meaning: 'Line / Stroke', urdu: 'لکیر' },
  'मेघ': { roman: 'Megh', meaning: 'Rain Cloud', urdu: 'بادل / گھٹا' },
  'देव': { roman: 'Dev', meaning: 'Divine / God', urdu: 'دیوتا / بھگوان' },
  'पेव': { roman: 'Pev', meaning: 'Grain storage pit', urdu: 'اناج کا گڑھا' },
  'नाव': { roman: 'Naav', meaning: 'Name / Boat', urdu: 'نام / کشتی' },
  'घाव': { roman: 'Ghaav', meaning: 'Wound / Blow', urdu: 'زخم / چوٹ' },
  'भाव': { roman: 'Bhaav', meaning: 'Emotion / Price', urdu: 'جذبہ / بھاؤ' }
};

export const MARATHI_2_LETTER_WORDS: ReadingWord[] = RAW_MARATHI_2_LETTER_WORDS.map((w, idx) => {
  const details = MARATHI_2_LETTER_DETAILS[w] || {
    roman: w,
    meaning: 'Marathi Word',
    urdu: w
  };
  const parts = decomposeMarathiWord(w);
  return {
    id: `mw-2-${idx + 1}-${w}`,
    language: 'marathi',
    stage: 'do_hurufi',
    native: w,
    roman: details.roman,
    englishMeaning: details.meaning,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 2. 100 3-Letter Marathi Words (३ अक्षरी शब्द)
const RAW_MARATHI_3_LETTER_WORDS = [
  'कमळ', 'कलम', 'गगन', 'मदन', 'नमन', 'चमन', 'पवन', 'हसन', 'वचन', 'भजन',
  'जतन', 'रतन', 'वतन', 'सहन', 'गहन', 'दहन', 'कडक', 'सडक', 'धडक', 'भडक',
  'अमर', 'समर', 'नजर', 'शहर', 'लहर', 'पहर', 'कहर', 'झहर', 'असर', 'मगर',
  'नगर', 'जिगर', 'पसर', 'बदल', 'गझल', 'अचल', 'महल', 'चहल', 'फळबळ', 'जळफळ',
  'गरम', 'नरम', 'करम', 'शर्म', 'धर्म', 'कर्म', 'मर्म', 'कापूस', 'माणूस', 'जासूस',
  'कागद', 'दगड', 'पकड', 'साखळ', 'साखर', 'काजळ', 'बाझार', 'आकार', 'प्रकार', 'विकार',
  'विचार', 'सत्कार', 'उपकार', 'अपकार', 'सुधार', 'आधार', 'उघडा', 'कपडा', 'तुकडा', 'मुकुट',
  'सैलप', 'पावसा', 'दिवस', 'मानस', 'साहस', 'तराजू', 'जहाज', 'समाज', 'इलाज', 'अवजार',
  'बाजार', 'हजार', 'मजूर', 'खजूर', 'हुजूर', 'अंगूर', 'बादशहा', 'समज', 'उमज', 'गरज',
  'सुरज', 'धीरज', 'नीरज', 'सरोज', 'मनोज', 'गाजर', 'हाजर', 'ताजर', 'सुराख', 'पोशाख'
];

export const MARATHI_3_LETTER_WORDS: ReadingWord[] = RAW_MARATHI_3_LETTER_WORDS.map((w, idx) => {
  const parts = decomposeMarathiWord(w);
  return {
    id: `mw-3-${idx + 1}-${w}`,
    language: 'marathi',
    stage: 'teen_hurufi',
    native: w,
    roman: w,
    englishMeaning: `Marathi 3-letter word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 3. 100 4-Letter Marathi Words (४ अक्षरी शब्द)
const RAW_MARATHI_4_LETTER_WORDS = [
  'अजगर', 'अनअनस', 'कसरती', 'सरबत', 'गढवत', 'झटपट', 'पटपट', 'भरभर', 'सरसर', 'करकर',
  'खटपट', 'गडबड', 'धडपड', 'चडफड', 'बुडबुड', 'खळखळ', 'मळमळ', 'तळमळ', 'जळजळ', 'सळसळ',
  'दळणवळण', 'गणपती', 'छत्रपती', 'राष्ट्रपती', 'उपपती', 'परमेश्वर', 'राजवाडा', 'चित्रपट', 'वर्तमान', 'अपमान',
  'अभिमान', 'स्वाभिमान', 'अनुमान', 'आसमान', 'जयजयकार', 'नमस्कार', 'चमत्कार', 'पुरस्कार', 'तिरस्कार', 'संस्कार',
  'कारखाना', 'दवाखाना', 'टपालखाते', 'राजधानी', 'परदेशी', 'स्वदेशी', 'अमरदीप', 'कुलदीपक', 'नागपूर', 'सोलापूर',
  'कोल्हापूर', 'पूरवठा', 'साठवणूक', 'वळणदार', 'खबरदार', 'वजनदार', 'जबाबदार', 'अंमलदार', 'रुबाबदार', 'चमकदार',
  'समजदार', 'इमानदार', 'अवलंबून', 'विचारवंत', 'गुणवंत', 'बलवंत', 'श्रीमंत', 'हणमंत', 'अंगणवाडी', 'बेलभंडार',
  'जयसिंगपूर', 'रामेश्वर', 'सोमेश्वर', 'महादेव', 'वासुदेव', 'सहदेव', 'नामदेव', 'ज्ञानदेव', 'सुखदेव', 'गुरुकुल',
  'सांस्कृतिक', 'प्राकृतिक', 'रासायनिक', 'पारंपरिक', 'आध्यात्मिक', 'अध्यापन', 'स्वाध्याय', 'मनोरंजन', 'अभिवादन', 'प्रतिज्ञा',
  'उपयोगिता', 'कार्यशाळा', 'प्रयोगशाळा', 'नाट्यशाळा', 'धर्मशाळा', 'ग्रंथालय', 'मंत्रालय', 'विद्यालय', 'महाविद्यालय', 'वाचनालय'
];

export const MARATHI_4_LETTER_WORDS: ReadingWord[] = RAW_MARATHI_4_LETTER_WORDS.map((w, idx) => {
  const parts = decomposeMarathiWord(w);
  return {
    id: `mw-4-${idx + 1}-${w}`,
    language: 'marathi',
    stage: 'char_hurufi',
    native: w,
    roman: w,
    englishMeaning: `Marathi 4-letter compound word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});
