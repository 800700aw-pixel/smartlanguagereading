import { ReadingWord } from '../types';

// Helper to decompose English word into phonemes / letters
function decomposeEnglishWord(word: string): string[] {
  return Array.from(word);
}

// 1. 100 2-Letter English Words
export const RAW_ENGLISH_2_LETTER_WORDS = [
  'am', 'an', 'as', 'at', 'if', 'in', 'is', 'it', 'of', 'on',
  'or', 'ox', 'up', 'us', 'be', 'he', 'me', 'we', 'do', 'go',
  'no', 'so', 'to', 'by', 'my', 'hi', 'oh', 'ah', 'ha', 'ax',
  'ex', 'id', 'ad', 'pi', 'ma', 'pa', 'mu', 're', 'ti', 'la',
  'fa', 'so', 'yo', 'em', 'en', 'al', 'el', 'lo', 'ho', 'ya',
  'ye', 'um', 'uh', 'eh', 'ay', 'oy', 'ow', 'wo', 'ab', 'ba',
  'da', 'de', 'gi', 'ka', 'ki', 'li', 'mi', 'na', 'ne', 'nu',
  'od', 'oe', 'om', 'op', 'os', 'ow', 'oy', 'pe', 'po', 'qi',
  'sh', 'si', 'ta', 'te', 'un', 'ut', 'xi', 'xu', 'za', 'zo',
  'bo', 'co', 'ed', 'ef', 'er', 'et', 'jo', 'mo', 're', 'ut'
];

const ENGLISH_2_LETTER_DETAILS: Record<string, { meaning: string; hindi: string; urdu: string }> = {
  'am': { meaning: 'Present tense of be (I am)', hindi: 'हूँ', urdu: 'ہوں' },
  'an': { meaning: 'Indefinite article before vowels', hindi: 'एक', urdu: 'ایک' },
  'as': { meaning: 'To the same degree / while', hindi: 'जैसे / के रूप में', urdu: 'جیسے' },
  'at': { meaning: 'Expressing location or time', hindi: 'पर / में', urdu: 'پر' },
  'if': { meaning: 'Supposing that / condition', hindi: 'यदि / अगर', urdu: 'اگر' },
  'in': { meaning: 'Inside a location or container', hindi: 'अंदर / में', urdu: 'میں / اندر' },
  'is': { meaning: 'Present tense singular (He is)', hindi: 'है', urdu: 'ہے' },
  'it': { meaning: 'Referring to a thing or animal', hindi: 'यह / वह', urdu: 'یہ' },
  'of': { meaning: 'Belonging to / relating to', hindi: 'का / की / के', urdu: 'کا / کی' },
  'on': { meaning: 'Physically in contact with surface', hindi: 'पर / ऊपर', urdu: 'پر / اوپر' },
  'or': { meaning: 'Linking alternatives', hindi: 'या / अथवा', urdu: 'یا' },
  'ox': { meaning: 'A domesticated bovine animal', hindi: 'बैल', urdu: 'بیل' },
  'up': { meaning: 'Towards a higher position', hindi: 'ऊपर', urdu: 'اوپر' },
  'us': { meaning: 'Objective case of we', hindi: 'हमें / हमको', urdu: 'ہمیں' },
  'be': { meaning: 'Exist or live', hindi: 'होना / रहना', urdu: 'ہونا' },
  'he': { meaning: 'Male pronoun', hindi: 'वह (पुरुष)', urdu: 'وہ (مرد)' },
  'me': { meaning: 'Objective case of I', hindi: 'मुझे', urdu: 'مجھے' },
  'we': { meaning: 'Plural first-person pronoun', hindi: 'हम / हम सब', urdu: 'ہم' },
  'do': { meaning: 'Perform an action', hindi: 'करना', urdu: 'کرنا' },
  'go': { meaning: 'Move from one place to another', hindi: 'जाना', urdu: 'جانا' },
  'no': { meaning: 'Not any / negative reply', hindi: 'नहीं / न', urdu: 'نہیں' },
  'so': { meaning: 'To such a great extent / therefore', hindi: 'तो / इसलिए', urdu: 'تو / اس لئے' },
  'to': { meaning: 'In the direction of', hindi: 'को / की तरफ', urdu: 'کو / طرف' },
  'by': { meaning: 'Near / through the agency of', hindi: 'द्वारा / पास', urdu: 'کے ذریعے / پاس' },
  'my': { meaning: 'Belonging to me', hindi: 'मेरा / मेरी', urdu: 'میرا / میری' },
  'hi': { meaning: 'Casual friendly greeting', hindi: 'नमस्ते / हैलो', urdu: 'سلام / ہیلو' },
  'oh': { meaning: 'Exclamation of surprise', hindi: 'अरे / ओह', urdu: 'اوہ / ارے' },
  'ah': { meaning: 'Exclamation of realization', hindi: 'आह', urdu: 'آہ' },
  'ha': { meaning: 'Exclamation of laughter', hindi: 'हा (हँसी)', urdu: 'ہا' },
  'ax': { meaning: 'Cutting tool with blade', hindi: 'कुल्हाड़ी', urdu: 'لہاڑی' }
};

export const ENGLISH_2_LETTER_WORDS: ReadingWord[] = RAW_ENGLISH_2_LETTER_WORDS.map((w, idx) => {
  const details = ENGLISH_2_LETTER_DETAILS[w];
  const parts = decomposeEnglishWord(w);
  return {
    id: `ew-2-${idx + 1}-${w}`,
    language: 'english',
    stage: 'do_hurufi',
    native: w,
    roman: w,
    englishMeaning: details ? details.meaning : `English 2-letter word (${w})`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 2. 100 3-Letter English Words (CVC & Essential Sight Words)
export const RAW_ENGLISH_3_LETTER_WORDS = [
  'cat', 'bat', 'rat', 'mat', 'hat', 'fat', 'sat', 'cap', 'map', 'tap',
  'nap', 'pan', 'fan', 'man', 'van', 'can', 'ran', 'bag', 'tag', 'rag',
  'bed', 'red', 'fed', 'led', 'net', 'pet', 'set', 'wet', 'jet', 'let',
  'get', 'hen', 'men', 'pen', 'ten', 'den', 'pin', 'bin', 'tin', 'win',
  'fin', 'sin', 'sit', 'fit', 'hit', 'kit', 'lit', 'pit', 'pig', 'dig',
  'fig', 'big', 'wig', 'zip', 'lip', 'tip', 'sip', 'dip', 'rip', 'dog',
  'log', 'fog', 'hog', 'jog', 'cot', 'hot', 'lot', 'not', 'pot', 'dot',
  'box', 'fox', 'sun', 'run', 'gun', 'fun', 'bun', 'nut', 'cut', 'hut',
  'but', 'bus', 'cup', 'pup', 'tub', 'rub', 'mud', 'bug', 'hug', 'jug',
  'mug', 'rug', 'cow', 'boy', 'toy', 'joy', 'key', 'sky', 'fly', 'dry'
];

const ENGLISH_3_LETTER_DETAILS: Record<string, { meaning: string; hindi: string; urdu: string }> = {
  'cat': { meaning: 'Feline pet animal', hindi: 'बिल्ली', urdu: 'بلی' },
  'bat': { meaning: 'Flying mammal or cricket bat', hindi: 'बल्ला / चमगादड़', urdu: 'بلا / چمگادڑ' },
  'rat': { meaning: 'Rodent animal', hindi: 'चूहा', urdu: 'چوہا' },
  'mat': { meaning: 'Floor covering', hindi: 'चटाई', urdu: 'چٹائی' },
  'hat': { meaning: 'Head covering accessory', hindi: 'टोपी', urdu: 'ٹوپی' },
  'fan': { meaning: 'Air cooling device', hindi: 'पंखा', urdu: 'پنکھا' },
  'man': { meaning: 'Adult human male', hindi: 'पुरुष / आदमी', urdu: 'آدمی' },
  'van': { meaning: 'Medium motor vehicle', hindi: 'गाड़ी / वैन', urdu: 'گاڑی' },
  'pan': { meaning: 'Shallow cooking vessel', hindi: 'तवा / कड़ाही', urdu: 'پین / برتن' },
  'can': { meaning: 'Able to / metal tin container', hindi: 'सकना / डिब्बा', urdu: 'سکنا / ڈبہ' },
  'bed': { meaning: 'Furniture for sleeping', hindi: 'बिस्तर / पलंग', urdu: 'بستر' },
  'red': { meaning: 'Color of blood or ruby', hindi: 'लाल रंग', urdu: 'سرخ رنگ' },
  'net': { meaning: 'Mesh fabric for catching', hindi: 'जाल', urdu: 'جال' },
  'pet': { meaning: 'Tame animal kept for company', hindi: 'पालतू जानवर', urdu: 'پالتو جانور' },
  'pen': { meaning: 'Writing instrument with ink', hindi: 'कलम / पेन', urdu: 'قلم' },
  'ten': { meaning: 'Number after nine (10)', hindi: 'दस (१०)', urdu: 'دس' },
  'hen': { meaning: 'Female domestic fowl', hindi: 'मुर्गी', urdu: 'مرغی' },
  'pin': { meaning: 'Small slender fastener', hindi: 'पिन / आलपिन', urdu: 'پن' },
  'bin': { meaning: 'Container for waste', hindi: 'कूड़ेदान', urdu: 'کوڑے دان' },
  'win': { meaning: 'Be victorious in contest', hindi: 'जीतना', urdu: 'جیتنا' },
  'sit': { meaning: 'Rest on a seat', hindi: 'बैठना', urdu: 'بیٹھنا' },
  'hit': { meaning: 'Strike forcefully', hindi: 'मारना / चोट', urdu: 'مارنا' },
  'pig': { meaning: 'Farm animal with snout', hindi: 'सुअर', urdu: 'سور' },
  'big': { meaning: 'Of large size or extent', hindi: 'बड़ा', urdu: 'بڑا' },
  'lip': { meaning: 'Fleshy edges of mouth', hindi: 'होंठ', urdu: 'ہونٹ' },
  'dog': { meaning: 'Loyal pet animal', hindi: 'कुत्ता', urdu: 'کتا' },
  'hot': { meaning: 'Having high temperature', hindi: 'गर्म', urdu: 'گرم' },
  'pot': { meaning: 'Rounded vessel for cooking/plants', hindi: 'बर्तन / मटका', urdu: 'برتن' },
  'box': { meaning: 'Container with flat sides', hindi: 'डिब्बा / बक्सा', urdu: 'ڈبہ' },
  'fox': { meaning: 'Clever wild canine animal', hindi: 'लोमड़ी', urdu: 'لومڑی' },
  'sun': { meaning: 'Bright star at center of solar system', hindi: 'सूरज', urdu: 'سورج' },
  'run': { meaning: 'Move swiftly on foot', hindi: 'दौड़ना', urdu: 'دوڑنا' },
  'nut': { meaning: 'Hard-shelled edible seed', hindi: 'अखरोट / दाना', urdu: 'خشک میوہ' },
  'cup': { meaning: 'Small bowl-shaped drinking vessel', hindi: 'प्याला / कप', urdu: 'پیالہ' },
  'tub': { meaning: 'Wide open container for water', hindi: 'टब / कुंड', urdu: 'ٹب' },
  'bus': { meaning: 'Large public transport vehicle', hindi: 'बस', urdu: 'بس' },
  'cow': { meaning: 'Domestic bovine providing milk', hindi: 'गाय', urdu: 'گائے' },
  'boy': { meaning: 'Young male child', hindi: 'लड़का', urdu: 'لڑکا' },
  'toy': { meaning: 'Object for children to play with', hindi: 'खिलौना', urdu: 'کھلونا' },
  'key': { meaning: 'Device for opening locks', hindi: 'चाबी', urdu: 'چابی' },
  'sky': { meaning: 'Upper atmosphere seen from earth', hindi: 'आसमान / आकाश', urdu: 'آسمان' }
};

export const ENGLISH_3_LETTER_WORDS: ReadingWord[] = RAW_ENGLISH_3_LETTER_WORDS.map((w, idx) => {
  const details = ENGLISH_3_LETTER_DETAILS[w];
  const parts = decomposeEnglishWord(w);
  return {
    id: `ew-3-${idx + 1}-${w}`,
    language: 'english',
    stage: 'teen_hurufi',
    native: w,
    roman: w,
    englishMeaning: details ? details.meaning : `English 3-letter word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});

// 3. 100 4-Letter English Words (Blends, Digraphs, Magic E, Compounds)
export const RAW_ENGLISH_4_LETTER_WORDS = [
  'book', 'look', 'cook', 'took', 'moon', 'soon', 'noon', 'food', 'rain', 'main',
  'pain', 'star', 'park', 'dark', 'bark', 'mark', 'frog', 'flag', 'drum', 'swim',
  'milk', 'bird', 'girl', 'fish', 'dish', 'wish', 'ship', 'shop', 'chin', 'chat',
  'rich', 'much', 'such', 'math', 'bath', 'path', 'with', 'king', 'ring', 'sing',
  'wing', 'duck', 'lock', 'rock', 'sock', 'tree', 'free', 'feet', 'meet', 'seed',
  'beef', 'boat', 'goat', 'coat', 'road', 'soap', 'blue', 'glue', 'true', 'game',
  'name', 'same', 'tame', 'cake', 'bake', 'make', 'take', 'lake', 'like', 'bike',
  'hike', 'ride', 'hide', 'side', 'time', 'kite', 'bite', 'home', 'bone', 'cone',
  'rope', 'nose', 'rose', 'cute', 'mute', 'tune', 'mule', 'tube', 'snow', 'blow',
  'glow', 'grow', 'jump', 'play', 'stay', 'walk', 'talk', 'hand', 'sand', 'land'
];

const ENGLISH_4_LETTER_DETAILS: Record<string, { meaning: string; hindi: string; urdu: string }> = {
  'book': { meaning: 'Written or printed work of pages', hindi: 'किताब / पुस्तक', urdu: 'کتاب' },
  'look': { meaning: 'Direct one\'s gaze toward', hindi: 'देखना', urdu: 'دیکھنا' },
  'cook': { meaning: 'Prepare food with heat', hindi: 'पकाना / रसोइया', urdu: 'پکانا' },
  'moon': { meaning: 'Natural satellite of Earth', hindi: 'चाँद / चंद्रमा', urdu: 'چاند' },
  'food': { meaning: 'Nutritious substance eaten', hindi: 'भोजन / खाना', urdu: 'کھانا' },
  'rain': { meaning: 'Water falling from clouds', hindi: 'बारिश / वर्षा', urdu: 'بارش' },
  'star': { meaning: 'Luminous celestial point in sky', hindi: 'तारा / सितारा', urdu: 'ستارہ' },
  'park': { meaning: 'Public garden or recreation ground', hindi: 'बगीचा / पार्क', urdu: 'پارک' },
  'drum': { meaning: 'Percussion musical instrument', hindi: 'ढोल / ड्रम', urdu: 'ڈھول' },
  'swim': { meaning: 'Propel oneself through water', hindi: 'तैरना', urdu: 'تیرنا' },
  'milk': { meaning: 'White liquid from mammals', hindi: 'दूध', urdu: 'دودھ' },
  'bird': { meaning: 'Feathered warm-blooded animal', hindi: 'पक्षी / चिड़िया', urdu: 'پرندہ' },
  'girl': { meaning: 'Female child', hindi: 'लड़की / बालिका', urdu: 'لڑکی' },
  'fish': { meaning: 'Aquatic gill-bearing animal', hindi: 'मछली', urdu: 'مچھلی' },
  'dish': { meaning: 'Shallow container or food item', hindi: 'थाली / व्यंजन', urdu: 'برتن / کھانا' },
  'wish': { meaning: 'Desire or hope for something', hindi: 'इच्छा / तमन्ना', urdu: 'خواہش' },
  'ship': { meaning: 'Large seafaring vessel', hindi: 'जहाज / जलपोत', urdu: 'بحری جہاز' },
  'shop': { meaning: 'Retail store for buying goods', hindi: 'दुकान', urdu: 'دکان' },
  'king': { meaning: 'Male sovereign ruler', hindi: 'राजा / बादशाह', urdu: 'بادشاہ' },
  'ring': { meaning: 'Circular band worn on finger', hindi: 'अंगूठी / छल्ला', urdu: 'انگوٹھی' },
  'sing': { meaning: 'Make musical sounds with voice', hindi: 'गाना गाना', urdu: 'گانا' },
  'wing': { meaning: 'Organ used for flying', hindi: 'पंख', urdu: 'پر / بازو' },
  'duck': { meaning: 'Waterbird with flat beak', hindi: 'बत्तख', urdu: 'بطخ' },
  'lock': { meaning: 'Device for securing doors', hindi: 'ताला', urdu: 'تالا' },
  'tree': { meaning: 'Woody perennial plant', hindi: 'पेड़ / वृक्ष', urdu: 'درخت' },
  'free': { meaning: 'Not under control or without cost', hindi: 'मुक्त / आज़ाद', urdu: 'آزاد / مفت' },
  'feet': { meaning: 'Plural of foot', hindi: 'पैर / कदम', urdu: 'پاؤں' },
  'boat': { meaning: 'Small vessel for water travel', hindi: 'नाव / किश्ती', urdu: 'کشتی' },
  'goat': { meaning: 'Domestic horned mammal', hindi: 'बकरी', urdu: 'بکری' },
  'road': { meaning: 'Wide way for vehicles and travel', hindi: 'सड़क / रास्ता', urdu: 'سڑک' },
  'blue': { meaning: 'Color of clear sky and ocean', hindi: 'नीला रंग', urdu: 'نیلا رنگ' },
  'game': { meaning: 'Activity played for entertainment', hindi: 'खेल', urdu: 'کھیل' },
  'name': { meaning: 'Word by which person/thing is known', hindi: 'नाम', urdu: 'نام' },
  'cake': { meaning: 'Sweet baked dessert', hindi: 'केक', urdu: 'کیک' },
  'make': { meaning: 'Form by combining parts / create', hindi: 'बनाना', urdu: 'بنانا' },
  'lake': { meaning: 'Large body of water surrounded by land', hindi: 'झील', urdu: 'جھیل' },
  'home': { meaning: 'Place where one lives permanently', hindi: 'घर / आशियाना', urdu: 'گھر' },
  'rose': { meaning: 'Fragrant flowering shrub', hindi: 'गुलाब का फूल', urdu: 'گلاب' },
  'snow': { meaning: 'Atmospheric water frozen into crystals', hindi: 'बर्फ', urdu: 'برف' },
  'play': { meaning: 'Engage in activity for enjoyment', hindi: 'खेलना', urdu: 'کھیلنا' },
  'walk': { meaning: 'Move at a regular pace on foot', hindi: 'चलना / टहलना', urdu: 'چلنا' },
  'hand': { meaning: 'End part of person\'s arm', hindi: 'हाथ', urdu: 'ہاتھ' }
};

export const ENGLISH_4_LETTER_WORDS: ReadingWord[] = RAW_ENGLISH_4_LETTER_WORDS.map((w, idx) => {
  const details = ENGLISH_4_LETTER_DETAILS[w];
  const parts = decomposeEnglishWord(w);
  return {
    id: `ew-4-${idx + 1}-${w}`,
    language: 'english',
    stage: 'char_hurufi',
    native: w,
    roman: w,
    englishMeaning: details ? details.meaning : `English 4-letter phonics word: ${w}`,
    breakdown: parts,
    breakdownRoman: parts.map((p) => p)
  };
});
