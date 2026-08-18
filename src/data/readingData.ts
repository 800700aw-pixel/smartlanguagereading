import { LetterPhonics, ReadingWord, ReadingSentence, ReadingStory } from '../types';
import { MARATHI_2_LETTER_WORDS, MARATHI_3_LETTER_WORDS, MARATHI_4_LETTER_WORDS } from './marathiWordsData';
import { HINDI_2_LETTER_WORDS, HINDI_3_LETTER_WORDS, HINDI_4_LETTER_WORDS } from './hindiWordsData';
import { ENGLISH_2_LETTER_WORDS, ENGLISH_3_LETTER_WORDS, ENGLISH_4_LETTER_WORDS } from './englishWordsData';

// ==========================================
// 1. LETTERS & PHONICS (حروف / वर्ण)
// ==========================================
export const LETTERS_DATA: LetterPhonics[] = [
  // --- URDU LETTERS (حروف تہجی) ---
  { id: 'u-alif', language: 'urdu', letterNative: 'ا', letterName: 'Alif', soundRoman: 'aa', exampleWordNative: 'انار', exampleWordRoman: 'Anaar', exampleMeaning: 'Pomegranate' },
  { id: 'u-bay', language: 'urdu', letterNative: 'ب', letterName: 'Bay', soundRoman: 'b', exampleWordNative: 'بلی', exampleWordRoman: 'Billi', exampleMeaning: 'Cat' },
  { id: 'u-pay', language: 'urdu', letterNative: 'پ', letterName: 'Pay', soundRoman: 'p', exampleWordNative: 'پانی', exampleWordRoman: 'Paani', exampleMeaning: 'Water' },
  { id: 'u-tay', language: 'urdu', letterNative: 'ت', letterName: 'Tay', soundRoman: 't', exampleWordNative: 'تتلی', exampleWordRoman: 'Titli', exampleMeaning: 'Butterfly' },
  { id: 'u-ttay', language: 'urdu', letterNative: 'ٹ', letterName: 'Ttay', soundRoman: 'T', exampleWordNative: 'ٹوپی', exampleWordRoman: 'Topi', exampleMeaning: 'Cap' },
  { id: 'u-say', language: 'urdu', letterNative: 'ث', letterName: 'Say', soundRoman: 's', exampleWordNative: 'ثمر', exampleWordRoman: 'Samar', exampleMeaning: 'Fruit' },
  { id: 'u-jeem', language: 'urdu', letterNative: 'ج', letterName: 'Jeem', soundRoman: 'j', exampleWordNative: 'جوتا', exampleWordRoman: 'Joota', exampleMeaning: 'Shoe' },
  { id: 'u-cheem', language: 'urdu', letterNative: 'چ', letterName: 'Cheem', soundRoman: 'ch', exampleWordNative: 'چاند', exampleWordRoman: 'Chaand', exampleMeaning: 'Moon' },
  { id: 'u-hay', language: 'urdu', letterNative: 'ح', letterName: 'Hay', soundRoman: 'h', exampleWordNative: 'حوض', exampleWordRoman: 'Hauz', exampleMeaning: 'Pond' },
  { id: 'u-khay', language: 'urdu', letterNative: 'خ', letterName: 'Khay', soundRoman: 'kh', exampleWordNative: 'خرگوش', exampleWordRoman: 'Khargosh', exampleMeaning: 'Rabbit' },
  { id: 'u-daal', language: 'urdu', letterNative: 'د', letterName: 'Daal', soundRoman: 'd', exampleWordNative: 'درخت', exampleWordRoman: 'Darakht', exampleMeaning: 'Tree' },
  { id: 'u-ddaal', language: 'urdu', letterNative: 'ڈ', letterName: 'Ddaal', soundRoman: 'D', exampleWordNative: 'ڈول', exampleWordRoman: 'Dool', exampleMeaning: 'Bucket' },
  { id: 'u-zal', language: 'urdu', letterNative: 'ذ', letterName: 'Zal', soundRoman: 'z', exampleWordNative: 'ذخیرہ', exampleWordRoman: 'Zakheera', exampleMeaning: 'Treasure' },
  { id: 'u-ray', language: 'urdu', letterNative: 'ر', letterName: 'Ray', soundRoman: 'r', exampleWordNative: 'رات', exampleWordRoman: 'Raat', exampleMeaning: 'Night' },
  { id: 'u-rray', language: 'urdu', letterNative: 'ڑ', letterName: 'Rray', soundRoman: 'rr', exampleWordNative: 'پہاڑ', exampleWordRoman: 'Pahaar', exampleMeaning: 'Mountain' },
  { id: 'u-zay', language: 'urdu', letterNative: 'ز', letterName: 'Zay', soundRoman: 'z', exampleWordNative: 'زمین', exampleWordRoman: 'Zameen', exampleMeaning: 'Earth' },
  { id: 'u-xay', language: 'urdu', letterNative: 'ژ', letterName: 'Xay', soundRoman: 'zh', exampleWordNative: 'ژالہ باری', exampleWordRoman: 'Zhala Baari', exampleMeaning: 'Hailstorm' },
  { id: 'u-seen', language: 'urdu', letterNative: 'س', letterName: 'Seen', soundRoman: 's', exampleWordNative: 'سورج', exampleWordRoman: 'Sooraj', exampleMeaning: 'Sun' },
  { id: 'u-sheen', language: 'urdu', letterNative: 'ش', letterName: 'Sheen', soundRoman: 'sh', exampleWordNative: 'شیر', exampleWordRoman: 'Sher', exampleMeaning: 'Lion' },
  { id: 'u-suad', language: 'urdu', letterNative: 'ص', letterName: 'Suad', soundRoman: 's', exampleWordNative: 'صابن', exampleWordRoman: 'Saaban', exampleMeaning: 'Soap' },
  { id: 'u-zuad', language: 'urdu', letterNative: 'ض', letterName: 'Zuad', soundRoman: 'z', exampleWordNative: 'ضعیف', exampleWordRoman: 'Zafeef', exampleMeaning: 'Elderly' },
  { id: 'u-toey', language: 'urdu', letterNative: 'ط', letterName: 'Toey', soundRoman: 't', exampleWordNative: 'طوطا', exampleWordRoman: 'Tota', exampleMeaning: 'Parrot' },
  { id: 'u-zoey', language: 'urdu', letterNative: 'ظ', letterName: 'Zoey', soundRoman: 'z', exampleWordNative: 'ظروف', exampleWordRoman: 'Zuroof', exampleMeaning: 'Utensils' },
  { id: 'u-ain', language: 'urdu', letterNative: 'ع', letterName: 'Ain', soundRoman: 'a', exampleWordNative: 'عینک', exampleWordRoman: 'Ainak', exampleMeaning: 'Glasses' },
  { id: 'u-ghain', language: 'urdu', letterNative: 'غ', letterName: 'Ghain', soundRoman: 'gh', exampleWordNative: 'غبارہ', exampleWordRoman: 'Ghubara', exampleMeaning: 'Balloon' },
  { id: 'u-fay', language: 'urdu', letterNative: 'ف', letterName: 'Fay', soundRoman: 'f', exampleWordNative: 'فوارہ', exampleWordRoman: 'Fawara', exampleMeaning: 'Fountain' },
  { id: 'u-qaaf', language: 'urdu', letterNative: 'ق', letterName: 'Qaaf', soundRoman: 'q', exampleWordNative: 'قلم', exampleWordRoman: 'Qalam', exampleMeaning: 'Pen' },
  { id: 'u-kaaf', language: 'urdu', letterNative: 'ک', letterName: 'Kaaf', soundRoman: 'k', exampleWordNative: 'کتاب', exampleWordRoman: 'Kitaab', exampleMeaning: 'Book' },
  { id: 'u-gaaf', language: 'urdu', letterNative: 'گ', letterName: 'Gaaf', soundRoman: 'g', exampleWordNative: 'گلاب', exampleWordRoman: 'Gulaab', exampleMeaning: 'Rose' },
  { id: 'u-laam', language: 'urdu', letterNative: 'ل', letterName: 'Laam', soundRoman: 'l', exampleWordNative: 'لڑکا', exampleWordRoman: 'Larka', exampleMeaning: 'Boy' },
  { id: 'u-meem', language: 'urdu', letterNative: 'م', letterName: 'Meem', soundRoman: 'm', exampleWordNative: 'مچھلی', exampleWordRoman: 'Machhli', exampleMeaning: 'Fish' },
  { id: 'u-noon', language: 'urdu', letterNative: 'ن', letterName: 'Noon', soundRoman: 'n', exampleWordNative: 'نہر', exampleWordRoman: 'Nahar', exampleMeaning: 'Canal' },
  { id: 'u-wao', language: 'urdu', letterNative: 'و', letterName: 'Wao', soundRoman: 'w', exampleWordNative: 'وردی', exampleWordRoman: 'Wardi', exampleMeaning: 'Uniform' },
  { id: 'u-hhae', language: 'urdu', letterNative: 'ہ', letterName: 'Hey', soundRoman: 'h', exampleWordNative: 'ہاتھی', exampleWordRoman: 'Haathi', exampleMeaning: 'Elephant' },
  { id: 'u-hamza', language: 'urdu', letterNative: 'ء', letterName: 'Hamza', soundRoman: 'a', exampleWordNative: 'چائے', exampleWordRoman: 'Chaye', exampleMeaning: 'Tea' },
  { id: 'u-chhoti-yay', language: 'urdu', letterNative: 'ی', letterName: 'Chhoti Yay', soundRoman: 'y', exampleWordNative: 'یکہ', exampleWordRoman: 'Yakka', exampleMeaning: 'Cart' },
  { id: 'u-badi-yay', language: 'urdu', letterNative: 'ے', letterName: 'Badi Yay', soundRoman: 'ey', exampleWordNative: 'کپڑے', exampleWordRoman: 'Kapray', exampleMeaning: 'Clothes' },

  // --- MARATHI LETTERS (मराठी मुळाक्षरे) ---
  { id: 'm-a', language: 'marathi', letterNative: 'अ', letterName: 'A (अ)', soundRoman: 'a', exampleWordNative: 'अननस', exampleWordRoman: 'Ananas', exampleMeaning: 'Pineapple' },
  { id: 'm-aa', language: 'marathi', letterNative: 'आ', letterName: 'Aa (आ)', soundRoman: 'aa', exampleWordNative: 'आई / आंबा', exampleWordRoman: 'Aai / Aamba', exampleMeaning: 'Mother / Mango' },
  { id: 'm-i', language: 'marathi', letterNative: 'इ', letterName: 'I (इ)', soundRoman: 'i', exampleWordNative: 'इमारत', exampleWordRoman: 'Imaarat', exampleMeaning: 'Building' },
  { id: 'm-ee', language: 'marathi', letterNative: 'ई', letterName: 'Ee (ई)', soundRoman: 'ee', exampleWordNative: 'ईडलिंबू', exampleWordRoman: 'Eedlimboo', exampleMeaning: 'Sweet Lime' },
  { id: 'm-u', language: 'marathi', letterNative: 'उ', letterName: 'U (उ)', soundRoman: 'u', exampleWordNative: 'उखळ', exampleWordRoman: 'Ukhal', exampleMeaning: 'Mortar' },
  { id: 'm-oo', language: 'marathi', letterNative: 'ऊ', letterName: 'Oo (ऊ)', soundRoman: 'oo', exampleWordNative: 'ऊस', exampleWordRoman: 'Oos', exampleMeaning: 'Sugarcane' },
  { id: 'm-e', language: 'marathi', letterNative: 'ए', letterName: 'E (ए)', soundRoman: 'e', exampleWordNative: 'एक', exampleWordRoman: 'Ek', exampleMeaning: 'Number One (1)' },
  { id: 'm-ai', language: 'marathi', letterNative: 'ऐ', letterName: 'Ai (ऐ)', soundRoman: 'ai', exampleWordNative: 'ऐरण', exampleWordRoman: 'Airan', exampleMeaning: 'Anvil' },
  { id: 'm-o', language: 'marathi', letterNative: 'ओ', letterName: 'O (ओ)', soundRoman: 'o', exampleWordNative: 'ओठ', exampleWordRoman: 'Oth', exampleMeaning: 'Lips' },
  { id: 'm-au', language: 'marathi', letterNative: 'औ', letterName: 'Au (औ)', soundRoman: 'au', exampleWordNative: 'औषध', exampleWordRoman: 'Aushadh', exampleMeaning: 'Medicine' },
  { id: 'm-k', language: 'marathi', letterNative: 'क', letterName: 'Ka (क)', soundRoman: 'k', exampleWordNative: 'कमळ', exampleWordRoman: 'Kamal', exampleMeaning: 'Lotus' },
  { id: 'm-kh', language: 'marathi', letterNative: 'ख', letterName: 'Kha (ख)', soundRoman: 'kh', exampleWordNative: 'खडू', exampleWordRoman: 'Khadu', exampleMeaning: 'Chalk' },
  { id: 'm-g', language: 'marathi', letterNative: 'ग', letterName: 'Ga (ग)', soundRoman: 'g', exampleWordNative: 'गवत', exampleWordRoman: 'Gavat', exampleMeaning: 'Grass' },
  { id: 'm-gh', language: 'marathi', letterNative: 'घ', letterName: 'Gha (घ)', soundRoman: 'gh', exampleWordNative: 'घर', exampleWordRoman: 'Ghar', exampleMeaning: 'Home' },
  { id: 'm-ch', language: 'marathi', letterNative: 'च', letterName: 'Cha (च)', soundRoman: 'ch', exampleWordNative: 'चमचा', exampleWordRoman: 'Chamcha', exampleMeaning: 'Spoon' },
  { id: 'm-chh', language: 'marathi', letterNative: 'छ', letterName: 'Chha (छ)', soundRoman: 'chh', exampleWordNative: 'छत्री', exampleWordRoman: 'Chhatri', exampleMeaning: 'Umbrella' },
  { id: 'm-j', language: 'marathi', letterNative: 'ज', letterName: 'Ja (ज)', soundRoman: 'j', exampleWordNative: 'जहाज / जल', exampleWordRoman: 'Jahaaz / Jal', exampleMeaning: 'Ship / Water' },
  { id: 'm-jh', language: 'marathi', letterNative: 'झ', letterName: 'Jha (झ)', soundRoman: 'jh', exampleWordNative: 'झाड', exampleWordRoman: 'Jhaad', exampleMeaning: 'Tree' },
  { id: 'm-tt', language: 'marathi', letterNative: 'ट', letterName: 'Tta (ट)', soundRoman: 'T', exampleWordNative: 'टोमॅटो', exampleWordRoman: 'Tomato', exampleMeaning: 'Tomato' },
  { id: 'm-tth', language: 'marathi', letterNative: 'ठ', letterName: 'Ttha (ठ)', soundRoman: 'Th', exampleWordNative: 'ठसा', exampleWordRoman: 'Thasa', exampleMeaning: 'Stamp' },
  { id: 'm-dd', language: 'marathi', letterNative: 'ड', letterName: 'Dda (ड)', soundRoman: 'D', exampleWordNative: 'डबा', exampleWordRoman: 'Daba', exampleMeaning: 'Tiffin Box' },
  { id: 'm-ddh', language: 'marathi', letterNative: 'ढ', letterName: 'Ddha (ढ)', soundRoman: 'Dh', exampleWordNative: 'ढग', exampleWordRoman: 'Dhag', exampleMeaning: 'Cloud' },
  { id: 'm-nn', language: 'marathi', letterNative: 'ण', letterName: 'Nna (ण)', soundRoman: 'N', exampleWordNative: 'बाण', exampleWordRoman: 'Baan', exampleMeaning: 'Arrow' },
  { id: 'm-t', language: 'marathi', letterNative: 'त', letterName: 'Ta (त)', soundRoman: 't', exampleWordNative: 'तबला', exampleWordRoman: 'Tabla', exampleMeaning: 'Tabla' },
  { id: 'm-th', language: 'marathi', letterNative: 'थ', letterName: 'Tha (थ)', soundRoman: 'th', exampleWordNative: 'थवा', exampleWordRoman: 'Thava', exampleMeaning: 'Flock of Birds' },
  { id: 'm-d', language: 'marathi', letterNative: 'द', letterName: 'Da (द)', soundRoman: 'd', exampleWordNative: 'दप्तर', exampleWordRoman: 'Daptar', exampleMeaning: 'School Bag' },
  { id: 'm-dh', language: 'marathi', letterNative: 'ध', letterName: 'Dha (ध)', soundRoman: 'dh', exampleWordNative: 'धनुष्य', exampleWordRoman: 'Dhanushya', exampleMeaning: 'Bow' },
  { id: 'm-n', language: 'marathi', letterNative: 'न', letterName: 'Na (न)', soundRoman: 'n', exampleWordNative: 'नळ', exampleWordRoman: 'Nal', exampleMeaning: 'Water Tap' },
  { id: 'm-p', language: 'marathi', letterNative: 'प', letterName: 'Pa (प)', soundRoman: 'p', exampleWordNative: 'पतंग', exampleWordRoman: 'Patang', exampleMeaning: 'Kite' },
  { id: 'm-ph', language: 'marathi', letterNative: 'फ', letterName: 'Pha (फ)', soundRoman: 'ph', exampleWordNative: 'फळ', exampleWordRoman: 'Phal', exampleMeaning: 'Fruit' },
  { id: 'm-b', language: 'marathi', letterNative: 'ब', letterName: 'Ba (ब)', soundRoman: 'b', exampleWordNative: 'बदक', exampleWordRoman: 'Badak', exampleMeaning: 'Duck' },
  { id: 'm-bh', language: 'marathi', letterNative: 'भ', letterName: 'Bha (भ)', soundRoman: 'bh', exampleWordNative: 'भटजी', exampleWordRoman: 'Bhatji', exampleMeaning: 'Scholar' },
  { id: 'm-m', language: 'marathi', letterNative: 'म', letterName: 'Ma (म)', soundRoman: 'm', exampleWordNative: 'मगर / मासा', exampleWordRoman: 'Magar / Maasa', exampleMeaning: 'Crocodile / Fish' },
  { id: 'm-y', language: 'marathi', letterNative: 'य', letterName: 'Ya (य)', soundRoman: 'y', exampleWordNative: 'यज्ञ', exampleWordRoman: 'Yadnya', exampleMeaning: 'Yagya' },
  { id: 'm-r', language: 'marathi', letterNative: 'र', letterName: 'Ra (र)', soundRoman: 'r', exampleWordNative: 'रथ', exampleWordRoman: 'Rath', exampleMeaning: 'Chariot' },
  { id: 'm-l', language: 'marathi', letterNative: 'ल', letterName: 'La (ल)', soundRoman: 'l', exampleWordNative: 'लसूण', exampleWordRoman: 'Lasoon', exampleMeaning: 'Garlic' },
  { id: 'm-v', language: 'marathi', letterNative: 'व', letterName: 'Va (व)', soundRoman: 'v', exampleWordNative: 'वजन / वड', exampleWordRoman: 'Vajan / Vad', exampleMeaning: 'Weight / Banyan' },
  { id: 'm-sh', language: 'marathi', letterNative: 'श', letterName: 'Sha (श)', soundRoman: 'sh', exampleWordNative: 'शहामृग', exampleWordRoman: 'Shahamrug', exampleMeaning: 'Ostrich' },
  { id: 'm-ssh', language: 'marathi', letterNative: 'ष', letterName: 'Ssha (ष)', soundRoman: 'ssh', exampleWordNative: 'षट्कोन', exampleWordRoman: 'Shatkon', exampleMeaning: 'Hexagon' },
  { id: 'm-s', language: 'marathi', letterNative: 'स', letterName: 'Sa (स)', soundRoman: 's', exampleWordNative: 'ससा', exampleWordRoman: 'Sasa', exampleMeaning: 'Rabbit' },
  { id: 'm-h', language: 'marathi', letterNative: 'ह', letterName: 'Ha (ह)', soundRoman: 'h', exampleWordNative: 'हत्ती', exampleWordRoman: 'Hatti', exampleMeaning: 'Elephant' },
  { id: 'm-ll', language: 'marathi', letterNative: 'ळ', letterName: 'Lla (ळ)', soundRoman: 'll', exampleWordNative: 'बाळ', exampleWordRoman: 'Baal', exampleMeaning: 'Baby' },
  { id: 'm-ksh', language: 'marathi', letterNative: 'क्ष', letterName: 'Ksha (क्ष)', soundRoman: 'ksh', exampleWordNative: 'क्षत्रिय', exampleWordRoman: 'Kshatriya', exampleMeaning: 'Warrior' },
  { id: 'm-dny', language: 'marathi', letterNative: 'ज्ञ', letterName: 'Dnya (ज्ञ)', soundRoman: 'dny', exampleWordNative: 'ज्ञान', exampleWordRoman: 'Gyaan', exampleMeaning: 'Knowledge' },

  // --- HINDI LETTERS (हिंदी वर्णमाला: स्वर व व्यंजन) ---
  { id: 'h-a', language: 'hindi', letterNative: 'अ', letterName: 'A (अ)', soundRoman: 'a', exampleWordNative: 'अनार', exampleWordRoman: 'Anaar', exampleMeaning: 'Pomegranate' },
  { id: 'h-aa', language: 'hindi', letterNative: 'आ', letterName: 'Aa (आ)', soundRoman: 'aa', exampleWordNative: 'आम', exampleWordRoman: 'Aam', exampleMeaning: 'Mango' },
  { id: 'h-i', language: 'hindi', letterNative: 'इ', letterName: 'I (इ)', soundRoman: 'i', exampleWordNative: 'इमली', exampleWordRoman: 'Imli', exampleMeaning: 'Tamarind' },
  { id: 'h-ee', language: 'hindi', letterNative: 'ई', letterName: 'Ee (ई)', soundRoman: 'ee', exampleWordNative: 'ईख', exampleWordRoman: 'Eekh', exampleMeaning: 'Sugarcane' },
  { id: 'h-u', language: 'hindi', letterNative: 'उ', letterName: 'U (उ)', soundRoman: 'u', exampleWordNative: 'उल्लू', exampleWordRoman: 'Ullu', exampleMeaning: 'Owl' },
  { id: 'h-oo', language: 'hindi', letterNative: 'ऊ', letterName: 'Oo (ऊ)', soundRoman: 'oo', exampleWordNative: 'ऊन', exampleWordRoman: 'Oon', exampleMeaning: 'Wool' },
  { id: 'h-ri', language: 'hindi', letterNative: 'ऋ', letterName: 'Ri (ऋ)', soundRoman: 'ri', exampleWordNative: 'ऋषि', exampleWordRoman: 'Rishi', exampleMeaning: 'Sage' },
  { id: 'h-e', language: 'hindi', letterNative: 'ए', letterName: 'E (ए)', soundRoman: 'e', exampleWordNative: 'एड़ी', exampleWordRoman: 'Aedi', exampleMeaning: 'Heel' },
  { id: 'h-ai', language: 'hindi', letterNative: 'ऐ', letterName: 'Ai (ऐ)', soundRoman: 'ai', exampleWordNative: 'ऐनक', exampleWordRoman: 'Ainak', exampleMeaning: 'Spectacles' },
  { id: 'h-o', language: 'hindi', letterNative: 'ओ', letterName: 'O (ओ)', soundRoman: 'o', exampleWordNative: 'ओखली', exampleWordRoman: 'Okhli', exampleMeaning: 'Mortar' },
  { id: 'h-au', language: 'hindi', letterNative: 'औ', letterName: 'Au (औ)', soundRoman: 'au', exampleWordNative: 'औरत', exampleWordRoman: 'Aurat', exampleMeaning: 'Woman' },
  { id: 'h-am', language: 'hindi', letterNative: 'अं', letterName: 'Am (अं)', soundRoman: 'am', exampleWordNative: 'अंगूर', exampleWordRoman: 'Angoor', exampleMeaning: 'Grapes' },
  { id: 'h-aha', language: 'hindi', letterNative: 'अः', letterName: 'Aha (अः)', soundRoman: 'aha', exampleWordNative: 'प्रातः', exampleWordRoman: 'Praatah', exampleMeaning: 'Morning' },
  { id: 'h-k', language: 'hindi', letterNative: 'क', letterName: 'Ka (क)', soundRoman: 'k', exampleWordNative: 'कमल', exampleWordRoman: 'Kamal', exampleMeaning: 'Lotus' },
  { id: 'h-kh', language: 'hindi', letterNative: 'ख', letterName: 'Kha (ख)', soundRoman: 'kh', exampleWordNative: 'खरगोश', exampleWordRoman: 'Khargosh', exampleMeaning: 'Rabbit' },
  { id: 'h-g', language: 'hindi', letterNative: 'ग', letterName: 'Ga (ग)', soundRoman: 'g', exampleWordNative: 'गमला', exampleWordRoman: 'Gamla', exampleMeaning: 'Flowerpot' },
  { id: 'h-gh', language: 'hindi', letterNative: 'घ', letterName: 'Gha (घ)', soundRoman: 'gh', exampleWordNative: 'घर', exampleWordRoman: 'Ghar', exampleMeaning: 'House' },
  { id: 'h-nga', language: 'hindi', letterNative: 'ङ', letterName: 'Nga (ङ)', soundRoman: 'nga', exampleWordNative: 'वाङ्मय', exampleWordRoman: 'Vangmay', exampleMeaning: 'Literature' },
  { id: 'h-ch', language: 'hindi', letterNative: 'च', letterName: 'Cha (च)', soundRoman: 'ch', exampleWordNative: 'चम्मच', exampleWordRoman: 'Chammach', exampleMeaning: 'Spoon' },
  { id: 'h-chh', language: 'hindi', letterNative: 'छ', letterName: 'Chha (छ)', soundRoman: 'chh', exampleWordNative: 'छतरी', exampleWordRoman: 'Chhatri', exampleMeaning: 'Umbrella' },
  { id: 'h-j', language: 'hindi', letterNative: 'ज', letterName: 'Ja (ज)', soundRoman: 'j', exampleWordNative: 'जहाज', exampleWordRoman: 'Jahaaz', exampleMeaning: 'Ship' },
  { id: 'h-jh', language: 'hindi', letterNative: 'झ', letterName: 'Jha (झ)', soundRoman: 'jh', exampleWordNative: 'झंडा', exampleWordRoman: 'Jhanda', exampleMeaning: 'Flag' },
  { id: 'h-nya', language: 'hindi', letterNative: 'ञ', letterName: 'Nya (ञ)', soundRoman: 'nya', exampleWordNative: 'पंच', exampleWordRoman: 'Panch', exampleMeaning: 'Council' },
  { id: 'h-tt', language: 'hindi', letterNative: 'ट', letterName: 'Ta (ट)', soundRoman: 'tt', exampleWordNative: 'टमाटर', exampleWordRoman: 'Tamaatar', exampleMeaning: 'Tomato' },
  { id: 'h-tth', language: 'hindi', letterNative: 'ठ', letterName: 'Tha (ठ)', soundRoman: 'tth', exampleWordNative: 'ठठेरा', exampleWordRoman: 'Thathera', exampleMeaning: 'Tinsmith' },
  { id: 'h-dd', language: 'hindi', letterNative: 'ड', letterName: 'Da (ड)', soundRoman: 'dd', exampleWordNative: 'डमरू', exampleWordRoman: 'Damroo', exampleMeaning: 'Small Drum' },
  { id: 'h-ddh', language: 'hindi', letterNative: 'ढ', letterName: 'Dha (ढ)', soundRoman: 'ddh', exampleWordNative: 'ढक्कन', exampleWordRoman: 'Dhakkan', exampleMeaning: 'Lid' },
  { id: 'h-nna', language: 'hindi', letterNative: 'ण', letterName: 'Nna (ण)', soundRoman: 'nna', exampleWordNative: 'बाण', exampleWordRoman: 'Baan', exampleMeaning: 'Arrow' },
  { id: 'h-t', language: 'hindi', letterNative: 'त', letterName: 'Ta (त)', soundRoman: 't', exampleWordNative: 'तरबूज', exampleWordRoman: 'Tarbooz', exampleMeaning: 'Watermelon' },
  { id: 'h-th', language: 'hindi', letterNative: 'थ', letterName: 'Tha (थ)', soundRoman: 'th', exampleWordNative: 'थर्मस', exampleWordRoman: 'Thermos', exampleMeaning: 'Flask' },
  { id: 'h-d', language: 'hindi', letterNative: 'द', letterName: 'Da (द)', soundRoman: 'd', exampleWordNative: 'दवात', exampleWordRoman: 'Dawaat', exampleMeaning: 'Inkpot' },
  { id: 'h-dh', language: 'hindi', letterNative: 'ध', letterName: 'Dha (ध)', soundRoman: 'dh', exampleWordNative: 'धनुष', exampleWordRoman: 'Dhanush', exampleMeaning: 'Bow' },
  { id: 'h-n', language: 'hindi', letterNative: 'न', letterName: 'Na (न)', soundRoman: 'n', exampleWordNative: 'नल', exampleWordRoman: 'Nal', exampleMeaning: 'Water Tap' },
  { id: 'h-p', language: 'hindi', letterNative: 'प', letterName: 'Pa (प)', soundRoman: 'p', exampleWordNative: 'पतंग', exampleWordRoman: 'Patang', exampleMeaning: 'Kite' },
  { id: 'h-ph', language: 'hindi', letterNative: 'फ', letterName: 'Pha / Fa (फ)', soundRoman: 'ph', exampleWordNative: 'फल', exampleWordRoman: 'Fal', exampleMeaning: 'Fruit' },
  { id: 'h-b', language: 'hindi', letterNative: 'ब', letterName: 'Ba (ब)', soundRoman: 'b', exampleWordNative: 'बत्तख', exampleWordRoman: 'Battakh', exampleMeaning: 'Duck' },
  { id: 'h-bh', language: 'hindi', letterNative: 'भ', letterName: 'Bha (भ)', soundRoman: 'bh', exampleWordNative: 'भालू', exampleWordRoman: 'Bhaalu', exampleMeaning: 'Bear' },
  { id: 'h-m', language: 'hindi', letterNative: 'म', letterName: 'Ma (म)', soundRoman: 'm', exampleWordNative: 'मछली', exampleWordRoman: 'Machhli', exampleMeaning: 'Fish' },
  { id: 'h-y', language: 'hindi', letterNative: 'य', letterName: 'Ya (य)', soundRoman: 'y', exampleWordNative: 'यज्ञ', exampleWordRoman: 'Yagya', exampleMeaning: 'Sacred Fire' },
  { id: 'h-r', language: 'hindi', letterNative: 'र', letterName: 'Ra (र)', soundRoman: 'r', exampleWordNative: 'रथ', exampleWordRoman: 'Rath', exampleMeaning: 'Chariot' },
  { id: 'h-l', language: 'hindi', letterNative: 'ल', letterName: 'La (ल)', soundRoman: 'l', exampleWordNative: 'लट्टू', exampleWordRoman: 'Lattoo', exampleMeaning: 'Spinning Top' },
  { id: 'h-v', language: 'hindi', letterNative: 'व', letterName: 'Va (व)', soundRoman: 'v', exampleWordNative: 'वन', exampleWordRoman: 'Van', exampleMeaning: 'Forest' },
  { id: 'h-sh', language: 'hindi', letterNative: 'श', letterName: 'Sha (श)', soundRoman: 'sh', exampleWordNative: 'शलजम', exampleWordRoman: 'Shaljam', exampleMeaning: 'Turnip' },
  { id: 'h-ssh', language: 'hindi', letterNative: 'ष', letterName: 'Ssha (ष)', soundRoman: 'ssh', exampleWordNative: 'षट्कोण', exampleWordRoman: 'Shatkon', exampleMeaning: 'Hexagon' },
  { id: 'h-s', language: 'hindi', letterNative: 'स', letterName: 'Sa (स)', soundRoman: 's', exampleWordNative: 'सपेरा', exampleWordRoman: 'Sapera', exampleMeaning: 'Snake Charmer' },
  { id: 'h-h', language: 'hindi', letterNative: 'ह', letterName: 'Ha (ह)', soundRoman: 'h', exampleWordNative: 'हाथी', exampleWordRoman: 'Haathi', exampleMeaning: 'Elephant' },
  { id: 'h-ksh', language: 'hindi', letterNative: 'क्ष', letterName: 'Ksha (क्ष)', soundRoman: 'ksh', exampleWordNative: 'क्षत्रिय', exampleWordRoman: 'Kshatriya', exampleMeaning: 'Warrior' },
  { id: 'h-tra', language: 'hindi', letterNative: 'त्र', letterName: 'Tra (त्र)', soundRoman: 'tra', exampleWordNative: 'त्रिशूल', exampleWordRoman: 'Trishool', exampleMeaning: 'Trident' },
  { id: 'h-gya', language: 'hindi', letterNative: 'ज्ञ', letterName: 'Gya (ज्ञ)', soundRoman: 'gya', exampleWordNative: 'ज्ञानी', exampleWordRoman: 'Gyaani', exampleMeaning: 'Wise Scholar' },
  { id: 'h-shra', language: 'hindi', letterNative: 'श्र', letterName: 'Shra (श्र)', soundRoman: 'shra', exampleWordNative: 'श्रमिक', exampleWordRoman: 'Shramik', exampleMeaning: 'Hard Worker' },

  // --- ENGLISH LETTERS (A to Z Phonics) ---
  { id: 'e-a', language: 'english', letterNative: 'Aa', letterName: 'A (Short æ / Long eɪ)', soundRoman: 'æ', exampleWordNative: 'Apple', exampleWordRoman: 'apple', exampleMeaning: 'Apple Fruit' },
  { id: 'e-b', language: 'english', letterNative: 'Bb', letterName: 'B (/b/)', soundRoman: 'b', exampleWordNative: 'Ball', exampleWordRoman: 'ball', exampleMeaning: 'Toy Ball' },
  { id: 'e-c', language: 'english', letterNative: 'Cc', letterName: 'C (/k/, /s/)', soundRoman: 'k', exampleWordNative: 'Cat', exampleWordRoman: 'cat', exampleMeaning: 'Pet Cat' },
  { id: 'e-d', language: 'english', letterNative: 'Dd', letterName: 'D (/d/)', soundRoman: 'd', exampleWordNative: 'Dog', exampleWordRoman: 'dog', exampleMeaning: 'Pet Dog' },
  { id: 'e-e', language: 'english', letterNative: 'Ee', letterName: 'E (Short e / Long iː)', soundRoman: 'e', exampleWordNative: 'Egg', exampleWordRoman: 'egg', exampleMeaning: 'Bird Egg' },
  { id: 'e-f', language: 'english', letterNative: 'Ff', letterName: 'F (/f/)', soundRoman: 'f', exampleWordNative: 'Fish', exampleWordRoman: 'fish', exampleMeaning: 'Water Fish' },
  { id: 'e-g', language: 'english', letterNative: 'Gg', letterName: 'G (/ɡ/, /dʒ/)', soundRoman: 'g', exampleWordNative: 'Goat', exampleWordRoman: 'goat', exampleMeaning: 'Farm Goat' },
  { id: 'e-h', language: 'english', letterNative: 'Hh', letterName: 'H (/h/)', soundRoman: 'h', exampleWordNative: 'Hat', exampleWordRoman: 'hat', exampleMeaning: 'Head Cap' },
  { id: 'e-i', language: 'english', letterNative: 'Ii', letterName: 'I (Short ɪ / Long aɪ)', soundRoman: 'ɪ', exampleWordNative: 'Ink', exampleWordRoman: 'ink', exampleMeaning: 'Writing Ink' },
  { id: 'e-j', language: 'english', letterNative: 'Jj', letterName: 'J (/dʒ/)', soundRoman: 'dʒ', exampleWordNative: 'Jug', exampleWordRoman: 'jug', exampleMeaning: 'Water Jug' },
  { id: 'e-k', language: 'english', letterNative: 'Kk', letterName: 'K (/k/)', soundRoman: 'k', exampleWordNative: 'Kite', exampleWordRoman: 'kite', exampleMeaning: 'Paper Kite' },
  { id: 'e-l', language: 'english', letterNative: 'Ll', letterName: 'L (/l/)', soundRoman: 'l', exampleWordNative: 'Lion', exampleWordRoman: 'lion', exampleMeaning: 'King of Jungle' },
  { id: 'e-m', language: 'english', letterNative: 'Mm', letterName: 'M (/m/)', soundRoman: 'm', exampleWordNative: 'Mango', exampleWordRoman: 'mango', exampleMeaning: 'Sweet Mango' },
  { id: 'e-n', language: 'english', letterNative: 'Nn', letterName: 'N (/n/)', soundRoman: 'n', exampleWordNative: 'Nest', exampleWordRoman: 'nest', exampleMeaning: 'Bird Nest' },
  { id: 'e-o', language: 'english', letterNative: 'Oo', letterName: 'O (Short ɒ / Long əʊ)', soundRoman: 'ɒ', exampleWordNative: 'Orange', exampleWordRoman: 'orange', exampleMeaning: 'Orange Fruit' },
  { id: 'e-p', language: 'english', letterNative: 'Pp', letterName: 'P (/p/)', soundRoman: 'p', exampleWordNative: 'Parrot', exampleWordRoman: 'parrot', exampleMeaning: 'Green Parrot' },
  { id: 'e-q', language: 'english', letterNative: 'Qq', letterName: 'Q (/kw/)', soundRoman: 'kw', exampleWordNative: 'Queen', exampleWordRoman: 'queen', exampleMeaning: 'Royal Queen' },
  { id: 'e-r', language: 'english', letterNative: 'Rr', letterName: 'R (/r/)', soundRoman: 'r', exampleWordNative: 'Rose', exampleWordRoman: 'rose', exampleMeaning: 'Rose Flower' },
  { id: 'e-s', language: 'english', letterNative: 'Ss', letterName: 'S (/s/, /z/)', soundRoman: 's', exampleWordNative: 'Sun', exampleWordRoman: 'sun', exampleMeaning: 'Solar Sun' },
  { id: 'e-t', language: 'english', letterNative: 'Tt', letterName: 'T (/t/)', soundRoman: 't', exampleWordNative: 'Tree', exampleWordRoman: 'tree', exampleMeaning: 'Green Tree' },
  { id: 'e-u', language: 'english', letterNative: 'Uu', letterName: 'U (Short ʌ / Long juː)', soundRoman: 'ʌ', exampleWordNative: 'Umbrella', exampleWordRoman: 'umbrella', exampleMeaning: 'Rain Umbrella' },
  { id: 'e-v', language: 'english', letterNative: 'Vv', letterName: 'V (/v/)', soundRoman: 'v', exampleWordNative: 'Van', exampleWordRoman: 'van', exampleMeaning: 'Motor Vehicle' },
  { id: 'e-w', language: 'english', letterNative: 'Ww', letterName: 'W (/w/)', soundRoman: 'w', exampleWordNative: 'Watch', exampleWordRoman: 'watch', exampleMeaning: 'Wrist Watch' },
  { id: 'e-x', language: 'english', letterNative: 'Xx', letterName: 'X (/ks/)', soundRoman: 'ks', exampleWordNative: 'Xylophone', exampleWordRoman: 'xylophone', exampleMeaning: 'Musical Instrument' },
  { id: 'e-y', language: 'english', letterNative: 'Yy', letterName: 'Y (/j/, /aɪ/)', soundRoman: 'j', exampleWordNative: 'Yak', exampleWordRoman: 'yak', exampleMeaning: 'Hairy Yak' },
  { id: 'e-z', language: 'english', letterNative: 'Zz', letterName: 'Z (/z/)', soundRoman: 'z', exampleWordNative: 'Zebra', exampleWordRoman: 'zebra', exampleMeaning: 'Striped Animal' }
];

// ==========================================
// 2. READING WORDS (Do-Hurufi, Teen-Hurufi, Char-Hurufi)
// ==========================================
export const WORDS_DATA: ReadingWord[] = [
  // --- URDU DO-HURUFI (2-Letter Words - دو حرفی الفاظ) ---
  { id: 'uw-2-ab', language: 'urdu', stage: 'do_hurufi', native: 'اب', roman: 'Ab', englishMeaning: 'Now', breakdown: ['ا', 'ب'], breakdownRoman: ['Alif', 'Bay'] },
  { id: 'uw-2-rab', language: 'urdu', stage: 'do_hurufi', native: 'رب', roman: 'Rab', englishMeaning: 'Lord / Creator', breakdown: ['ر', 'ب'], breakdownRoman: ['Ray', 'Bay'] },
  { id: 'uw-2-das', language: 'urdu', stage: 'do_hurufi', native: 'دس', roman: 'Das', englishMeaning: 'Ten (10)', breakdown: ['د', 'س'], breakdownRoman: ['Daal', 'Seen'] },
  { id: 'uw-2-din', language: 'urdu', stage: 'do_hurufi', native: 'دن', roman: 'Din', englishMeaning: 'Day', breakdown: ['د', 'ن'], breakdownRoman: ['Daal', 'Noon'] },
  { id: 'uw-2-par', language: 'urdu', stage: 'do_hurufi', native: 'پر', roman: 'Par', englishMeaning: 'Feather / On', breakdown: ['پ', 'ر'], breakdownRoman: ['Pay', 'Ray'] },
  { id: 'uw-2-aag', language: 'urdu', stage: 'do_hurufi', native: 'آگ', roman: 'Aag', englishMeaning: 'Fire', breakdown: ['آ', 'گ'], breakdownRoman: ['Alif-Madd', 'Gaaf'] },
  { id: 'uw-2-aam', language: 'urdu', stage: 'do_hurufi', native: 'عام', roman: 'Aam', englishMeaning: 'Common / Mango', breakdown: ['ع', 'م'], breakdownRoman: ['Ain', 'Meem'] },
  { id: 'uw-2-aaj', language: 'urdu', stage: 'do_hurufi', native: 'آج', roman: 'Aaj', englishMeaning: 'Today', breakdown: ['آ', 'ج'], breakdownRoman: ['Alif-Madd', 'Jeem'] },
  { id: 'uw-2-dil', language: 'urdu', stage: 'do_hurufi', native: 'دل', roman: 'Dil', englishMeaning: 'Heart', breakdown: ['د', 'ل'], breakdownRoman: ['Daal', 'Laam'] },
  { id: 'uw-2-gham', language: 'urdu', stage: 'do_hurufi', native: 'غم', roman: 'Gham', englishMeaning: 'Sorrow', breakdown: ['غ', 'م'], breakdownRoman: ['Ghain', 'Meem'] },
  { id: 'uw-2-khat', language: 'urdu', stage: 'do_hurufi', native: 'خط', roman: 'Khat', englishMeaning: 'Letter', breakdown: ['خ', 'ط'], breakdownRoman: ['Kha', 'Toey'] },
  { id: 'uw-2-haq', language: 'urdu', stage: 'do_hurufi', native: 'حق', roman: 'Haq', englishMeaning: 'Truth / Right', breakdown: ['ح', 'ق'], breakdownRoman: ['Ha', 'Qaaf'] },
  { id: 'uw-2-sach', language: 'urdu', stage: 'do_hurufi', native: 'سچ', roman: 'Sach', englishMeaning: 'True', breakdown: ['س', 'چ'], breakdownRoman: ['Seen', 'Cheem'] },
  { id: 'uw-2-tum', language: 'urdu', stage: 'do_hurufi', native: 'تم', roman: 'Tum', englishMeaning: 'You', breakdown: ['ت', 'م'], breakdownRoman: ['Tay', 'Meem'] },
  { id: 'uw-2-[#ham]', language: 'urdu', stage: 'do_hurufi', native: 'ہم', roman: 'Hum', englishMeaning: 'We', breakdown: ['ہ', 'م'], breakdownRoman: ['Hey', 'Meem'] },
  { id: 'uw-2-jab', language: 'urdu', stage: 'do_hurufi', native: 'جب', roman: 'Jab', englishMeaning: 'When', breakdown: ['ج', 'ب'], breakdownRoman: ['Jeem', 'Bay'] },
  { id: 'uw-2-kab', language: 'urdu', stage: 'do_hurufi', native: 'کب', roman: 'Kab', englishMeaning: 'When?', breakdown: ['ک', 'ب'], breakdownRoman: ['Kaaf', 'Bay'] },
  { id: 'uw-2-sab', language: 'urdu', stage: 'do_hurufi', native: 'سب', roman: 'Sab', englishMeaning: 'All / Everyone', breakdown: ['س', 'ب'], breakdownRoman: ['Seen', 'Bay'] },
  { id: 'uw-2-tab', language: 'urdu', stage: 'do_hurufi', native: 'تب', roman: 'Tab', englishMeaning: 'Then', breakdown: ['ت', 'ب'], breakdownRoman: ['Tay', 'Bay'] },
  { id: 'uw-2-ras', language: 'urdu', stage: 'do_hurufi', native: 'رس', roman: 'Ras', englishMeaning: 'Juice', breakdown: ['ر', 'س'], breakdownRoman: ['Ray', 'Seen'] },
  { id: 'uw-2-qad', language: 'urdu', stage: 'do_hurufi', native: 'قد', roman: 'Qad', englishMeaning: 'Height', breakdown: ['ق', 'د'], breakdownRoman: ['Qaaf', 'Daal'] },
  { id: 'uw-2-fan', language: 'urdu', stage: 'do_hurufi', native: 'فن', roman: 'Fan', englishMeaning: 'Art / Skill', breakdown: ['ف', 'ن'], breakdownRoman: ['Fay', 'Noon'] },
  { id: 'uw-2-pul', language: 'urdu', stage: 'do_hurufi', native: 'پل', roman: 'Pul', englishMeaning: 'Bridge', breakdown: ['پ', 'ل'], breakdownRoman: ['Pay', 'Laam'] },
  { id: 'uw-2-kal', language: 'urdu', stage: 'do_hurufi', native: 'کل', roman: 'Kal', englishMeaning: 'Tomorrow / Yesterday', breakdown: ['ک', 'ل'], breakdownRoman: ['Kaaf', 'Laam'] },
  { id: 'uw-2-mil', language: 'urdu', stage: 'do_hurufi', native: 'مل', roman: 'Mil', englishMeaning: 'Meet', breakdown: ['م', 'ل'], breakdownRoman: ['Meem', 'Laam'] },
  { id: 'uw-2-so', language: 'urdu', stage: 'do_hurufi', native: 'سو', roman: 'So', englishMeaning: 'Sleep / Hundred', breakdown: ['س', 'و'], breakdownRoman: ['Seen', 'Wao'] },
  { id: 'uw-2-do', language: 'urdu', stage: 'do_hurufi', native: 'دو', roman: 'Do', englishMeaning: 'Two (2) / Give', breakdown: ['د', 'و'], breakdownRoman: ['Daal', 'Wao'] },
  { id: 'uw-2-no', language: 'urdu', stage: 'do_hurufi', native: 'نو', roman: 'No', englishMeaning: 'Nine (9) / New', breakdown: ['ن', 'و'], breakdownRoman: ['Noon', 'Wao'] },
  { id: 'uw-2-[#lo]', language: 'urdu', stage: 'do_hurufi', native: 'لو', roman: 'Lo', englishMeaning: 'Take', breakdown: ['ل', 'و'], breakdownRoman: ['Laam', 'Wao'] },
  { id: 'uw-2-ho', language: 'urdu', stage: 'do_hurufi', native: 'ہو', roman: 'Ho', englishMeaning: 'Be / Is', breakdown: ['ہ', 'و'], breakdownRoman: ['Hey', 'Wao'] },
  { id: 'uw-2-de', language: 'urdu', stage: 'do_hurufi', native: 'دے', roman: 'Dey', englishMeaning: 'Give', breakdown: ['د', 'ے'], breakdownRoman: ['Daal', 'Badi Yay'] },
  { id: 'uw-2-le', language: 'urdu', stage: 'do_hurufi', native: 'لے', roman: 'Ley', englishMeaning: 'Take', breakdown: ['ل', 'ے'], breakdownRoman: ['Laam', 'Badi Yay'] },
  { id: 'uw-2-zar', language: 'urdu', stage: 'do_hurufi', native: 'زر', roman: 'Zar', englishMeaning: 'Gold / Money', breakdown: ['ز', 'ر'], breakdownRoman: ['Zay', 'Ray'] },
  { id: 'uw-2-[#nam]', language: 'urdu', stage: 'do_hurufi', native: 'نم', roman: 'Nam', englishMeaning: 'Moist', breakdown: ['ن', 'م'], breakdownRoman: ['Noon', 'Meem'] },
  { id: 'uw-2-[#dam]', language: 'urdu', stage: 'do_hurufi', native: 'دم', roman: 'Dam', englishMeaning: 'Breath / Moment', breakdown: ['د', 'م'], breakdownRoman: ['Daal', 'Meem'] },

  // --- URDU TEEN-HURUFI (3-Letter Words - تین حرفی الفاظ) ---
  { id: 'uw-3-sabaq', language: 'urdu', stage: 'teen_hurufi', native: 'سبق', roman: 'Sabaq', englishMeaning: 'Lesson', breakdown: ['س', 'ب', 'ق'], breakdownRoman: ['Seen', 'Bay', 'Qaaf'] },
  { id: 'uw-3-qalam', language: 'urdu', stage: 'teen_hurufi', native: 'قلم', roman: 'Qalam', englishMeaning: 'Pen', breakdown: ['ق', 'ل', 'م'], breakdownRoman: ['Qaaf', 'Laam', 'Meem'] },
  { id: 'uw-3-nahar', language: 'urdu', stage: 'teen_hurufi', native: 'نہر', roman: 'Nahar', englishMeaning: 'Canal', breakdown: ['ن', 'ہ', 'ر'], breakdownRoman: ['Noon', 'Hey', 'Ray'] },
  { id: 'uw-3-watan', language: 'urdu', stage: 'teen_hurufi', native: 'وطن', roman: 'Watan', englishMeaning: 'Homeland', breakdown: ['و', 'ط', 'ن'], breakdownRoman: ['Wao', 'Toey', 'Noon'] },
  { id: 'uw-3-khabar', language: 'urdu', stage: 'teen_hurufi', native: 'خبر', roman: 'Khabar', englishMeaning: 'News', breakdown: ['خ', 'ب', 'ر'], breakdownRoman: ['Kha', 'Bay', 'Ray'] },
  { id: 'uw-3-garam', language: 'urdu', stage: 'teen_hurufi', native: 'گرم', roman: 'Garam', englishMeaning: 'Hot', breakdown: ['گ', 'ر', 'م'], breakdownRoman: ['Gaaf', 'Ray', 'Meem'] },
  { id: 'uw-3-chaman', language: 'urdu', stage: 'teen_hurufi', native: 'چمن', roman: 'Chaman', englishMeaning: 'Garden', breakdown: ['چ', 'م', 'ن'], breakdownRoman: ['Cheem', 'Meem', 'Noon'] },
  { id: 'uw-3-shahar', language: 'urdu', stage: 'teen_hurufi', native: 'شہر', roman: 'Shahar', englishMeaning: 'City', breakdown: ['ش', 'ہ', 'ر'], breakdownRoman: ['Sheen', 'Hey', 'Ray'] },
  { id: 'uw-3-amal', language: 'urdu', stage: 'teen_hurufi', native: 'عمل', roman: 'Amal', englishMeaning: 'Action / Practice', breakdown: ['ع', 'م', 'ل'], breakdownRoman: ['Ain', 'Meem', 'Laam'] },
  { id: 'uw-3-safar', language: 'urdu', stage: 'teen_hurufi', native: 'سفر', roman: 'Safar', englishMeaning: 'Journey', breakdown: ['س', 'ف', 'ر'], breakdownRoman: ['Seen', 'Fay', 'Ray'] },
  { id: 'uw-3-nazam', language: 'urdu', stage: 'teen_hurufi', native: 'نظم', roman: 'Nazam', englishMeaning: 'Poem / Discipline', breakdown: ['ن', 'ظ', 'م'], breakdownRoman: ['Noon', 'Zoey', 'Meem'] },
  { id: 'uw-3-ilm', language: 'urdu', stage: 'teen_hurufi', native: 'علم', roman: 'Ilm', englishMeaning: 'Knowledge', breakdown: ['ع', 'ل', 'م'], breakdownRoman: ['Ain', 'Laam', 'Meem'] },
  { id: 'uw-3-[#aqal]', language: 'urdu', stage: 'teen_hurufi', native: 'عقل', roman: 'Aqal', englishMeaning: 'Wisdom / Intellect', breakdown: ['ع', 'ق', 'ل'], breakdownRoman: ['Ain', 'Qaaf', 'Laam'] },
  { id: 'uw-3-adab', language: 'urdu', stage: 'teen_hurufi', native: 'ادب', roman: 'Adab', englishMeaning: 'Respect / Literature', breakdown: ['ا', 'د', 'ب'], breakdownRoman: ['Alif', 'Daal', 'Bay'] },
  { id: 'uw-3-karam', language: 'urdu', stage: 'teen_hurufi', native: 'کرم', roman: 'Karam', englishMeaning: 'Kindness', breakdown: ['ک', 'ر', 'م'], breakdownRoman: ['Kaaf', 'Ray', 'Meem'] },
  { id: 'uw-3-raham', language: 'urdu', stage: 'teen_hurufi', native: 'رحم', roman: 'Raham', englishMeaning: 'Mercy', breakdown: ['ر', 'ح', 'م'], breakdownRoman: ['Ray', 'Ha', 'Meem'] },
  { id: 'uw-3-shukr', language: 'urdu', stage: 'teen_hurufi', native: 'شکر', roman: 'Shukr', englishMeaning: 'Gratitude', breakdown: ['ش', 'ک', 'ر'], breakdownRoman: ['Sheen', 'Kaaf', 'Ray'] },
  { id: 'uw-3-fikr', language: 'urdu', stage: 'teen_hurufi', native: 'فکر', roman: 'Fikr', englishMeaning: 'Thought / Care', breakdown: ['ف', 'ک', 'ر'], breakdownRoman: ['Fay', 'Kaaf', 'Ray'] },
  { id: 'uw-3-sabr', language: 'urdu', stage: 'teen_hurufi', native: 'صبر', roman: 'Sabr', englishMeaning: 'Patience', breakdown: ['ص', 'ب', 'ر'], breakdownRoman: ['Suad', 'Bay', 'Ray'] },
  { id: 'uw-3-hukm', language: 'urdu', stage: 'teen_hurufi', native: 'حکم', roman: 'Hukm', englishMeaning: 'Command / Order', breakdown: ['ح', 'ک', 'م'], breakdownRoman: ['Ha', 'Kaaf', 'Meem'] },
  { id: 'uw-3-qadam', language: 'urdu', stage: 'teen_hurufi', native: 'قدم', roman: 'Qadam', englishMeaning: 'Step / Footstep', breakdown: ['ق', 'د', 'م'], breakdownRoman: ['Qaaf', 'Daal', 'Meem'] },
  { id: 'uw-3-jism', language: 'urdu', stage: 'teen_hurufi', native: 'جسم', roman: 'Jism', englishMeaning: 'Body', breakdown: ['ج', 'س', 'م'], breakdownRoman: ['Jeem', 'Seen', 'Meem'] },
  { id: 'uw-3-[#rooh]', language: 'urdu', stage: 'teen_hurufi', native: 'روح', roman: 'Rooh', englishMeaning: 'Soul', breakdown: ['ر', 'و', 'ح'], breakdownRoman: ['Ray', 'Wao', 'Ha'] },
  { id: 'uw-3-barf', language: 'urdu', stage: 'teen_hurufi', native: 'برف', roman: 'Barf', englishMeaning: 'Snow / Ice', breakdown: ['ب', 'ر', 'ف'], breakdownRoman: ['Bay', 'Ray', 'Fay'] },
  { id: 'uw-3-subah', language: 'urdu', stage: 'teen_hurufi', native: 'صبح', roman: 'Subah', englishMeaning: 'Morning', breakdown: ['ص', 'ب', 'ح'], breakdownRoman: ['Suad', 'Bay', 'Ha'] },
  { id: 'uw-3-[#shaam]', language: 'urdu', stage: 'teen_hurufi', native: 'شام', roman: 'Shaam', englishMeaning: 'Evening', breakdown: ['ش', 'ا', 'م'], breakdownRoman: ['Sheen', 'Alif', 'Meem'] },
  { id: 'uw-3-kaam', language: 'urdu', stage: 'teen_hurufi', native: 'کام', roman: 'Kaam', englishMeaning: 'Work', breakdown: ['ک', 'ا', 'م'], breakdownRoman: ['Kaaf', 'Alif', 'Meem'] },
  { id: 'uw-3-naam', language: 'urdu', stage: 'teen_hurufi', native: 'نام', roman: 'Naam', englishMeaning: 'Name', breakdown: ['ن', 'ا', 'م'], breakdownRoman: ['Noon', 'Alif', 'Meem'] },
  { id: 'uw-3-[#baat]', language: 'urdu', stage: 'teen_hurufi', native: 'بات', roman: 'Baat', englishMeaning: 'Talk / Word', breakdown: ['ب', 'ا', 'ت'], breakdownRoman: ['Bay', 'Alif', 'Tay'] },
  { id: 'uw-3-[#raat]', language: 'urdu', stage: 'teen_hurufi', native: 'رات', roman: 'Raat', englishMeaning: 'Night', breakdown: ['ر', 'ا', 'ت'], breakdownRoman: ['Ray', 'Alif', 'Tay'] },
  { id: 'uw-3-[#phool]', language: 'urdu', stage: 'teen_hurufi', native: 'پھول', roman: 'Phool', englishMeaning: 'Flower', breakdown: ['پھ', 'و', 'ل'], breakdownRoman: ['Phay', 'Wao', 'Laam'] },
  { id: 'uw-3-[#doodh]', language: 'urdu', stage: 'teen_hurufi', native: 'دودھ', roman: 'Doodh', englishMeaning: 'Milk', breakdown: ['د', 'و', 'دھ'], breakdownRoman: ['Daal', 'Wao', 'Dha'] },
  { id: 'uw-3-[#pani]', language: 'urdu', stage: 'teen_hurufi', native: 'پانی', roman: 'Paani', englishMeaning: 'Water', breakdown: ['پ', 'ا', 'ن', 'ی'], breakdownRoman: ['Pay', 'Alif', 'Noon', 'Yay'] },

  // --- URDU CHAR-HURUFI & MATRA (4+ Letter Words - چار حرفی اور اعراب) ---
  { id: 'uw-4-kitaab', language: 'urdu', stage: 'char_hurufi', native: 'کتاب', roman: 'Kitaab', englishMeaning: 'Book', breakdown: ['ک', 'ت', 'ا', 'ب'], breakdownRoman: ['Kaaf', 'Tay', 'Alif', 'Bay'] },
  { id: 'uw-4-baarish', language: 'urdu', stage: 'char_hurufi', native: 'بارش', roman: 'Baarish', englishMeaning: 'Rain', breakdown: ['ب', 'ا', 'ر', 'ش'], breakdownRoman: ['Bay', 'Alif', 'Ray', 'Sheen'] },
  { id: 'uw-4-gulaab', language: 'urdu', stage: 'char_hurufi', native: 'گلاب', roman: 'Gulaab', englishMeaning: 'Rose', breakdown: ['گ', 'ل', 'ا', 'ب'], breakdownRoman: ['Gaaf', 'Laam', 'Alif', 'Bay'] },
  { id: 'uw-4-kaaghaz', language: 'urdu', stage: 'char_hurufi', native: 'کاغذ', roman: 'Kaaghaz', englishMeaning: 'Paper', breakdown: ['ک', 'ا', 'غ', 'ذ'], breakdownRoman: ['Kaaf', 'Alif', 'Ghain', 'Zal'] },
  { id: 'uw-4-misaal', language: 'urdu', stage: 'char_hurufi', native: 'مثال', roman: 'Misaal', englishMeaning: 'Example', breakdown: ['م', 'ث', 'ا', 'ل'], breakdownRoman: ['Meem', 'Say', 'Alif', 'Laam'] },
  { id: 'uw-4-darakht', language: 'urdu', stage: 'char_hurufi', native: 'درخت', roman: 'Darakht', englishMeaning: 'Tree', breakdown: ['د', 'ر', 'خ', 'ت'], breakdownRoman: ['Daal', 'Ray', 'Kha', 'Tay'] },
  { id: 'uw-4-ustaad', language: 'urdu', stage: 'char_hurufi', native: 'استاد', roman: 'Ustaad', englishMeaning: 'Teacher', breakdown: ['ا', 'س', 'ت', 'ا', 'د'], breakdownRoman: ['Alif', 'Seen', 'Tay', 'Alif', 'Daal'] },
  { id: 'uw-4-school', language: 'urdu', stage: 'char_hurufi', native: 'سکول', roman: 'School', englishMeaning: 'School', breakdown: ['س', 'ک', 'و', 'ل'], breakdownRoman: ['Seen', 'Kaaf', 'Wao', 'Laam'] },
  { id: 'uw-4-titli', language: 'urdu', stage: 'char_hurufi', native: 'تتلی', roman: 'Titli', englishMeaning: 'Butterfly', breakdown: ['ت', 'ت', 'ل', 'ی'], breakdownRoman: ['Tay', 'Tay', 'Laam', 'Yay'] },
  { id: 'uw-4-machhli', language: 'urdu', stage: 'char_hurufi', native: 'مچھلی', roman: 'Machhli', englishMeaning: 'Fish', breakdown: ['م', 'چھ', 'ل', 'ی'], breakdownRoman: ['Meem', 'Chha', 'Laam', 'Yay'] },
  { id: 'uw-4-[#chaandni]', language: 'urdu', stage: 'char_hurufi', native: 'چاندنی', roman: 'Chaandni', englishMeaning: 'Moonlight', breakdown: ['چ', 'ا', 'ن', 'د', 'ن', 'ی'], breakdownRoman: ['Cheem', 'Alif', 'Noon', 'Daal', 'Noon', 'Yay'] },
  { id: 'uw-4-sooraj', language: 'urdu', stage: 'char_hurufi', native: 'سورج', roman: 'Sooraj', englishMeaning: 'Sun', breakdown: ['س', 'و', 'ر', 'ج'], breakdownRoman: ['Seen', 'Wao', 'Ray', 'Jeem'] },
  { id: 'uw-4-aasmaan', language: 'urdu', stage: 'char_hurufi', native: 'آسمان', roman: 'Aasmaan', englishMeaning: 'Sky', breakdown: ['آ', 'س', 'م', 'ا', 'ن'], breakdownRoman: ['Alif-Madd', 'Seen', 'Meem', 'Alif', 'Noon'] },
  { id: 'uw-4-zameen', language: 'urdu', stage: 'char_hurufi', native: 'زمین', roman: 'Zameen', englishMeaning: 'Earth / Ground', breakdown: ['ز', 'م', 'ی', 'ن'], breakdownRoman: ['Zay', 'Meem', 'Yay', 'Noon'] },
  { id: 'uw-4-[#mehnat]', language: 'urdu', stage: 'char_hurufi', native: 'محنت', roman: 'Mehnat', englishMeaning: 'Hard Work', breakdown: ['م', 'ح', 'ن', 'ت'], breakdownRoman: ['Meem', 'Ha', 'Noon', 'Tay'] },
  { id: 'uw-4-rahmat', language: 'urdu', stage: 'char_hurufi', native: 'رحمت', roman: 'Rahmat', englishMeaning: 'Blessing', breakdown: ['ر', 'ح', 'م', 'ت'], breakdownRoman: ['Ray', 'Ha', 'Meem', 'Tay'] },
  { id: 'uw-4-barkat', language: 'urdu', stage: 'char_hurufi', native: 'برکت', roman: 'Barkat', englishMeaning: 'Prosperity', breakdown: ['ب', 'ر', 'ک', 'ت'], breakdownRoman: ['Bay', 'Ray', 'Kaaf', 'Tay'] },
  { id: 'uw-4-khidmat', language: 'urdu', stage: 'char_hurufi', native: 'خدمت', roman: 'Khidmat', englishMeaning: 'Service', breakdown: ['خ', 'د', 'م', 'ت'], breakdownRoman: ['Kha', 'Daal', 'Meem', 'Tay'] },
  { id: 'uw-4-[#izzat]', language: 'urdu', stage: 'char_hurufi', native: 'عزت', roman: 'Izzat', englishMeaning: 'Honor / Respect', breakdown: ['ع', 'ز', 'ت'], breakdownRoman: ['Ain', 'Zay', 'Tay'] },
  { id: 'uw-4-[#mohabat]', language: 'urdu', stage: 'char_hurufi', native: 'محبت', roman: 'Mohabbat', englishMeaning: 'Love', breakdown: ['م', 'ح', 'ب', 'ت'], breakdownRoman: ['Meem', 'Ha', 'Bay', 'Tay'] },
  { id: 'uw-4-pauda', language: 'urdu', stage: 'char_hurufi', native: 'پودا', roman: 'Pauda', englishMeaning: 'Plant', breakdown: ['پ', 'و', 'د', 'ا'], breakdownRoman: ['Pay', 'Wao', 'Daal', 'Alif'] },
  { id: 'uw-4-roti', language: 'urdu', stage: 'char_hurufi', native: 'روٹی', roman: 'Roti', englishMeaning: 'Bread / Roti', breakdown: ['ر', 'و', 'ٹ', 'ی'], breakdownRoman: ['Ray', 'Wao', 'Ttay', 'Yay'] },
  { id: 'uw-4-[#gaadi]', language: 'urdu', stage: 'char_hurufi', native: 'گاڑی', roman: 'Gaadi', englishMeaning: 'Car / Train', breakdown: ['گ', 'ا', 'ڑ', 'ی'], breakdownRoman: ['Gaaf', 'Alif', 'Rray', 'Yay'] },
  { id: 'uw-4-[#chaabi]', language: 'urdu', stage: 'char_hurufi', native: 'چابی', roman: 'Chaabi', englishMeaning: 'Key', breakdown: ['چ', 'ا', 'ب', 'ی'], breakdownRoman: ['Cheem', 'Alif', 'Bay', 'Yay'] },
  { id: 'uw-4-topi', language: 'urdu', stage: 'char_hurufi', native: 'ٹوپی', roman: 'Topi', englishMeaning: 'Cap / Hat', breakdown: ['ٹ', 'و', 'پ', 'ی'], breakdownRoman: ['Ttay', 'Wao', 'Pay', 'Yay'] },
  { id: 'uw-4-kapra', language: 'urdu', stage: 'char_hurufi', native: 'کپڑا', roman: 'Kapra', englishMeaning: 'Cloth / Dress', breakdown: ['ک', 'پ', 'ڑ', 'ا'], breakdownRoman: ['Kaaf', 'Pay', 'Rray', 'Alif'] },
  { id: 'uw-4-kamra', language: 'urdu', stage: 'char_hurufi', native: 'کمرا', roman: 'Kamra', englishMeaning: 'Room', breakdown: ['ک', 'م', 'ر', 'ا'], breakdownRoman: ['Kaaf', 'Meem', 'Ray', 'Alif'] },
  { id: 'uw-4-[#khidki]', language: 'urdu', stage: 'char_hurufi', native: 'کھڑکی', roman: 'Khidki', englishMeaning: 'Window', breakdown: ['کھ', 'ڑ', 'ک', 'ی'], breakdownRoman: ['Kha', 'Rray', 'Kaaf', 'Yay'] },
  { id: 'uw-4-darwaza', language: 'urdu', stage: 'char_hurufi', native: 'دروازہ', roman: 'Darwaza', englishMeaning: 'Door', breakdown: ['د', 'ر', 'و', 'ا', 'ز', 'ہ'], breakdownRoman: ['Daal', 'Ray', 'Wao', 'Alif', 'Zay', 'Hey'] },
  { id: 'uw-4-maktab', language: 'urdu', stage: 'char_hurufi', native: 'مکتب', roman: 'Maktab', englishMeaning: 'School / Study Place', breakdown: ['م', 'ک', 'ت', 'ب'], breakdownRoman: ['Meem', 'Kaaf', 'Tay', 'Bay'] },
  { id: 'uw-4-masjid', language: 'urdu', stage: 'char_hurufi', native: 'مسجد', roman: 'Masjid', englishMeaning: 'Mosque', breakdown: ['م', 'س', 'ج', 'د'], breakdownRoman: ['Meem', 'Seen', 'Jeem', 'Daal'] },
  { id: 'uw-4-madrasa', language: 'urdu', stage: 'char_hurufi', native: 'مدرسہ', roman: 'Madrasa', englishMeaning: 'School / Academy', breakdown: ['م', 'د', 'ر', 'س', 'ہ'], breakdownRoman: ['Meem', 'Daal', 'Ray', 'Seen', 'Hey'] },
  { id: 'uw-4-taalib', language: 'urdu', stage: 'char_hurufi', native: 'طالب', roman: 'Taalib', englishMeaning: 'Student', breakdown: ['ط', 'ا', 'ل', 'ب'], breakdownRoman: ['Toey', 'Alif', 'Laam', 'Bay'] },

  // --- MARATHI 2-LETTER WORDS (१०० सोपे मराठी २ अक्षरी शब्द) ---
  ...MARATHI_2_LETTER_WORDS,

  // --- MARATHI 3-LETTER WORDS (१०० सोपे मराठी ३ अक्षरी शब्द) ---
  ...MARATHI_3_LETTER_WORDS,

  // --- MARATHI 4-LETTER & MATRA WORDS (१०० सोपे मराठी ४ अक्षरी शब्द) ---
  ...MARATHI_4_LETTER_WORDS,

  // --- HINDI 2-LETTER WORDS (१०० सरल व प्रमुख २ अक्षरी शब्द) ---
  ...HINDI_2_LETTER_WORDS,

  // --- HINDI 3-LETTER WORDS (१०० सरल व प्रमुख ३ अक्षरी शब्द) ---
  ...HINDI_3_LETTER_WORDS,

  // --- HINDI 4-LETTER & MATRA WORDS (१०० सरल व प्रमुख ४ अक्षरी शब्द) ---
  ...HINDI_4_LETTER_WORDS,

  // --- ENGLISH 2-LETTER WORDS (100 Essential Sight & Phonics Words) ---
  ...ENGLISH_2_LETTER_WORDS,

  // --- ENGLISH 3-LETTER WORDS (100 CVC & Early Reader Words) ---
  ...ENGLISH_3_LETTER_WORDS,

  // --- ENGLISH 4-LETTER & BLEND WORDS (100 Digraphs, Blends & Magic E Words) ---
  ...ENGLISH_4_LETTER_WORDS
];

// ==========================================
// 3. READING SENTENCES (سادہ جملے / सरल वाक्य)
// ==========================================
export const SENTENCES_DATA: ReadingSentence[] = [
  // --- URDU SENTENCES (25 EXCELLENT PRIMARY SCHOOL SENTENCES) ---
  {
    id: 'us-1',
    language: 'urdu',
    nativeText: 'رب کا نام لو۔',
    romanText: 'Rab ka naam lo.',
    englishMeaning: 'Remember the name of Creator.',
    words: [
      { native: 'رب', roman: 'Rab' },
      { native: 'کا', roman: 'ka' },
      { native: 'نام', roman: 'naam' },
      { native: 'لو۔', roman: 'lo.' }
    ]
  },
  {
    id: 'us-2',
    language: 'urdu',
    nativeText: 'سبق کاپی پر لکھو۔',
    romanText: 'Sabaq copy par likho.',
    englishMeaning: 'Write the lesson on notebook.',
    words: [
      { native: 'سبق', roman: 'Sabaq' },
      { native: 'کاپی', roman: 'copy' },
      { native: 'پر', roman: 'par' },
      { native: 'لکھو۔', roman: 'likho.' }
    ]
  },
  {
    id: 'us-3',
    language: 'urdu',
    nativeText: 'سچ بات کہو۔',
    romanText: 'Sach baat kaho.',
    englishMeaning: 'Always speak the truth.',
    words: [
      { native: 'سچ', roman: 'Sach' },
      { native: 'بات', roman: 'baat' },
      { native: 'کہو۔', roman: 'kaho.' }
    ]
  },
  {
    id: 'us-4',
    language: 'urdu',
    nativeText: 'قلم سے خوب لکھو۔',
    romanText: 'Qalam se khoob likho.',
    englishMeaning: 'Write beautifully with your pen.',
    words: [
      { native: 'قلم', roman: 'Qalam' },
      { native: 'سے', roman: 'se' },
      { native: 'خوب', roman: 'khoob' },
      { native: 'لکھو۔', roman: 'likho.' }
    ]
  },
  {
    id: 'us-5',
    language: 'urdu',
    nativeText: 'استاد کا ادب کرو۔',
    romanText: 'Ustaad ka adab karo.',
    englishMeaning: 'Respect your teacher.',
    words: [
      { native: 'استاد', roman: 'Ustaad' },
      { native: 'کا', roman: 'ka' },
      { native: 'ادب', roman: 'adab' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-6',
    language: 'urdu',
    nativeText: 'وقت پر سکول جاؤ۔',
    romanText: 'Waqt par school jao.',
    englishMeaning: 'Go to school on time.',
    words: [
      { native: 'وقت', roman: 'Waqt' },
      { native: 'پر', roman: 'par' },
      { native: 'سکول', roman: 'school' },
      { native: 'جاؤ۔', roman: 'jao.' }
    ]
  },
  {
    id: 'us-7',
    language: 'urdu',
    nativeText: 'صاف پانی پیو۔',
    romanText: 'Saaf paani peeyo.',
    englishMeaning: 'Drink clean water.',
    words: [
      { native: 'صاف', roman: 'Saaf' },
      { native: 'پانی', roman: 'paani' },
      { native: 'پیو۔', roman: 'peeyo.' }
    ]
  },
  {
    id: 'us-8',
    language: 'urdu',
    nativeText: 'بڑوں کی عزت کرو۔',
    romanText: 'Baron ki izzat karo.',
    englishMeaning: 'Respect elders.',
    words: [
      { native: 'بڑوں', roman: 'Baron' },
      { native: 'کی', roman: 'ki' },
      { native: 'عزت', roman: 'izzat' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-9',
    language: 'urdu',
    nativeText: 'روزانہ کتاب پڑھو۔',
    romanText: 'Rozana kitaab parho.',
    englishMeaning: 'Read books daily.',
    words: [
      { native: 'روزانہ', roman: 'Rozana' },
      { native: 'کتاب', roman: 'kitaab' },
      { native: 'پڑھو۔', roman: 'parho.' }
    ]
  },
  {
    id: 'us-10',
    language: 'urdu',
    nativeText: 'سچ بولنا اچھی عادت ہے۔',
    romanText: 'Sach bolna achhi aadat hai.',
    englishMeaning: 'Speaking truth is a good habit.',
    words: [
      { native: 'سچ', roman: 'Sach' },
      { native: 'بولنا', roman: 'bolna' },
      { native: 'اچھی', roman: 'achhi' },
      { native: 'عادت', roman: 'aadat' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-11',
    language: 'urdu',
    nativeText: 'علم حاصل کرو اور محنت کرو۔',
    romanText: 'Ilm hasil karo aur mehnat karo.',
    englishMeaning: 'Gain knowledge and work hard.',
    words: [
      { native: 'علم', roman: 'Ilm' },
      { native: 'حاصل', roman: 'hasil' },
      { native: 'کرو', roman: 'karo' },
      { native: 'اور', roman: 'aur' },
      { native: 'محنت', roman: 'mehnat' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-12',
    language: 'urdu',
    nativeText: 'اپنا سبق یاد کرو۔',
    romanText: 'Apna sabaq yaad karo.',
    englishMeaning: 'Memorize your lesson.',
    words: [
      { native: 'اپنا', roman: 'Apna' },
      { native: 'سبق', roman: 'sabaq' },
      { native: 'یاد', roman: 'yaad' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-13',
    language: 'urdu',
    nativeText: 'ہمیشہ سچ بولو اور نیکی کرو۔',
    romanText: 'Hamesha sach bolo aur neki karo.',
    englishMeaning: 'Always tell the truth and do good.',
    words: [
      { native: 'ہمیشہ', roman: 'Hamesha' },
      { native: 'سچ', roman: 'sach' },
      { native: 'بولو', roman: 'bolo' },
      { native: 'اور', roman: 'aur' },
      { native: 'نیکی', roman: 'neki' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-14',
    language: 'urdu',
    nativeText: 'درخت لگانا ثواب ہے۔',
    romanText: 'Darakht lagana sawaab hai.',
    englishMeaning: 'Planting trees is rewarding.',
    words: [
      { native: 'درخت', roman: 'Darakht' },
      { native: 'لگانا', roman: 'lagana' },
      { native: 'ثواب', roman: 'sawaab' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-15',
    language: 'urdu',
    nativeText: 'پھولوں کو مت توڑو۔',
    romanText: 'Phoolon ko mat torro.',
    englishMeaning: 'Do not pluck flowers.',
    words: [
      { native: 'پھولوں', roman: 'Phoolon' },
      { native: 'کو', roman: 'ko' },
      { native: 'مت', roman: 'mat' },
      { native: 'توڑو۔', roman: 'torro.' }
    ]
  },
  {
    id: 'us-16',
    language: 'urdu',
    nativeText: 'صبح کی سیر اچھی ہے۔',
    romanText: 'Subah ki sair achhi hai.',
    englishMeaning: 'Morning walk is good for health.',
    words: [
      { native: 'صبح', roman: 'Subah' },
      { native: 'کی', roman: 'ki' },
      { native: 'سیر', roman: 'sair' },
      { native: 'اچھی', roman: 'achhi' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-17',
    language: 'urdu',
    nativeText: 'کھانے سے پہلے ہاتھ دھوئیں۔',
    romanText: 'Khaane se pehle hath dhoyen.',
    englishMeaning: 'Wash hands before eating.',
    words: [
      { native: 'کھانے', roman: 'Khaane' },
      { native: 'سے', roman: 'se' },
      { native: 'پہلے', roman: 'pehle' },
      { native: 'ہاتھ', roman: 'hath' },
      { native: 'دھوئیں۔', roman: 'dhoyen.' }
    ]
  },
  {
    id: 'us-18',
    language: 'urdu',
    nativeText: 'اپنے دوستوں کی مدد کرو۔',
    romanText: 'Apne doston ki madad karo.',
    englishMeaning: 'Help your friends.',
    words: [
      { native: 'اپنے', roman: 'Apne' },
      { native: 'دوستوں', roman: 'doston' },
      { native: 'کی', roman: 'ki' },
      { native: 'مدد', roman: 'madad' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-19',
    language: 'urdu',
    nativeText: 'خوش رہو اور علم پھیلاؤ۔',
    romanText: 'Khush raho aur ilm phelao.',
    englishMeaning: 'Stay happy and spread knowledge.',
    words: [
      { native: 'خوش', roman: 'Khush' },
      { native: 'رہو', roman: 'raho' },
      { native: 'اور', roman: 'aur' },
      { native: 'علم', roman: 'ilm' },
      { native: 'پھیلاؤ۔', roman: 'phelao.' }
    ]
  },
  {
    id: 'us-20',
    language: 'urdu',
    nativeText: 'صفائی نصف ایمان ہے۔',
    romanText: 'Safai nisf eeman hai.',
    englishMeaning: 'Cleanliness is half of faith.',
    words: [
      { native: 'صفائی', roman: 'Safai' },
      { native: 'نصف', roman: 'nisf' },
      { native: 'ایمان', roman: 'eeman' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-21',
    language: 'urdu',
    nativeText: 'ماں باپ کی خدمت کرو۔',
    romanText: 'Maan baap ki khidmat karo.',
    englishMeaning: 'Serve your parents.',
    words: [
      { native: 'ماں', roman: 'Maan' },
      { native: 'باپ', roman: 'baap' },
      { native: 'کی', roman: 'ki' },
      { native: 'خدمت', roman: 'khidmat' },
      { native: 'کرو۔', roman: 'karo.' }
    ]
  },
  {
    id: 'us-22',
    language: 'urdu',
    nativeText: 'صبح جلدی اٹھنا اچھا ہے۔',
    romanText: 'Subah jaldi uthna achha hai.',
    englishMeaning: 'Waking up early in the morning is good.',
    words: [
      { native: 'صبح', roman: 'Subah' },
      { native: 'جلدی', roman: 'jaldi' },
      { native: 'اٹھنا', roman: 'uthna' },
      { native: 'اچھا', roman: 'achha' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-23',
    language: 'urdu',
    nativeText: 'سچی بات سب کو پسند ہے۔',
    romanText: 'Sachi baat sab ko pasand hai.',
    englishMeaning: 'Truthful words are liked by everyone.',
    words: [
      { native: 'سچی', roman: 'Sachi' },
      { native: 'بات', roman: 'baat' },
      { native: 'سب', roman: 'sab' },
      { native: 'کو', roman: 'ko' },
      { native: 'پسند', roman: 'pasand' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-24',
    language: 'urdu',
    nativeText: 'محنت کا پھل میٹھا ہوتا ہے۔',
    romanText: 'Mehnat ka phal meetha hota hai.',
    englishMeaning: 'Fruit of hard work is sweet.',
    words: [
      { native: 'محنت', roman: 'Mehnat' },
      { native: 'کا', roman: 'ka' },
      { native: 'پھل', roman: 'phal' },
      { native: 'میٹھا', roman: 'meetha' },
      { native: 'ہوتا', roman: 'hota' },
      { native: 'ہے۔', roman: 'hai.' }
    ]
  },
  {
    id: 'us-25',
    language: 'urdu',
    nativeText: 'سکول میں باقاعدگی سے آؤ۔',
    romanText: 'School mein baqaidgi se aao.',
    englishMeaning: 'Come to school regularly.',
    words: [
      { native: 'سکول', roman: 'School' },
      { native: 'میں', roman: 'mein' },
      { native: 'باقاعدگی', roman: 'baqaidgi' },
      { native: 'سے', roman: 'se' },
      { native: 'آؤ۔', roman: 'aao.' }
    ]
  },

  // --- MARATHI SENTENCES (मराठी सोपी वाक्ये) ---
  {
    id: 'ms-1',
    language: 'marathi',
    nativeText: 'घर बघ.',
    romanText: 'Ghar bagh.',
    englishMeaning: 'Look at the house.',
    words: [
      { native: 'घर', roman: 'Ghar' },
      { native: 'बघ.', roman: 'bagh.' }
    ]
  },
  {
    id: 'ms-2',
    language: 'marathi',
    nativeText: 'आई पाणी दे.',
    romanText: 'Aai paani de.',
    englishMeaning: 'Mother, give water.',
    words: [
      { native: 'आई', roman: 'Aai' },
      { native: 'पाणी', roman: 'paani' },
      { native: 'दे.', roman: 'de.' }
    ]
  },
  {
    id: 'ms-3',
    language: 'marathi',
    nativeText: 'शाळेत वेळेवर जा.',
    romanText: 'Shaalet velevar jaa.',
    englishMeaning: 'Go to school on time.',
    words: [
      { native: 'शाळेत', roman: 'Shaalet' },
      { native: 'वेळेवर', roman: 'velevar' },
      { native: 'जा.', roman: 'jaa.' }
    ]
  },
  {
    id: 'ms-4',
    language: 'marathi',
    nativeText: 'सत्य बोला.',
    romanText: 'Satya bola.',
    englishMeaning: 'Always speak the truth.',
    words: [
      { native: 'सत्य', roman: 'Satya' },
      { native: 'बोला.', roman: 'bola.' }
    ]
  },
  {
    id: 'ms-5',
    language: 'marathi',
    nativeText: 'झाडे लावा.',
    romanText: 'Jhaade laava.',
    englishMeaning: 'Plant trees.',
    words: [
      { native: 'झाडे', roman: 'Jhaade' },
      { native: 'लावा.', roman: 'laava.' }
    ]
  },
  {
    id: 'ms-6',
    language: 'marathi',
    nativeText: 'रोज अभ्यास करा.',
    romanText: 'Roz abhyaas karaa.',
    englishMeaning: 'Study every day.',
    words: [
      { native: 'रोज', roman: 'Roz' },
      { native: 'अभ्यास', roman: 'abhyaas' },
      { native: 'करा.', roman: 'karaa.' }
    ]
  },
  {
    id: 'ms-7',
    language: 'marathi',
    nativeText: 'मोठ्यांचा आदर करा.',
    romanText: 'Mothyaancha aadar karaa.',
    englishMeaning: 'Respect your elders.',
    words: [
      { native: 'मोठ्यांचा', roman: 'Mothyaancha' },
      { native: 'आदर', roman: 'aadar' },
      { native: 'करा.', roman: 'karaa.' }
    ]
  },
  {
    id: 'ms-8',
    language: 'marathi',
    nativeText: 'भारत आमचा देश आहे.',
    romanText: 'Bhaarat aamcha desh aahe.',
    englishMeaning: 'India is our country.',
    words: [
      { native: 'भारत', roman: 'Bhaarat' },
      { native: 'आमचा', roman: 'aamcha' },
      { native: 'देश', roman: 'desh' },
      { native: 'आहे.', roman: 'aahe.' }
    ]
  },

  // --- HINDI SENTENCES (हिंदी सरल वाक्य) ---
  {
    id: 'hs-1',
    language: 'hindi',
    nativeText: 'घर चल।',
    romanText: 'Ghar chal.',
    englishMeaning: 'Go home.',
    words: [
      { native: 'घर', roman: 'Ghar' },
      { native: 'चल।', roman: 'chal.' }
    ]
  },
  {
    id: 'hs-2',
    language: 'hindi',
    nativeText: 'जल भर कर रख।',
    romanText: 'Jal bhar kar rakh.',
    englishMeaning: 'Fill water and keep it.',
    words: [
      { native: 'जल', roman: 'Jal' },
      { native: 'भर', roman: 'bhar' },
      { native: 'कर', roman: 'kar' },
      { native: 'रख।', roman: 'rakh.' }
    ]
  },
  {
    id: 'hs-3',
    language: 'hindi',
    nativeText: 'सच बात कह।',
    romanText: 'Sach baat kah.',
    englishMeaning: 'Speak the truth.',
    words: [
      { native: 'सच', roman: 'Sach' },
      { native: 'बात', roman: 'baat' },
      { native: 'कह।', roman: 'kah.' }
    ]
  },
  {
    id: 'hs-4',
    language: 'hindi',
    nativeText: 'कमल का फूल सुंदर है।',
    romanText: 'Kamal ka phool sundar hai.',
    englishMeaning: 'Lotus flower is beautiful.',
    words: [
      { native: 'कमल', roman: 'Kamal' },
      { native: 'का', roman: 'ka' },
      { native: 'फूल', roman: 'phool' },
      { native: 'सुंदर', roman: 'sundar' },
      { native: 'है।', roman: 'hai.' }
    ]
  },
  {
    id: 'hs-5',
    language: 'hindi',
    nativeText: 'सड़क पर मत भाग।',
    romanText: 'Sadak par mat bhaag.',
    englishMeaning: 'Do not run on the road.',
    words: [
      { native: 'सड़क', roman: 'Sadak' },
      { native: 'पर', roman: 'par' },
      { native: 'मत', roman: 'mat' },
      { native: 'भाग।', roman: 'bhaag.' }
    ]
  },
  {
    id: 'hs-6',
    language: 'hindi',
    nativeText: 'रोज समय पर स्कूल जाओ।',
    romanText: 'Roz samay par school jaao.',
    englishMeaning: 'Go to school on time daily.',
    words: [
      { native: 'रोज', roman: 'Roz' },
      { native: 'समय', roman: 'samay' },
      { native: 'पर', roman: 'par' },
      { native: 'स्कूल', roman: 'school' },
      { native: 'जाओ।', roman: 'jaao.' }
    ]
  },
  {
    id: 'hs-7',
    language: 'hindi',
    nativeText: 'किताबें हमारी सच्ची मित्र हैं।',
    romanText: 'Kitaabein hamari sachhi mitra hain.',
    englishMeaning: 'Books are our true friends.',
    words: [
      { native: 'किताबें', roman: 'Kitaabein' },
      { native: 'हमारी', roman: 'hamari' },
      { native: 'सच्ची', roman: 'sachhi' },
      { native: 'मित्र', roman: 'mitra' },
      { native: 'हैं।', roman: 'hain.' }
    ]
  },
  {
    id: 'hs-8',
    language: 'hindi',
    nativeText: 'माता-पिता और गुरु का आदर करो।',
    romanText: 'Mata-pita aur guru ka aadar karo.',
    englishMeaning: 'Respect parents and teachers.',
    words: [
      { native: 'माता-पिता', roman: 'Mata-pita' },
      { native: 'और', roman: 'aur' },
      { native: 'गुरु', roman: 'guru' },
      { native: 'का', roman: 'ka' },
      { native: 'आदर', roman: 'aadar' },
      { native: 'करो।', roman: 'karo.' }
    ]
  },
  {
    id: 'hs-9',
    language: 'hindi',
    nativeText: 'पेड़ लगाओ और पर्यावरण बचाओ।',
    romanText: 'Ped lagao aur paryavaran bachao.',
    englishMeaning: 'Plant trees and save environment.',
    words: [
      { native: 'पेड़', roman: 'Ped' },
      { native: 'लगाओ', roman: 'lagao' },
      { native: 'और', roman: 'aur' },
      { native: 'पर्यावरण', roman: 'paryavaran' },
      { native: 'बचाओ।', roman: 'bachao.' }
    ]
  },
  {
    id: 'hs-10',
    language: 'hindi',
    nativeText: 'सत्य की हमेशा जीत होती है।',
    romanText: 'Satya ki hamesha jeet hoti hai.',
    englishMeaning: 'Truth always wins.',
    words: [
      { native: 'सत्य', roman: 'Satya' },
      { native: 'की', roman: 'ki' },
      { native: 'हमेशा', roman: 'hamesha' },
      { native: 'जीत', roman: 'jeet' },
      { native: 'होती', roman: 'hoti' },
      { native: 'है।', roman: 'hai.' }
    ]
  },
  {
    id: 'hs-11',
    language: 'hindi',
    nativeText: 'भारत हमारा प्यारा देश है।',
    romanText: 'Bharat hamara pyara desh hai.',
    englishMeaning: 'India is our beloved country.',
    words: [
      { native: 'भारत', roman: 'Bharat' },
      { native: 'हमारा', roman: 'hamara' },
      { native: 'प्यारा', roman: 'pyara' },
      { native: 'देश', roman: 'desh' },
      { native: 'है।', roman: 'hai.' }
    ]
  },
  {
    id: 'hs-12',
    language: 'hindi',
    nativeText: 'मेहनत से ही सफलता मिलती है।',
    romanText: 'Mehnat se hi safalta milti hai.',
    englishMeaning: 'Hard work brings success.',
    words: [
      { native: 'मेहनत', roman: 'Mehnat' },
      { native: 'से', roman: 'se' },
      { native: 'ही', roman: 'hi' },
      { native: 'सफलता', roman: 'safalta' },
      { native: 'मिलती', roman: 'milti' },
      { native: 'है।', roman: 'hai.' }
    ]
  },

  // --- ENGLISH SENTENCES ---
  {
    id: 'es-1',
    language: 'english',
    nativeText: 'The cat sat on the mat.',
    romanText: 'The cat sat on the mat.',
    englishMeaning: 'A cat sat on a mat.',
    words: [
      { native: 'The', roman: 'The' },
      { native: 'cat', roman: 'cat' },
      { native: 'sat', roman: 'sat' },
      { native: 'on', roman: 'on' },
      { native: 'the', roman: 'the' },
      { native: 'mat.', roman: 'mat.' }
    ]
  },
  {
    id: 'es-2',
    language: 'english',
    nativeText: 'Read your book every day.',
    romanText: 'Read your book every day.',
    englishMeaning: 'Read books daily.',
    words: [
      { native: 'Read', roman: 'Read' },
      { native: 'your', roman: 'your' },
      { native: 'book', roman: 'book' },
      { native: 'every', roman: 'every' },
      { native: 'day.', roman: 'day.' }
    ]
  },
  {
    id: 'es-3',
    language: 'english',
    nativeText: 'The sun shines in the blue sky.',
    romanText: 'The sun shines in the blue sky.',
    englishMeaning: 'Bright sun in the sky.',
    words: [
      { native: 'The', roman: 'The' },
      { native: 'sun', roman: 'sun' },
      { native: 'shines', roman: 'shines' },
      { native: 'in', roman: 'in' },
      { native: 'the', roman: 'the' },
      { native: 'blue', roman: 'blue' },
      { native: 'sky.', roman: 'sky.' }
    ]
  },
  {
    id: 'es-4',
    language: 'english',
    nativeText: 'I love to learn and play with friends.',
    romanText: 'I love to learn and play with friends.',
    englishMeaning: 'Joy of learning together.',
    words: [
      { native: 'I', roman: 'I' },
      { native: 'love', roman: 'love' },
      { native: 'to', roman: 'to' },
      { native: 'learn', roman: 'learn' },
      { native: 'and', roman: 'and' },
      { native: 'play', roman: 'play' },
      { native: 'with', roman: 'with' },
      { native: 'friends.', roman: 'friends.' }
    ]
  },
  {
    id: 'es-5',
    language: 'english',
    nativeText: 'Water the green plants daily.',
    romanText: 'Water the green plants daily.',
    englishMeaning: 'Take care of plants.',
    words: [
      { native: 'Water', roman: 'Water' },
      { native: 'the', roman: 'the' },
      { native: 'green', roman: 'green' },
      { native: 'plants', roman: 'plants' },
      { native: 'daily.', roman: 'daily.' }
    ]
  },
  {
    id: 'es-6',
    language: 'english',
    nativeText: 'Always speak the truth and be kind.',
    romanText: 'Always speak the truth and be kind.',
    englishMeaning: 'Virtue of speaking truth and kindness.',
    words: [
      { native: 'Always', roman: 'Always' },
      { native: 'speak', roman: 'speak' },
      { native: 'the', roman: 'the' },
      { native: 'truth', roman: 'truth' },
      { native: 'and', roman: 'and' },
      { native: 'be', roman: 'be' },
      { native: 'kind.', roman: 'kind.' }
    ]
  },
  {
    id: 'es-7',
    language: 'english',
    nativeText: 'Go to school on time every morning.',
    romanText: 'Go to school on time every morning.',
    englishMeaning: 'Punctuality in school.',
    words: [
      { native: 'Go', roman: 'Go' },
      { native: 'to', roman: 'to' },
      { native: 'school', roman: 'school' },
      { native: 'on', roman: 'on' },
      { native: 'time', roman: 'time' },
      { native: 'every', roman: 'every' },
      { native: 'morning.', roman: 'morning.' }
    ]
  },
  {
    id: 'es-8',
    language: 'english',
    nativeText: 'Hard work brings great success.',
    romanText: 'Hard work brings great success.',
    englishMeaning: 'Hard work always leads to success.',
    words: [
      { native: 'Hard', roman: 'Hard' },
      { native: 'work', roman: 'work' },
      { native: 'brings', roman: 'brings' },
      { native: 'great', roman: 'great' },
      { native: 'success.', roman: 'success.' }
    ]
  },
  {
    id: 'es-9',
    language: 'english',
    nativeText: 'Trees give us clean air and shade.',
    romanText: 'Trees give us clean air and shade.',
    englishMeaning: 'Importance of trees.',
    words: [
      { native: 'Trees', roman: 'Trees' },
      { native: 'give', roman: 'give' },
      { native: 'us', roman: 'us' },
      { native: 'clean', roman: 'clean' },
      { native: 'air', roman: 'air' },
      { native: 'and', roman: 'and' },
      { native: 'shade.', roman: 'shade.' }
    ]
  },
  {
    id: 'es-10',
    language: 'english',
    nativeText: 'Respect your teachers and parents.',
    romanText: 'Respect your teachers and parents.',
    englishMeaning: 'Respecting elders.',
    words: [
      { native: 'Respect', roman: 'Respect' },
      { native: 'your', roman: 'your' },
      { native: 'teachers', roman: 'teachers' },
      { native: 'and', roman: 'and' },
      { native: 'parents.', roman: 'parents.' }
    ]
  }
];

// ==========================================
// 4. READING STORIES (کہانیاں / कहानियाँ)
// ==========================================
export const STORIES_DATA: ReadingStory[] = [
  // --- URDU STORY 1: Pyasa Kauwa ---
  {
    id: 'ustory-1',
    language: 'urdu',
    titleNative: 'پیاسا کوا (The Thirsty Crow)',
    titleRoman: 'Pyasa Kauwa',
    titleEnglish: 'The Thirsty Crow',
    summary: 'A clever crow uses small stones to drink water from a tall pitcher.',
    difficulty: 'Easy',
    estimatedReadTimeSec: 60,
    paragraphs: [
      {
        textNative: 'ایک دفعہ کا ذکر ہے کہ ایک کوا بہت پیاسا تھا۔ وہ پانی کی تلاش میں ادھر ادھر اڑ رہا تھا۔',
        textRoman: 'Ek dafa ka zikr hai ke ek kauwa bohat pyasa tha. Woh paani ki talaash mein idhar udhar urr raha tha.',
        textEnglish: 'Once upon a time, a crow was very thirsty. He was flying here and there in search of water.',
        wordList: ['ایک', 'دفعہ', 'کا', 'ذکر', 'ہے', 'کہ', 'ایک', 'کوا', 'بہت', 'پیاسا', 'تھا۔']
      },
      {
        textNative: 'آخر کار اسے ایک باغ میں پانی کا ایک گھڑا نظر آیا۔ لیکن گھڑے میں پانی بہت کم تھا اور اس کی چونچ پانی تک نہیں پہنچ سکتی تھی۔',
        textRoman: 'Aakhir kaar use ek baagh mein paani ka ek ghara nazar aaya. Lekin ghare mein paani bohat kam tha aur uski choonch paani tak nahi pahunch sakti thi.',
        textEnglish: 'Finally he saw a pitcher of water in a garden. But there was very little water and his beak could not reach it.',
        wordList: ['آخر', 'کار', 'اسے', 'ایک', 'باغ', 'میں', 'پانی', 'کا', 'گھڑا', 'نظر', 'آیا۔']
      },
      {
        textNative: 'کوے نے عقل سے کام لیا۔ اس نے پاس پڑے چھوٹے کنکر اٹھا کر گھڑے میں ڈالنا شروع کر دیے۔',
        textRoman: 'Kuwe ne aql se kaam liya. Us ne paas pare chhotte kankar utha kar ghare mein daalna shuru kar diye.',
        textEnglish: 'The crow used his intelligence. He picked up small pebbles lying nearby and started dropping them into the pitcher.',
        wordList: ['کوے', 'نے', 'عقل', 'سے', 'کام', 'لیا۔', 'کنکر', 'گھڑے', 'میں', 'ڈالے۔']
      },
      {
        textNative: 'پانی اوپر آ گیا۔ کوے نے پیٹ بھر کر پانی پیا اور خوشی سے اڑ گیا۔',
        textRoman: 'Paani ooper aa gaya. Kuwe ne pet bhar kar paani piya aur khushi se urr gaya.',
        textEnglish: 'The water rose up. The crow drank to his fill and flew away happily.',
        wordList: ['پانی', 'اوپر', 'آ', 'گیا۔', 'کوے', 'نے', 'پانی', 'پیا', 'اور', 'اڑ', 'گیا۔']
      }
    ],
    quiz: [
      {
        questionNative: 'کوا کس چیز کی تلاش میں تھا؟',
        questionRoman: 'Kauwa kis cheez ki talaash mein tha?',
        options: ['کھانے کی', 'پانی کی', 'گھونسلے کی', 'دوستوں کی'],
        correctIndex: 1,
        explanation: 'کوا بہت پیاسا تھا اور پانی ڈھونڈ رہا تھا۔'
      },
      {
        questionNative: 'کوے نے گھڑے میں کیا ڈالا؟',
        questionRoman: 'Kauwe ne ghare mein kya daala?',
        options: ['پتے', 'کنکر (پتھر)', 'لکڑیاں', 'روٹی'],
        correctIndex: 1,
        explanation: 'کوے نے عقلمندی سے کنکر ڈال کر پانی اوپر لایا۔'
      }
    ]
  },

  // --- URDU STORY 2: Sachai Ki Taqat ---
  {
    id: 'ustory-2',
    language: 'urdu',
    titleNative: 'سچائی کا انعام (Reward of Truth)',
    titleRoman: 'Sachai Ka Inam',
    titleEnglish: 'The Reward of Speaking Truth',
    summary: 'A young student always speaks the truth and wins everyone\'s respect.',
    difficulty: 'Medium',
    estimatedReadTimeSec: 75,
    paragraphs: [
      {
        textNative: 'احمد ایک محنتی اور سچا لڑکا تھا۔ وہ روزانہ باقاعدگی سے سکول جاتا اور اپنے استاد کا احترام کرتا تھا۔',
        textRoman: 'Ahmad ek mehnti aur sachha larka tha. Woh rozana baqaidgi se school jaata aur apne ustaad ka ihtiram karta tha.',
        textEnglish: 'Ahmad was a hardworking and truthful boy. He went to school regularly and respected his teacher.',
        wordList: ['احمد', 'ایک', 'سچا', 'لڑکا', 'تھا۔', 'سکول', 'استاد']
      },
      {
        textNative: 'ایک دن اس سے شیشے کا گلاس ٹوٹ گیا۔ اس نے ڈرنے کے بجائے استاد کے سامنے سچ سچ بتا دیا۔',
        textRoman: 'Ek din us se sheeshe ka glass toot gaya. Us ne darne ke bajaye ustaad ke samne sach sach bata diya.',
        textEnglish: 'One day a glass broke by mistake. Instead of fearing, he spoke the truth to his teacher.',
        wordList: ['ایک', 'دن', 'سچ', 'سچ', 'بتا', 'دیال']
      },
      {
        textNative: 'استاد صاحب اس کی سچائی سے بہت خوش ہوئے اور اسے انعام دیا۔ سچ بولنے والے کو ہر کوئی پسند کرتا ہے۔',
        textRoman: 'Ustaad sahab us ki sachai se bohat khush huwe aur usay inam diya. Sach bolne wale ko har koi pasand karta hai.',
        textEnglish: 'The teacher was pleased with his honesty and rewarded him. Everyone loves a truthful person.',
        wordList: ['استاد', 'سچائی', 'انعام', 'پسند']
      }
    ],
    quiz: [
      {
        questionNative: 'احمد کی کون سی عادت سب کو پسند تھی؟',
        questionRoman: 'Ahmad ki kaun si aadat sab ko pasand thi?',
        options: ['جھوٹ بولنا', 'سچ بولنا', 'شور مچانا', 'دیر سے آنا'],
        correctIndex: 1,
        explanation: 'سچ بولنا ہمیشہ عزت اور انعام لاتا ہے۔'
      }
    ]
  },

  // --- MARATHI STORY 1: Tahanlela Kaavla ---
  {
    id: 'mstory-1',
    language: 'marathi',
    titleNative: 'तहानलेला कावळा (The Thirsty Crow)',
    titleRoman: 'Tahanlela Kaavla',
    titleEnglish: 'The Thirsty Crow',
    summary: 'एका हुशार कावळ्याने युक्तीने माठात खडे टाकून पाणी वर आणले व तहान भागवली.',
    difficulty: 'Easy',
    estimatedReadTimeSec: 60,
    paragraphs: [
      {
        textNative: 'एकदा एक कावळा खूप तहानलेला होता. तो पाण्याच्या शोधात सर्वत्र फिरत होता.',
        textRoman: 'Ekda ek kaavla khoop tahanlela hota. To paanyaachya shodhaat sarvatra phirat hota.',
        textEnglish: 'Once a crow was very thirsty. He was flying everywhere searching for water.',
        wordList: ['एकदा', 'कावळा', 'तहानलेला', 'पाणी']
      },
      {
        textNative: 'त्याला एका बागेत पाण्याचा माठ दिसला. माठात पाणी तळाशी खूप कमी होते.',
        textRoman: 'Tyaala eka baaget paanyaacha maath disla. Maathaat paani talaashi khoop kami hote.',
        textEnglish: 'He saw a water pitcher in a garden. The water was at the bottom.',
        wordList: ['बाग', 'पाण्याचा', 'माठ', 'कमी']
      },
      {
        textNative: 'कावळ्याने युक्ती केली. त्याने आजूबाजूचे छोटे खडे उचलून माठात टाकले.',
        textRoman: 'Kaavlyaane yukti keli. Tyaane aajoobaajooche chhote khade uchaloon maathaat taakle.',
        textEnglish: 'The crow had an idea. He picked up small pebbles and dropped them into the pitcher.',
        wordList: ['युक्ती', 'खडे', 'माठात', 'टाकले']
      },
      {
        textNative: 'पाणी हळूहळू वर आले. कावळ्याने पोटभर पाणी प्यायले आणि तो आनंदात उडून गेला.',
        textRoman: 'Paani haloohaloo var aale. Kaavlyaane potbhar paani pyaayle aani to aanandaat oodoon gela.',
        textEnglish: 'The water slowly came up. The crow drank heartily and flew away happily.',
        wordList: ['पाणी', 'वर', 'आले', 'उडून', 'गेला']
      }
    ],
    quiz: [
      {
        questionNative: 'कावळ्याने माठात काय टाकले?',
        questionRoman: 'Kaavlyaane maathaat kaay taakle?',
        options: ['झाडाची पाने', 'छोटे खडे', 'कागद', 'फुले'],
        correctIndex: 1,
        explanation: 'कावळ्याने हुशारीने खडे टाकून पाणी वर आणले.'
      }
    ]
  },

  // --- HINDI STORY 1: Pyasa Kauwa ---
  {
    id: 'hstory-1',
    language: 'hindi',
    titleNative: 'प्यासा कौआ (The Thirsty Crow)',
    titleRoman: 'Pyasa Kauwa',
    titleEnglish: 'The Thirsty Crow',
    summary: 'A clever crow drops pebbles into a jar to raise water level.',
    difficulty: 'Easy',
    estimatedReadTimeSec: 60,
    paragraphs: [
      {
        textNative: 'एक बार एक कौआ बहुत प्यासा था। वह पानी की खोज में इधर-उधर उड़ रहा था।',
        textRoman: 'Ek baar ek kauwa bahut pyasa tha. Vah paani ki khoj mein idhar-udhar ud raha tha.',
        textEnglish: 'Once a crow was very thirsty. He flew here and there looking for water.',
        wordList: ['एक', 'कौआ', 'प्यासा', 'पानी']
      },
      {
        textNative: 'उसे एक घड़ा दिखाई दिया। घड़े में पानी बहुत कम था। कौए ने घड़े में छोटे-छोटे कंकड़ डाले।',
        textRoman: 'Use ek ghada dikhai diya. Ghade mein paani bahut kam tha. Kauwe ne ghade mein kankar daale.',
        textEnglish: 'He saw a pitcher. Water was low. Crow dropped small pebbles into it.',
        wordList: ['घड़ा', 'कंकड़', 'पानी']
      },
      {
        textNative: 'पानी ऊपर आ गया। कौए ने पेट भरकर पानी पिया और उड़ गया।',
        textRoman: 'Paani upar aa gaya. Kauwe ne pet bhar kar paani piya aur ud gaya.',
        textEnglish: 'Water rose up. Crow drank water and flew away.',
        wordList: ['पानी', 'उपर', 'उड़', 'गया']
      }
    ],
    quiz: [
      {
        questionNative: 'कौए ने घड़े में क्या डाला?',
        questionRoman: 'Kauwe ne ghade mein kya daala?',
        options: ['पत्ते', 'कंकड़', 'काग़ज़', 'फल'],
        correctIndex: 1,
        explanation: 'कौए ने समझदारी से कंकड़ डालकर पानी ऊपर लाया।'
      }
    ]
  },

  // --- HINDI STORY 2: Saccha Balak ---
  {
    id: 'hstory-2',
    language: 'hindi',
    titleNative: 'सच्चा बालक (The Honest Boy)',
    titleRoman: 'Saccha Balak',
    titleEnglish: 'The Honest Boy',
    summary: 'A truthful schoolboy always speaks truth and receives admiration from all.',
    difficulty: 'Medium',
    estimatedReadTimeSec: 70,
    paragraphs: [
      {
        textNative: 'रोहन एक समझदार और सच बोलने वाला बालक था। वह रोज नियम से विद्यालय जाता था।',
        textRoman: 'Rohan ek samajhdar aur sach bolne wala baalak tha. Vah roz niyam se vidyalay jaata tha.',
        textEnglish: 'Rohan was a sensible and truthful boy. He went to school regularly.',
        wordList: ['रोहन', 'समझदार', 'सच', 'विद्यालय']
      },
      {
        textNative: 'एक दिन उससे खेलते समय एक गमला टूट गया। उसने झूठ नहीं बोला और शिक्षक को सच्चाई बता दी।',
        textRoman: 'Ek din usse khelte samay ek gamla toot gaya. Usne jhooth nahi bola aur shikshak ko sachhai bata di.',
        textEnglish: 'One day a flowerpot broke while playing. He did not lie and told teacher the truth.',
        wordList: ['खेलते', 'गमला', 'झूठ', 'शिक्षक']
      },
      {
        textNative: 'शिक्षक ने उसकी सच्चाई की प्रशंसा की और उसे शाबाशी दी। सच बोलने वाले का सब सम्मान करते हैं।',
        textRoman: 'Shikshak ne uski sachhai ki prashansa ki aur use shabashi di. Sach bolne wale ka sab samman karte hain.',
        textEnglish: 'The teacher praised his honesty. Everyone respects a truthful person.',
        wordList: ['प्रशंसा', 'सच्चाई', 'सम्मान']
      }
    ],
    quiz: [
      {
        questionNative: 'रोहन ने शिक्षक को क्या बताया?',
        questionRoman: 'Rohan ne shikshak ko kya bataya?',
        options: ['झूठ बोला', 'सच्चाई बता दी', 'भाग गया', 'चुप रहा'],
        correctIndex: 1,
        explanation: 'रोहन ने हिम्मत करके पूरी सच्चाई बता दी।'
      }
    ]
  },

  // --- HINDI STORY 3: Ekta Mein Bal ---
  {
    id: 'hstory-3',
    language: 'hindi',
    titleNative: 'एकता में बल (Strength in Unity)',
    titleRoman: 'Ekta Mein Bal',
    titleEnglish: 'Strength in Unity',
    summary: 'Kabootar (Pigeons) fly together lifting the hunter net through teamwork.',
    difficulty: 'Medium',
    estimatedReadTimeSec: 80,
    paragraphs: [
      {
        textNative: 'एक जंगल में बहुत से कबूतर रहते थे। एक दिन वे दाना चुगने नीचे उतरे और शिकारी के जाल में फँस गए।',
        textRoman: 'Ek jangal mein bahut se kabootar rehte the. Ek din ve daana chugne neeche utre aur shikari ke jaal mein fans gaye.',
        textEnglish: 'Many pigeons lived in a forest. One day they descended for grains and got caught in net.',
        wordList: ['जंगल', 'कबूतर', 'दाना', 'जाल']
      },
      {
        textNative: 'मुखिया कबूतर ने कहा - घबराओ मत, सब एक साथ मिलकर जोर लगाओ और जाल लेकर उड़ जाओ।',
        textRoman: 'Mukhiya kabootar ne kaha - ghabrao mat, sab ek saath milkar zor lagao aur jaal lekar ud jaao.',
        textEnglish: 'The leader pigeon said - do not panic, all together apply force and fly with net.',
        wordList: ['मुखिया', 'साथ', 'जोर', 'उड़']
      },
      {
        textNative: 'सभी कबूतरों ने एक साथ उड़ान भरी और पूरा जाल लेकर उड़ गए। एकता में बहुत बड़ी शक्ति होती है।',
        textRoman: 'Sabhi kabootaron ne ek saath udaan bhari aur poora jaal lekar ud gaye. Ekta mein bahut badi shakti hoti hai.',
        textEnglish: 'All pigeons flew together with the net to safety. Unity gives immense power.',
        wordList: ['उड़ान', 'एकता', 'शक्ति']
      }
    ],
    quiz: [
      {
        questionNative: 'कबूतरों ने जाल से कैसे मुक्ति पाई?',
        questionRoman: 'Kabootaron ne jaal se kaise mukti payi?',
        options: ['एक साथ मिलकर उड़कर', 'जाल काटकर', 'रोकर', 'बैठकर'],
        correctIndex: 0,
        explanation: 'एकता की शक्ति से सबने एक साथ जाल उठा लिया।'
      }
    ]
  },

  // --- ENGLISH STORY 1: The Smart Ant ---
  {
    id: 'estory-1',
    language: 'english',
    titleNative: 'The Clever Little Ant',
    titleRoman: 'The Clever Little Ant',
    titleEnglish: 'The Clever Little Ant',
    summary: 'A small ant works hard every day to store grain for winter.',
    difficulty: 'Easy',
    estimatedReadTimeSec: 50,
    paragraphs: [
      {
        textNative: 'Once upon a time, a little ant lived in a green garden. She worked hard every morning.',
        textRoman: 'Once upon a time, a little ant lived in a green garden. She worked hard every morning.',
        textEnglish: 'Once upon a time, a little ant lived in a green garden. She worked hard every morning.',
        wordList: ['ant', 'garden', 'worked', 'morning']
      },
      {
        textNative: 'She carried small seeds to her home. When winter came, she had plenty of food to eat.',
        textRoman: 'She carried small seeds to her home. When winter came, she had plenty of food to eat.',
        textEnglish: 'She carried small seeds to her home. When winter came, she had plenty of food to eat.',
        wordList: ['carried', 'seeds', 'home', 'food']
      }
    ],
    quiz: [
      {
        questionNative: 'Where did the little ant live?',
        questionRoman: 'Where did the little ant live?',
        options: ['In a green garden', 'In a river', 'In the sky', 'In a box'],
        correctIndex: 0,
        explanation: 'The ant lived happily in a green garden.'
      }
    ]
  },

  // --- ENGLISH STORY 2: The Thirsty Crow ---
  {
    id: 'estory-2',
    language: 'english',
    titleNative: 'The Thirsty Crow (Clever Thinking)',
    titleRoman: 'The Thirsty Crow',
    titleEnglish: 'The Thirsty Crow',
    summary: 'A smart crow finds a clever way to drink water using small stones.',
    difficulty: 'Easy',
    estimatedReadTimeSec: 65,
    paragraphs: [
      {
        textNative: 'On a hot summer day, a thirsty crow was flying in search of water. He saw a tall pitcher in a garden.',
        textRoman: 'On a hot summer day, a thirsty crow was flying in search of water. He saw a tall pitcher in a garden.',
        textEnglish: 'On a hot summer day, a thirsty crow was flying in search of water. He saw a tall pitcher in a garden.',
        wordList: ['summer', 'thirsty', 'crow', 'pitcher']
      },
      {
        textNative: 'There was only a little water at the bottom. His beak could not reach it.',
        textRoman: 'There was only a little water at the bottom. His beak could not reach it.',
        textEnglish: 'There was only a little water at the bottom. His beak could not reach it.',
        wordList: ['water', 'bottom', 'beak', 'reach']
      },
      {
        textNative: 'He thought of an idea. He picked small pebbles one by one and dropped them into the pitcher.',
        textRoman: 'He thought of an idea. He picked small pebbles one by one and dropped them into the pitcher.',
        textEnglish: 'He thought of an idea. He picked small pebbles one by one and dropped them into the pitcher.',
        wordList: ['pebbles', 'dropped', 'pitcher', 'idea']
      },
      {
        textNative: 'The water level rose up. The crow drank water happily and flew away.',
        textRoman: 'The water level rose up. The crow drank water happily and flew away.',
        textEnglish: 'The water level rose up. The crow drank water happily and flew away.',
        wordList: ['level', 'drank', 'happily', 'flew']
      }
    ],
    quiz: [
      {
        questionNative: 'What did the crow drop into the pitcher?',
        questionRoman: 'What did the crow drop into the pitcher?',
        options: ['Small pebbles', 'Leaves', 'Sand', 'Coins'],
        correctIndex: 0,
        explanation: 'The crow dropped small pebbles one by one to raise the water.'
      }
    ]
  },

  // --- ENGLISH STORY 3: The Lion and The Mouse ---
  {
    id: 'estory-3',
    language: 'english',
    titleNative: 'The Lion and The Mouse (Kindness Wins)',
    titleRoman: 'The Lion and The Mouse',
    titleEnglish: 'The Lion and The Mouse',
    summary: 'A tiny mouse helps a mighty lion caught in a hunter net.',
    difficulty: 'Medium',
    estimatedReadTimeSec: 80,
    paragraphs: [
      {
        textNative: 'A mighty lion was sleeping in a forest. A tiny mouse accidentally ran over his nose and woke him up.',
        textRoman: 'A mighty lion was sleeping in a forest. A tiny mouse accidentally ran over his nose and woke him up.',
        textEnglish: 'A mighty lion was sleeping in a forest. A tiny mouse accidentally ran over his nose and woke him up.',
        wordList: ['mighty', 'lion', 'mouse', 'forest']
      },
      {
        textNative: 'The lion caught the mouse with his big paw. The mouse pleaded: "Please spare me, I might help you one day!"',
        textRoman: 'The lion caught the mouse with his big paw. The mouse pleaded: "Please spare me, I might help you one day!"',
        textEnglish: 'The lion caught the mouse with his big paw. The mouse pleaded: "Please spare me, I might help you one day!"',
        wordList: ['caught', 'paw', 'spare', 'help']
      },
      {
        textNative: 'The lion laughed and let the mouse go. A few days later, the lion was trapped in a strong hunter net.',
        textRoman: 'The lion laughed and let the mouse go. A few days later, the lion was trapped in a strong hunter net.',
        textEnglish: 'The lion laughed and let the mouse go. A few days later, the lion was trapped in a strong hunter net.',
        wordList: ['trapped', 'hunter', 'net', 'strong']
      },
      {
        textNative: 'The little mouse heard his roar, came quickly, and chewed the ropes with sharp teeth to set the lion free.',
        textRoman: 'The little mouse heard his roar, came quickly, and chewed the ropes with sharp teeth to set the lion free.',
        textEnglish: 'The little mouse heard his roar, came quickly, and chewed the ropes with sharp teeth to set the lion free.',
        wordList: ['roar', 'chewed', 'ropes', 'free']
      }
    ],
    quiz: [
      {
        questionNative: 'How did the tiny mouse help the lion?',
        questionRoman: 'How did the tiny mouse help the lion?',
        options: ['Chewed the ropes of the net', 'Called other animals', 'Fought the hunter', 'Brought food'],
        correctIndex: 0,
        explanation: 'The mouse chewed the ropes with sharp teeth to free the lion.'
      }
    ]
  }
];
