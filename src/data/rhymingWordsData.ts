import { LanguageId } from '../types';

export interface RhymingWordItem {
  word: string;
  family: string;
  phoneticHint: string;
  meaningHindi?: string;
  meaningUrdu?: string;
  meaningMarathi?: string;
  emoji?: string;
}

export interface RhymingFamilyGroup {
  id: string;
  language: LanguageId;
  familyPattern: string;
  targetWord: RhymingWordItem;
  rhymingWords: RhymingWordItem[];
  distractors: RhymingWordItem[]; // Words that do not rhyme
}

export const RHYMING_DATA: Record<LanguageId, RhymingFamilyGroup[]> = {
  english: [
    {
      id: 'en-at',
      language: 'english',
      familyPattern: '-at family',
      targetWord: { word: 'CAT', family: '-at', phoneticHint: '/kæt/', meaningHindi: 'बिल्ली', meaningUrdu: 'بلی', meaningMarathi: 'मांजर', emoji: '🐱' },
      rhymingWords: [
        { word: 'BAT', family: '-at', phoneticHint: '/bæt/', meaningHindi: 'बल्ला / चमगादड़', meaningUrdu: 'بلّا', meaningMarathi: 'बॅट', emoji: '🏏' },
        { word: 'HAT', family: '-at', phoneticHint: '/hæt/', meaningHindi: 'टोपी', meaningUrdu: 'ٹوپی', meaningMarathi: 'टोपी', emoji: '🎩' },
        { word: 'MAT', family: '-at', phoneticHint: '/mæt/', meaningHindi: 'चटाई', meaningUrdu: 'چٹائی', meaningMarathi: 'चटई', emoji: '🧘' },
        { word: 'RAT', family: '-at', phoneticHint: '/ræt/', meaningHindi: 'चूहा', meaningUrdu: 'چوہا', meaningMarathi: 'उंदीर', emoji: '🐀' },
      ],
      distractors: [
        { word: 'DOG', family: '-og', phoneticHint: '/dɒɡ/', meaningHindi: 'कुत्ता', emoji: '🐶' },
        { word: 'SUN', family: '-un', phoneticHint: '/sʌn/', meaningHindi: 'सूरज', emoji: '☀️' },
        { word: 'PEN', family: '-en', phoneticHint: '/pɛn/', meaningHindi: 'कलम', emoji: '🖊️' },
        { word: 'CUP', family: '-up', phoneticHint: '/kʌp/', meaningHindi: 'कप', emoji: '☕' },
      ],
    },
    {
      id: 'en-an',
      language: 'english',
      familyPattern: '-an family',
      targetWord: { word: 'FAN', family: '-an', phoneticHint: '/fæn/', meaningHindi: 'पंखा', meaningUrdu: 'پنکھا', meaningMarathi: 'पंखा', emoji: '🪭' },
      rhymingWords: [
        { word: 'PAN', family: '-an', phoneticHint: '/pæn/', meaningHindi: 'तवा / कड़ाही', meaningUrdu: 'پین', meaningMarathi: 'तवा', emoji: '🍳' },
        { word: 'MAN', family: '-an', phoneticHint: '/mæn/', meaningHindi: 'आदमी', meaningUrdu: 'آدمی', meaningMarathi: 'माणूस', emoji: '👨' },
        { word: 'VAN', family: '-an', phoneticHint: '/væn/', meaningHindi: 'गाड़ी', meaningUrdu: 'گاڑی', meaningMarathi: 'व्हॅन', emoji: '🚐' },
        { word: 'CAN', family: '-an', phoneticHint: '/kæn/', meaningHindi: 'डिब्बा', meaningUrdu: 'ڈبہ', meaningMarathi: 'डबा', emoji: '🥫' },
      ],
      distractors: [
        { word: 'BED', family: '-ed', phoneticHint: '/bɛd/', meaningHindi: 'बिस्तर', emoji: '🛏️' },
        { word: 'PIG', family: '-ig', phoneticHint: '/pɪɡ/', meaningHindi: 'सूअर', emoji: '🐷' },
        { word: 'FOX', family: '-ox', phoneticHint: '/fɒks/', meaningHindi: 'लोमड़ी', emoji: '🦊' },
        { word: 'TOP', family: '-op', phoneticHint: '/tɒp/', meaningHindi: 'लट्टू', emoji: '🪀' },
      ],
    },
    {
      id: 'en-og',
      language: 'english',
      familyPattern: '-og family',
      targetWord: { word: 'DOG', family: '-og', phoneticHint: '/dɒɡ/', meaningHindi: 'कुत्ता', meaningUrdu: 'کتا', meaningMarathi: 'कुत्रा', emoji: '🐶' },
      rhymingWords: [
        { word: 'FROG', family: '-og', phoneticHint: '/frɒɡ/', meaningHindi: 'मेंढक', meaningUrdu: 'مینڈک', meaningMarathi: 'बेडूक', emoji: '🐸' },
        { word: 'LOG', family: '-og', phoneticHint: '/lɒɡ/', meaningHindi: 'लकड़ी का लट्ठा', meaningUrdu: 'لکڑی', meaningMarathi: 'लाकूड', emoji: '🪵' },
        { word: 'FOG', family: '-og', phoneticHint: '/fɒɡ/', meaningHindi: 'कोहरा', meaningUrdu: 'دھند', meaningMarathi: 'धुके', emoji: '🌫️' },
        { word: 'JOG', family: '-og', phoneticHint: '/dʒɒɡ/', meaningHindi: 'दौड़ना', meaningUrdu: 'دوڑنا', meaningMarathi: 'धावणे', emoji: '🏃' },
      ],
      distractors: [
        { word: 'HAT', family: '-at', phoneticHint: '/hæt/', meaningHindi: 'टोपी', emoji: '🎩' },
        { word: 'RUN', family: '-un', phoneticHint: '/rʌn/', meaningHindi: 'दौड़ना', emoji: '🏃' },
        { word: 'TREE', family: '-ee', phoneticHint: '/triː/', meaningHindi: 'पेड़', emoji: '🌳' },
        { word: 'BALL', family: '-all', phoneticHint: '/bɔːl/', meaningHindi: 'गेंद', emoji: '⚽' },
      ],
    },
    {
      id: 'en-un',
      language: 'english',
      familyPattern: '-un family',
      targetWord: { word: 'SUN', family: '-un', phoneticHint: '/sʌn/', meaningHindi: 'सूरज', meaningUrdu: 'سورج', meaningMarathi: 'सूर्य', emoji: '☀️' },
      rhymingWords: [
        { word: 'RUN', family: '-un', phoneticHint: '/rʌn/', meaningHindi: 'दौड़ना', meaningUrdu: 'دوڑنا', meaningMarathi: 'धावणे', emoji: '🏃' },
        { word: 'BUN', family: '-un', phoneticHint: '/bʌn/', meaningHindi: 'पाव / बन', meaningUrdu: 'بن', meaningMarathi: 'पाव', emoji: '🍞' },
        { word: 'FUN', family: '-un', phoneticHint: '/fʌn/', meaningHindi: 'मज़ा', meaningUrdu: 'مذاق / مزہ', meaningMarathi: 'मजा', emoji: '🎉' },
        { word: 'GUN', family: '-un', phoneticHint: '/ɡʌn/', meaningHindi: 'बंदूक', meaningUrdu: 'بندوق', meaningMarathi: 'बंदूक', emoji: '🔫' },
      ],
      distractors: [
        { word: 'CAT', family: '-at', phoneticHint: '/kæt/', meaningHindi: 'बिल्ली', emoji: '🐱' },
        { word: 'PIN', family: '-in', phoneticHint: '/pɪn/', meaningHindi: 'पिन', emoji: '📌' },
        { word: 'BOOK', family: '-ook', phoneticHint: '/bʊk/', meaningHindi: 'किताब', emoji: '📖' },
        { word: 'FISH', family: '-ish', phoneticHint: '/fɪʃ/', meaningHindi: 'मछली', emoji: '🐟' },
      ],
    },
    {
      id: 'en-en',
      language: 'english',
      familyPattern: '-en family',
      targetWord: { word: 'PEN', family: '-en', phoneticHint: '/pɛn/', meaningHindi: 'कलम', meaningUrdu: 'قلم', meaningMarathi: 'पेन', emoji: '🖊️' },
      rhymingWords: [
        { word: 'HEN', family: '-en', phoneticHint: '/hɛn/', meaningHindi: 'मुर्गी', meaningUrdu: 'مرغی', meaningMarathi: 'कोंबडी', emoji: '🐔' },
        { word: 'TEN', family: '-en', phoneticHint: '/tɛn/', meaningHindi: 'दस', meaningUrdu: 'دس', meaningMarathi: 'दहा', emoji: '🔟' },
        { word: 'MEN', family: '-en', phoneticHint: '/mɛn/', meaningHindi: 'लोग / पुरुष', meaningUrdu: 'آدمی', meaningMarathi: 'पुरुष', emoji: '👥' },
        { word: 'DEN', family: '-en', phoneticHint: '/dɛn/', meaningHindi: 'गुफा', meaningUrdu: 'غار', meaningMarathi: 'गुहा', emoji: '🦁' },
      ],
      distractors: [
        { word: 'CUP', family: '-up', phoneticHint: '/kʌp/', meaningHindi: 'कप', emoji: '☕' },
        { word: 'BAG', family: '-ag', phoneticHint: '/bæɡ/', meaningHindi: 'थैला', emoji: '🎒' },
        { word: 'BOX', family: '-ox', phoneticHint: '/bɒks/', meaningHindi: 'डिब्बा', emoji: '📦' },
        { word: 'DUCK', family: '-uck', phoneticHint: '/dʌk/', meaningHindi: 'बत्तख', emoji: '🦆' },
      ],
    },
    {
      id: 'en-in',
      language: 'english',
      familyPattern: '-in family',
      targetWord: { word: 'PIN', family: '-in', phoneticHint: '/pɪn/', meaningHindi: 'पिन / सुई', meaningUrdu: 'پن', meaningMarathi: 'टाचणी', emoji: '📌' },
      rhymingWords: [
        { word: 'BIN', family: '-in', phoneticHint: '/bɪn/', meaningHindi: 'कूड़ेदान', meaningUrdu: 'کوڑے دان', meaningMarathi: 'कचराकुंडी', emoji: '🗑️' },
        { word: 'TIN', family: '-in', phoneticHint: '/tɪn/', meaningHindi: 'टीन का डिब्बा', meaningUrdu: 'ٹن', meaningMarathi: 'डबा', emoji: '🥫' },
        { word: 'WIN', family: '-in', phoneticHint: '/wɪn/', meaningHindi: 'जीतना', meaningUrdu: 'جیتنا', meaningMarathi: 'जिंकणे', emoji: '🏆' },
        { word: 'FIN', family: '-in', phoneticHint: '/fɪn/', meaningHindi: 'मछली का पंख', meaningUrdu: 'پنکھ', meaningMarathi: 'पर', emoji: '🐟' },
      ],
      distractors: [
        { word: 'POT', family: '-ot', phoneticHint: '/pɒt/', meaningHindi: 'बर्तन', emoji: '🪴' },
        { word: 'CAP', family: '-ap', phoneticHint: '/kæp/', meaningHindi: 'टोपी', emoji: '🧢' },
        { word: 'RED', family: '-ed', phoneticHint: '/rɛd/', meaningHindi: 'लाल', emoji: '🔴' },
        { word: 'MOON', family: '-oon', phoneticHint: '/muːn/', meaningHindi: 'चाँद', emoji: '🌙' },
      ],
    },
    {
      id: 'en-op',
      language: 'english',
      familyPattern: '-op family',
      targetWord: { word: 'HOP', family: '-op', phoneticHint: '/hɒp/', meaningHindi: 'कूदना', meaningUrdu: 'کودنا', meaningMarathi: 'उडी मारणे', emoji: '🦘' },
      rhymingWords: [
        { word: 'TOP', family: '-op', phoneticHint: '/tɒp/', meaningHindi: 'लट्टू / शिखर', meaningUrdu: 'لٹو', meaningMarathi: 'भोवरा', emoji: '🪀' },
        { word: 'MOP', family: '-op', phoneticHint: '/mɒp/', meaningHindi: 'पोंछा', meaningUrdu: 'پوچھا', meaningMarathi: 'फरशी पुसण्याचे साधन', emoji: '🧹' },
        { word: 'POP', family: '-op', phoneticHint: '/pɒp/', meaningHindi: 'फूटना', meaningUrdu: 'پھوٹنا', meaningMarathi: 'फुटणे', emoji: '🍿' },
        { word: 'SHOP', family: '-op', phoneticHint: '/ʃɒp/', meaningHindi: 'दुकान', meaningUrdu: 'دکان', meaningMarathi: 'दुकान', emoji: '🏪' },
      ],
      distractors: [
        { word: 'BAT', family: '-at', phoneticHint: '/bæt/', meaningHindi: 'बल्ला', emoji: '🏏' },
        { word: 'CUP', family: '-up', phoneticHint: '/kʌp/', meaningHindi: 'कप', emoji: '☕' },
        { word: 'LEG', family: '-eg', phoneticHint: '/lɛɡ/', meaningHindi: 'पैर', emoji: '🦵' },
        { word: 'SHIP', family: '-ip', phoneticHint: '/ʃɪp/', meaningHindi: 'जहाज', emoji: '🚢' },
      ],
    },
    {
      id: 'en-ug',
      language: 'english',
      familyPattern: '-ug family',
      targetWord: { word: 'BUG', family: '-ug', phoneticHint: '/bʌɡ/', meaningHindi: 'कीड़ा', meaningUrdu: 'کیڑا', meaningMarathi: 'कीटक', emoji: '🐛' },
      rhymingWords: [
        { word: 'MUG', family: '-ug', phoneticHint: '/mʌɡ/', meaningHindi: 'मग', meaningUrdu: 'مگ', meaningMarathi: 'मग', emoji: '🍺' },
        { word: 'JUG', family: '-ug', phoneticHint: '/dʒʌɡ/', meaningHindi: 'जग', meaningUrdu: 'جگ', meaningMarathi: 'पाण्याचे भांडे', emoji: '🫖' },
        { word: 'HUG', family: '-ug', phoneticHint: '/hʌɡ/', meaningHindi: 'गले मिलना', meaningUrdu: 'گلے ملنا', meaningMarathi: 'मिठी', emoji: '🫂' },
        { word: 'RUG', family: '-ug', phoneticHint: '/rʌɡ/', meaningHindi: 'कालीन / दरी', meaningUrdu: 'قالین', meaningMarathi: 'गालिचा', emoji: '🧶' },
      ],
      distractors: [
        { word: 'CAR', family: '-ar', phoneticHint: '/kɑːr/', meaningHindi: 'कार', emoji: '🚗' },
        { word: 'STAR', family: '-ar', phoneticHint: '/stɑːr/', meaningHindi: 'तारा', emoji: '⭐' },
        { word: 'NET', family: '-et', phoneticHint: '/nɛt/', meaningHindi: 'जाल', emoji: '🥅' },
        { word: 'ROSE', family: '-ose', phoneticHint: '/roʊz/', meaningHindi: 'गुलाब', emoji: '🌹' },
      ],
    },
    {
      id: 'en-all',
      language: 'english',
      familyPattern: '-all family',
      targetWord: { word: 'BALL', family: '-all', phoneticHint: '/bɔːl/', meaningHindi: 'गेंद', meaningUrdu: 'گیند', meaningMarathi: 'चेंडू', emoji: '⚽' },
      rhymingWords: [
        { word: 'WALL', family: '-all', phoneticHint: '/wɔːl/', meaningHindi: 'दीवार', meaningUrdu: 'دیوار', meaningMarathi: 'भिंत', emoji: '🧱' },
        { word: 'TALL', family: '-all', phoneticHint: '/tɔːl/', meaningHindi: 'लंबा', meaningUrdu: 'لمبا', meaningMarathi: 'उंच', emoji: '🦒' },
        { word: 'FALL', family: '-all', phoneticHint: '/fɔːl/', meaningHindi: 'गिरना', meaningUrdu: 'گرنا', meaningMarathi: 'पडणे', emoji: '🍂' },
        { word: 'CALL', family: '-all', phoneticHint: '/kɔːl/', meaningHindi: 'बुलाना / फोन', meaningUrdu: 'بلانا', meaningMarathi: 'हाक मारणे', emoji: '📞' },
      ],
      distractors: [
        { word: 'BELL', family: '-ell', phoneticHint: '/bɛl/', meaningHindi: 'घंटी', emoji: '🔔' },
        { word: 'BOAT', family: '-oat', phoneticHint: '/boʊt/', meaningHindi: 'नाव', emoji: '⛵' },
        { word: 'CAKE', family: '-ake', phoneticHint: '/keɪk/', meaningHindi: 'केक', emoji: '🎂' },
        { word: 'RING', family: '-ing', phoneticHint: '/rɪŋ/', meaningHindi: 'अंगूठी', emoji: '💍' },
      ],
    },
    {
      id: 'en-ing',
      language: 'english',
      familyPattern: '-ing family',
      targetWord: { word: 'KING', family: '-ing', phoneticHint: '/kɪŋ/', meaningHindi: 'राजा', meaningUrdu: 'بادشاہ', meaningMarathi: 'राजा', emoji: '👑' },
      rhymingWords: [
        { word: 'RING', family: '-ing', phoneticHint: '/rɪŋ/', meaningHindi: 'अंगूठी / घंटी', meaningUrdu: 'انگوٹھی', meaningMarathi: 'अंगठी', emoji: '💍' },
        { word: 'WING', family: '-ing', phoneticHint: '/wɪŋ/', meaningHindi: 'पंख', meaningUrdu: 'پر', meaningMarathi: 'पंख', emoji: '🪶' },
        { word: 'SING', family: '-ing', phoneticHint: '/sɪŋ/', meaningHindi: 'गाना गाना', meaningUrdu: 'گانا', meaningMarathi: 'गाणे गाणे', emoji: '🎤' },
        { word: 'SPRING', family: '-ing', phoneticHint: '/sprɪŋ/', meaningHindi: 'वसंत / स्प्रिंग', meaningUrdu: 'بہار', meaningMarathi: 'वसंत ऋतू', emoji: '🌸' },
      ],
      distractors: [
        { word: 'KITE', family: '-ite', phoneticHint: '/kaɪt/', meaningHindi: 'पतंग', emoji: '🪁' },
        { word: 'DUCK', family: '-uck', phoneticHint: '/dʌk/', meaningHindi: 'बत्तख', emoji: '🦆' },
        { word: 'TREE', family: '-ee', phoneticHint: '/triː/', meaningHindi: 'पेड़', emoji: '🌳' },
        { word: 'FROG', family: '-og', phoneticHint: '/frɒɡ/', meaningHindi: 'मेंढक', emoji: '🐸' },
      ],
    },
    {
      id: 'en-ake',
      language: 'english',
      familyPattern: '-ake family',
      targetWord: { word: 'CAKE', family: '-ake', phoneticHint: '/keɪk/', meaningHindi: 'केक', meaningUrdu: 'کیک', meaningMarathi: 'केक', emoji: '🎂' },
      rhymingWords: [
        { word: 'BAKE', family: '-ake', phoneticHint: '/beɪk/', meaningHindi: 'सेंकना', meaningUrdu: 'پکانا', meaningMarathi: 'भाजणे', emoji: '🧑‍🍳' },
        { word: 'LAKE', family: '-ake', phoneticHint: '/leɪk/', meaningHindi: 'झील', meaningUrdu: 'جھیل', meaningMarathi: 'तलाव', emoji: '🏞️' },
        { word: 'SNAKE', family: '-ake', phoneticHint: '/sneɪk/', meaningHindi: 'साँप', meaningUrdu: 'سانپ', meaningMarathi: 'साप', emoji: '🐍' },
        { word: 'MAKE', family: '-ake', phoneticHint: '/meɪk/', meaningHindi: 'बनाना', meaningUrdu: 'بنانا', meaningMarathi: 'बनवणे', emoji: '🛠️' },
      ],
      distractors: [
        { word: 'BOOK', family: '-ook', phoneticHint: '/bʊk/', meaningHindi: 'किताब', emoji: '📖' },
        { word: 'CAR', family: '-ar', phoneticHint: '/kɑːr/', meaningHindi: 'गाड़ी', emoji: '🚗' },
        { word: 'SUN', family: '-un', phoneticHint: '/sʌn/', meaningHindi: 'सूरज', emoji: '☀️' },
        { word: 'SHIP', family: '-ip', phoneticHint: '/ʃɪp/', meaningHindi: 'जहाज', emoji: '🚢' },
      ],
    },
    {
      id: 'en-ar',
      language: 'english',
      familyPattern: '-ar family',
      targetWord: { word: 'STAR', family: '-ar', phoneticHint: '/stɑːr/', meaningHindi: 'तारा', meaningUrdu: 'ستارہ', meaningMarathi: 'चांदणी', emoji: '⭐' },
      rhymingWords: [
        { word: 'CAR', family: '-ar', phoneticHint: '/kɑːr/', meaningHindi: 'कार', meaningUrdu: 'کار', meaningMarathi: 'मोटार', emoji: '🚗' },
        { word: 'JAR', family: '-ar', phoneticHint: '/dʒɑːr/', meaningHindi: 'बरनी / जार', meaningUrdu: 'جار', meaningMarathi: 'बरणी', emoji: '🫙' },
        { word: 'FAR', family: '-ar', phoneticHint: '/fɑːr/', meaningHindi: 'दूर', meaningUrdu: 'دور', meaningMarathi: 'दूर', emoji: '🔭' },
        { word: 'BAR', family: '-ar', phoneticHint: '/bɑːr/', meaningHindi: 'पट्टी', meaningUrdu: 'پٹی', meaningMarathi: 'पट्टी', emoji: '🍫' },
      ],
      distractors: [
        { word: 'HAT', family: '-at', phoneticHint: '/hæt/', meaningHindi: 'टोपी', emoji: '🎩' },
        { word: 'BIRD', family: '-ird', phoneticHint: '/bɜːrd/', meaningHindi: 'पक्षी', emoji: '🐦' },
        { word: 'MILK', family: '-ilk', phoneticHint: '/mɪlk/', meaningHindi: 'दूध', emoji: '🥛' },
        { word: 'PEN', family: '-en', phoneticHint: '/pɛn/', meaningHindi: 'पेन', emoji: '🖊️' },
      ],
    },
    {
      id: 'en-ook',
      language: 'english',
      familyPattern: '-ook family',
      targetWord: { word: 'BOOK', family: '-ook', phoneticHint: '/bʊk/', meaningHindi: 'किताब', meaningUrdu: 'کتاب', meaningMarathi: 'पुस्तक', emoji: '📖' },
      rhymingWords: [
        { word: 'COOK', family: '-ook', phoneticHint: '/kʊk/', meaningHindi: 'खाना पकाना', meaningUrdu: 'کھانا پکانا', meaningMarathi: 'स्वयंपाक', emoji: '👨‍🍳' },
        { word: 'LOOK', family: '-ook', phoneticHint: '/lʊk/', meaningHindi: 'देखना', meaningUrdu: 'دیکھنا', meaningMarathi: 'पाहणे', emoji: '👀' },
        { word: 'HOOK', family: '-ook', phoneticHint: '/hʊk/', meaningHindi: 'कांटा / हुक', meaningUrdu: 'کانٹا', meaningMarathi: 'आकडा', emoji: '🪝' },
        { word: 'TOOK', family: '-ook', phoneticHint: '/tʊk/', meaningHindi: 'लिया', meaningUrdu: 'لیا', meaningMarathi: 'घेतले', emoji: '🤲' },
      ],
      distractors: [
        { word: 'BALL', family: '-all', phoneticHint: '/bɔːl/', meaningHindi: 'गेंद', emoji: '⚽' },
        { word: 'FISH', family: '-ish', phoneticHint: '/fɪʃ/', meaningHindi: 'मछली', emoji: '🐟' },
        { word: 'RAIN', family: '-ain', phoneticHint: '/reɪn/', meaningHindi: 'बारिश', emoji: '🌧️' },
        { word: 'DOG', family: '-og', phoneticHint: '/dɒɡ/', meaningHindi: 'कुत्ता', emoji: '🐶' },
      ],
    },
    {
      id: 'en-ee',
      language: 'english',
      familyPattern: '-ee family',
      targetWord: { word: 'TREE', family: '-ee', phoneticHint: '/triː/', meaningHindi: 'पेड़', meaningUrdu: 'درخت', meaningMarathi: 'झाड', emoji: '🌳' },
      rhymingWords: [
        { word: 'BEE', family: '-ee', phoneticHint: '/biː/', meaningHindi: 'मधुमक्खी', meaningUrdu: 'شہد کی مکھی', meaningMarathi: 'मधमाशी', emoji: '🐝' },
        { word: 'FREE', family: '-ee', phoneticHint: '/friː/', meaningHindi: 'आज़ाद / मुफ़्त', meaningUrdu: 'آزاد', meaningMarathi: 'मुक्त', emoji: '🕊️' },
        { word: 'SEE', family: '-ee', phoneticHint: '/siː/', meaningHindi: 'देखना', meaningUrdu: 'دیکھنا', meaningMarathi: 'पाहणे', emoji: '👁️' },
        { word: 'THREE', family: '-ee', phoneticHint: '/θriː/', meaningHindi: 'तीन', meaningUrdu: 'تین', meaningMarathi: 'तीन', emoji: '3️⃣' },
      ],
      distractors: [
        { word: 'CAT', family: '-at', phoneticHint: '/kæt/', meaningHindi: 'बिल्ली', emoji: '🐱' },
        { word: 'RED', family: '-ed', phoneticHint: '/rɛd/', meaningHindi: 'लाल', emoji: '🔴' },
        { word: 'BOX', family: '-ox', phoneticHint: '/bɒks/', meaningHindi: 'डिब्बा', emoji: '📦' },
        { word: 'MAN', family: '-an', phoneticHint: '/mæn/', meaningHindi: 'आदमी', emoji: '👨' },
      ],
    },
  ],

  urdu: [
    {
      id: 'ur-aat',
      language: 'urdu',
      familyPattern: 'ہم قافیہ: ات',
      targetWord: { word: 'رات', family: 'ات', phoneticHint: 'Raat', meaningHindi: 'रात', meaningMarathi: 'रात्र', emoji: '🌙' },
      rhymingWords: [
        { word: 'بات', family: 'ات', phoneticHint: 'Baat', meaningHindi: 'बात', emoji: '🗣️' },
        { word: 'مات', family: 'ات', phoneticHint: 'Maat', meaningHindi: 'हार', emoji: '♟️' },
        { word: 'ذات', family: 'ات', phoneticHint: 'Zaat', meaningHindi: 'पहचान', emoji: '👤' },
        { word: 'ہاتھ', family: 'ات', phoneticHint: 'Haath', meaningHindi: 'हाथ', emoji: '✋' },
      ],
      distractors: [
        { word: 'دل', family: 'ل', phoneticHint: 'Dil', meaningHindi: 'दिल', emoji: '❤️' },
        { word: 'پانی', family: 'نی', phoneticHint: 'Paani', meaningHindi: 'पानी', emoji: '💧' },
        { word: 'گھر', family: 'ر', phoneticHint: 'Ghar', meaningHindi: 'घर', emoji: '🏠' },
        { word: 'سورج', family: 'ج', phoneticHint: 'Sooraj', meaningHindi: 'सूरज', emoji: '☀️' },
      ],
    },
    {
      id: 'ur-il',
      language: 'urdu',
      familyPattern: 'ہم قافیہ: ل',
      targetWord: { word: 'دل', family: 'ل', phoneticHint: 'Dil', meaningHindi: 'दिल', meaningMarathi: 'हृदय', emoji: '❤️' },
      rhymingWords: [
        { word: 'مل', family: 'ل', phoneticHint: 'Mil', meaningHindi: 'मिलना', emoji: '🤝' },
        { word: 'گل', family: 'ل', phoneticHint: 'Gul', meaningHindi: 'फूल', emoji: '🌹' },
        { word: 'پل', family: 'ل', phoneticHint: 'Pul', meaningHindi: 'पुल / क्षण', emoji: '🌉' },
        { word: 'تل', family: 'ل', phoneticHint: 'Til', meaningHindi: 'तिल', emoji: '🫘' },
      ],
      distractors: [
        { word: 'شام', family: 'ام', phoneticHint: 'Shaam', meaningHindi: 'शाम', emoji: '🌆' },
        { word: 'درخت', family: 'ت', phoneticHint: 'Darakht', meaningHindi: 'पेड़', emoji: '🌳' },
        { word: 'چاند', family: 'ند', phoneticHint: 'Chaand', meaningHindi: 'चाँद', emoji: '🌙' },
        { word: 'کتاب', family: 'اب', phoneticHint: 'Kitaab', meaningHindi: 'किताब', emoji: '📖' },
      ],
    },
    {
      id: 'ur-aam',
      language: 'urdu',
      familyPattern: 'ہم قافیہ: ام',
      targetWord: { word: 'نام', family: 'ام', phoneticHint: 'Naam', meaningHindi: 'नाम', meaningMarathi: 'नाव', emoji: '🏷️' },
      rhymingWords: [
        { word: 'کام', family: 'ام', phoneticHint: 'Kaam', meaningHindi: 'काम', emoji: '💼' },
        { word: 'شام', family: 'ام', phoneticHint: 'Shaam', meaningHindi: 'शाम', emoji: '🌆' },
        { word: 'جام', family: 'ام', phoneticHint: 'Jaam', meaningHindi: 'प्याला', emoji: '🍷' },
        { word: 'عام', family: 'ام', phoneticHint: 'Aam', meaningHindi: 'साधारण / आम', emoji: '🥭' },
      ],
      distractors: [
        { word: 'ہوا', family: 'وا', phoneticHint: 'Hawa', meaningHindi: 'हवा', emoji: '💨' },
        { word: 'بلی', family: 'لی', phoneticHint: 'Billi', meaningHindi: 'बिल्ली', emoji: '🐱' },
        { word: 'پھول', family: 'ول', phoneticHint: 'Phool', meaningHindi: 'फूल', emoji: '🌸' },
        { word: 'زمین', family: 'ین', phoneticHint: 'Zameen', meaningHindi: 'ज़मीन', emoji: '🌍' },
      ],
    },
  ],

  hindi: [
    {
      id: 'hi-aal',
      language: 'hindi',
      familyPattern: 'तुकबंदी: ाल',
      targetWord: { word: 'लाल', family: 'ाल', phoneticHint: 'Laal', meaningHindi: 'लाल रंग', emoji: '🔴' },
      rhymingWords: [
        { word: 'बाल', family: 'ाल', phoneticHint: 'Baal', meaningHindi: 'केश', emoji: '💇' },
        { word: 'गाल', family: 'ाल', phoneticHint: 'Gaal', meaningHindi: 'कपोल', emoji: '😊' },
        { word: 'थाल', family: 'ाल', phoneticHint: 'Thaal', meaningHindi: 'थाली', emoji: '🍽️' },
        { word: 'दाल', family: 'ाल', phoneticHint: 'Daal', meaningHindi: 'दाल', emoji: '🍲' },
      ],
      distractors: [
        { word: 'पानी', family: 'नी', phoneticHint: 'Paani', meaningHindi: 'जल', emoji: '💧' },
        { word: 'सूरज', family: 'ज', phoneticHint: 'Sooraj', meaningHindi: 'सूर्य', emoji: '☀️' },
        { word: 'घर', family: 'र', phoneticHint: 'Ghar', meaningHindi: 'गृह', emoji: '🏠' },
        { word: 'किताब', family: 'ब', phoneticHint: 'Kitaab', meaningHindi: 'पुस्तक', emoji: '📖' },
      ],
    },
    {
      id: 'hi-aani',
      language: 'hindi',
      familyPattern: 'तुकबंदी: ानी',
      targetWord: { word: 'पानी', family: 'ानी', phoneticHint: 'Paani', meaningHindi: 'जल', emoji: '💧' },
      rhymingWords: [
        { word: 'नानी', family: 'ानी', phoneticHint: 'Naani', meaningHindi: 'माँ की माँ', emoji: '👵' },
        { word: 'रानी', family: 'ानी', phoneticHint: 'Raani', meaningHindi: 'महारानी', emoji: '👸' },
        { word: 'कहानी', family: 'ानी', phoneticHint: 'Kahaani', meaningHindi: 'कथा', emoji: '📚' },
        { word: 'जवानी', family: 'ानी', phoneticHint: 'Jawaani', meaningHindi: 'युवावस्था', emoji: '🌟' },
      ],
      distractors: [
        { word: 'पेड़', family: 'ड़', phoneticHint: 'Ped', meaningHindi: 'वृक्ष', emoji: '🌳' },
        { word: 'हाथी', family: 'थी', phoneticHint: 'Haathi', meaningHindi: 'गज', emoji: '🐘' },
        { word: 'मोर', family: 'र', phoneticHint: 'Mor', meaningHindi: 'मयूर', emoji: '🦚' },
        { word: 'फल', family: 'ल', phoneticHint: 'Phal', meaningHindi: 'फल', emoji: '🍎' },
      ],
    },
    {
      id: 'hi-or',
      language: 'hindi',
      familyPattern: 'तुकबंदी: ोर',
      targetWord: { word: 'मोर', family: 'ोर', phoneticHint: 'Mor', meaningHindi: 'मयूर पक्षी', emoji: '🦚' },
      rhymingWords: [
        { word: 'शोर', family: 'ोर', phoneticHint: 'Shor', meaningHindi: 'आवाज़ / हल्ला', emoji: '📢' },
        { word: 'चोर', family: 'ोर', phoneticHint: 'Chor', meaningHindi: 'तस्कर', emoji: '🦹' },
        { word: 'डोर', family: 'ोर', phoneticHint: 'Dor', meaningHindi: 'धागा / रस्सी', emoji: '🧵' },
        { word: 'भोर', family: 'ोर', phoneticHint: 'Bhor', meaningHindi: 'सुबह', emoji: '🌅' },
      ],
      distractors: [
        { word: 'कमल', family: 'ल', phoneticHint: 'Kamal', meaningHindi: 'पद्म', emoji: '🪷' },
        { word: 'दूध', family: 'ध', phoneticHint: 'Doodh', meaningHindi: 'क्षीर', emoji: '🥛' },
        { word: 'हवा', family: 'वा', phoneticHint: 'Hawa', meaningHindi: 'वायु', emoji: '💨' },
        { word: 'आकाश', family: 'श', phoneticHint: 'Aakash', meaningHindi: 'गगन', emoji: '🌌' },
      ],
    },
  ],

  marathi: [
    {
      id: 'mr-aat',
      language: 'marathi',
      familyPattern: 'यमक: ात',
      targetWord: { word: 'हात', family: 'ात', phoneticHint: 'Haat', meaningHindi: 'हाथ', emoji: '✋' },
      rhymingWords: [
        { word: 'भात', family: 'ात', phoneticHint: 'Bhaat', meaningHindi: 'चावल', emoji: '🍚' },
        { word: 'सात', family: 'ात', phoneticHint: 'Saat', meaningHindi: 'सात', emoji: '7️⃣' },
        { word: 'रात', family: 'ात', phoneticHint: 'Raat', meaningHindi: 'रात्र', emoji: '🌙' },
        { word: 'बात', family: 'ात', phoneticHint: 'Baat', meaningHindi: 'बात', emoji: '🗣️' },
      ],
      distractors: [
        { word: 'घर', family: 'र', phoneticHint: 'Ghar', meaningHindi: 'घर', emoji: '🏠' },
        { word: 'पाणी', family: 'णी', phoneticHint: 'Paani', meaningHindi: 'पानी', emoji: '💧' },
        { word: 'झाड', family: 'ड', phoneticHint: 'Jhaad', meaningHindi: 'झाड़', emoji: '🌳' },
        { word: 'सूर्य', family: 'र्य', phoneticHint: 'Surya', meaningHindi: 'सूरज', emoji: '☀️' },
      ],
    },
    {
      id: 'mr-aani',
      language: 'marathi',
      familyPattern: 'यमक: ाणी',
      targetWord: { word: 'पाणी', family: 'ाणी', phoneticHint: 'Paani', meaningHindi: 'जल', emoji: '💧' },
      rhymingWords: [
        { word: 'राणी', family: 'ाणी', phoneticHint: 'Raani', meaningHindi: 'रानी', emoji: '👸' },
        { word: 'गाणी', family: 'ाणी', phoneticHint: 'Gaani', meaningHindi: 'गीत', emoji: '🎵' },
        { word: 'वाणी', family: 'ाणी', phoneticHint: 'Vaani', meaningHindi: 'बोली', emoji: '🗣️' },
        { word: 'नाणी', family: 'ाणी', phoneticHint: 'Naani', meaningHindi: 'सिक्के', emoji: '🪙' },
      ],
      distractors: [
        { word: 'फुल', family: 'ल', phoneticHint: 'Phool', meaningHindi: 'फूल', emoji: '🌸' },
        { word: 'शाळा', family: 'ळा', phoneticHint: 'Shaala', meaningHindi: 'स्कूल', emoji: '🏫' },
        { word: 'पुस्तक', family: 'क', phoneticHint: 'Pustak', meaningHindi: 'किताब', emoji: '📖' },
        { word: 'आंबा', family: 'बा', phoneticHint: 'Aamba', meaningHindi: 'आम', emoji: '🥭' },
      ],
    },
  ],
};
