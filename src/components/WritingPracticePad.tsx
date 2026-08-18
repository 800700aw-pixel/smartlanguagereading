import React, { useRef, useState, useEffect, useMemo } from 'react';
import { 
  PenTool, 
  RotateCcw, 
  Trash2, 
  Volume2, 
  Sparkles, 
  Printer, 
  ChevronRight, 
  ChevronLeft, 
  Eraser,
  BookOpen,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { LanguageId, UserProgress } from '../types';
import { speakText, playSuccessSound } from '../utils/speech';
import { fontMap } from '../data/readingStages';
import { LETTERS_DATA, WORDS_DATA, SENTENCES_DATA } from '../data/readingData';

interface WritingPracticePadProps {
  progress: UserProgress;
  onBackToMap?: () => void;
  initialWord?: string;
}

export type PracticeCategory = 'all' | 'letter' | '2-letter' | '3-letter' | '4-letter' | 'sentence';

export interface SlatePracticeItem {
  id: string;
  type: 'letter' | '2-letter' | '3-letter' | '4-letter' | 'sentence';
  native: string;
  roman: string;
  hint: string;
  categoryName: string;
}

// Fallback / curated dataset per language for rich handwriting practice
const FALLBACK_PRACTICE_ITEMS: Record<LanguageId, SlatePracticeItem[]> = {
  urdu: [
    // Letters
    { id: 'u-l-alif', type: 'letter', native: 'ا', roman: 'Alif', hint: 'اوپر سے نیچے سیدھی لکیر کھینچیں (Top to bottom)', categoryName: 'حرف' },
    { id: 'u-l-bay', type: 'letter', native: 'ب', roman: 'Bay', hint: 'کشتی کی شکل بنائیں اور نیچے ۱ نقطہ لگائیں', categoryName: 'حرف' },
    { id: 'u-l-pay', type: 'letter', native: 'پ', roman: 'Pay', hint: 'کشتی کی شکل بنائیں اور نیچے ۳ نقطے لگائیں', categoryName: 'حرف' },
    { id: 'u-l-tay', type: 'letter', native: 'ت', roman: 'Tay', hint: 'کشتی کی شکل بنائیں اور اوپر ۲ نقطے لگائیں', categoryName: 'حرف' },
    { id: 'u-l-ttay', type: 'letter', native: 'ٹ', roman: 'Ttay', hint: 'کشتی کے اوپر چھوٹی ط بنائیں', categoryName: 'حرف' },
    { id: 'u-l-jeem', type: 'letter', native: 'ج', roman: 'Jeem', hint: 'گول پیٹ بنائیں اور پیٹ میں ۱ نقطہ رکھیں', categoryName: 'حرف' },
    { id: 'u-l-cheem', type: 'letter', native: 'چ', roman: 'Cheem', hint: 'گول پیٹ بنائیں اور پیٹ میں ۳ نقطے رکھیں', categoryName: 'حرف' },
    { id: 'u-l-daal', type: 'letter', native: 'د', roman: 'Daal', hint: 'ہلال چاند کی طرح گول گھمائیں', categoryName: 'حرف' },
    { id: 'u-l-ray', type: 'letter', native: 'ر', roman: 'Ray', hint: 'ترچھی لکیر کی طرح بنائیں', categoryName: 'حرف' },
    { id: 'u-l-seen', type: 'letter', native: 'س', roman: 'Seen', hint: 'تین دندانے اور بڑا دائرہ گھمائیں', categoryName: 'حرف' },
    { id: 'u-l-suad', type: 'letter', native: 'ص', roman: 'Suad', hint: 'آنکھ جیسی گولائی اور بڑا دائرہ', categoryName: 'حرف' },
    { id: 'u-l-toey', type: 'letter', native: 'ط', roman: 'Toey', hint: 'سیدھا الف اور نیچے گولائی', categoryName: 'حرف' },
    { id: 'u-l-ain', type: 'letter', native: 'ع', roman: 'Ain', hint: 'چھوٹا ہمزہ اور بڑا پیٹ', categoryName: 'حرف' },
    { id: 'u-l-fay', type: 'letter', native: 'ف', roman: 'Fay', hint: 'گول سر اور پھیلا ہوا نیچے کا حصہ', categoryName: 'حرف' },
    { id: 'u-l-qaaf', type: 'letter', native: 'ق', roman: 'Qaaf', hint: 'گول سر، گہرا دائرہ اور ۲ نقطے', categoryName: 'حرف' },
    { id: 'u-l-kaaf', type: 'letter', native: 'ک', roman: 'Kaaf', hint: 'الف کے ساتھ لکیر اور مرکز', categoryName: 'حرف' },
    { id: 'u-l-gaaf', type: 'letter', native: 'گ', roman: 'Gaaf', hint: 'دو مرکز کے ساتھ گاف بنائیں', categoryName: 'حرف' },
    { id: 'u-l-laam', type: 'letter', native: 'ل', roman: 'Laam', hint: 'الف کے ساتھ گہرا گول دائرہ', categoryName: 'حرف' },
    { id: 'u-l-meem', type: 'letter', native: 'م', roman: 'Meem', hint: 'چھوٹا سر اور نیچے گرتی ہوئی دم', categoryName: 'حرف' },
    { id: 'u-l-noon', type: 'letter', native: 'ن', roman: 'Noon', hint: 'پیالہ نما دائرہ اور درمیان میں ۱ نقطہ', categoryName: 'حرف' },
    { id: 'u-l-wao', type: 'letter', native: 'و', roman: 'Wao', hint: 'گول سر اور رے جیسی دم', categoryName: 'حرف' },
    { id: 'u-l-chhoti-yay', type: 'letter', native: 'ی', roman: 'Chhoti Yay', hint: 'بتخ کی طرح لہراتی ہوئی شکل', categoryName: 'حرف' },
    { id: 'u-l-badi-yay', type: 'letter', native: 'ے', roman: 'Badi Yay', hint: 'پیچھے کی طرف کھنچتی ہوئی لکیر', categoryName: 'حرف' },

    // 2-Letter Words
    { id: 'u-w-ab', type: '2-letter', native: 'اب', roman: 'Ab', hint: 'الف + ب = اب (Now)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-rab', type: '2-letter', native: 'رب', roman: 'Rab', hint: 'ر + ب = رب (Creator)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-das', type: '2-letter', native: 'دس', roman: 'Das', hint: 'د + س = دس (Ten 10)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-din', type: '2-letter', native: 'دن', roman: 'Din', hint: 'د + ن = دن (Day)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-dil', type: '2-letter', native: 'دل', roman: 'Dil', hint: 'د + ل = دل (Heart)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-aag', type: '2-letter', native: 'آگ', roman: 'Aag', hint: 'آ + گ = آگ (Fire)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-aam', type: '2-letter', native: 'عام', roman: 'Aam', hint: 'ع + م = عام (Common/Mango)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-sach', type: '2-letter', native: 'سچ', roman: 'Sach', hint: 'س + چ = سچ (Truth)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-pul', type: '2-letter', native: 'پل', roman: 'Pul', hint: 'پ + ل = پل (Bridge)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-kal', type: '2-letter', native: 'کل', roman: 'Kal', hint: 'ک + ل = کل (Tomorrow/Yesterday)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-ras', type: '2-letter', native: 'رس', roman: 'Ras', hint: 'ر + س = رس (Juice)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-fan', type: '2-letter', native: 'فن', roman: 'Fan', hint: 'ف + ن = فن (Art)', categoryName: 'دو حرفی لفظ' },
    { id: 'u-w-do', type: '2-letter', native: 'دو', roman: 'Do', hint: 'د + و = دو (Two 2)', categoryName: 'دو حرفی لفظ' },

    // 3-Letter Words
    { id: 'u-w3-sabaq', type: '3-letter', native: 'سبق', roman: 'Sabaq', hint: 'س + ب + ق = سبق (Lesson)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-qalam', type: '3-letter', native: 'قلم', roman: 'Qalam', hint: 'ق + ل + م = قلم (Pen)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-nahar', type: '3-letter', native: 'نہر', roman: 'Nahar', hint: 'ن + ہ + ر = نہر (Canal)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-watan', type: '3-letter', native: 'وطن', roman: 'Watan', hint: 'و + ط + ن = وطن (Homeland)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-ilm', type: '3-letter', native: 'علم', roman: 'Ilm', hint: 'ع + ل + م = علم (Knowledge)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-adab', type: '3-letter', native: 'ادب', roman: 'Adab', hint: 'ا + د + ب = ادب (Respect)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-shukr', type: '3-letter', native: 'شکر', roman: 'Shukr', hint: 'ش + ک + ر = شکر (Gratitude)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-subah', type: '3-letter', native: 'صبح', roman: 'Subah', hint: 'ص + ب + ح = صبح (Morning)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-shaam', type: '3-letter', native: 'شام', roman: 'Shaam', hint: 'ش + ا + م = شام (Evening)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-kaam', type: '3-letter', native: 'کام', roman: 'Kaam', hint: 'ک + ا + م = کام (Work)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-phool', type: '3-letter', native: 'پھول', roman: 'Phool', hint: 'پھ + و + ل = پھول (Flower)', categoryName: 'تین حرفی لفظ' },
    { id: 'u-w3-pani', type: '3-letter', native: 'پانی', roman: 'Paani', hint: 'پ + ا + ن + ی = پانی (Water)', categoryName: 'تین حرفی لفظ' },

    // 4-Letter & Matra Words
    { id: 'u-w4-kitaab', type: '4-letter', native: 'کتاب', roman: 'Kitaab', hint: 'ک + ت + ا + ب = کتاب (Book)', categoryName: 'چار حرفی لفظ' },
    { id: 'u-w4-ustaad', type: '4-letter', native: 'استاد', roman: 'Ustaad', hint: 'ا + س + ت + ا + د = استاد (Teacher)', categoryName: 'چار حرفی لفظ' },
    { id: 'u-w4-school', type: '4-letter', native: 'سکول', roman: 'School', hint: 'س + ک + و + ل = سکول (School)', categoryName: 'چار حرفی لفظ' },
    { id: 'u-w4-gulab', type: '4-letter', native: 'گلاب', roman: 'Gulaab', hint: 'گ + ل + ا + ب = گلاب (Rose)', categoryName: 'چار حرفی لفظ' },
    { id: 'u-w4-darakht', type: '4-letter', native: 'درخت', roman: 'Darakht', hint: 'د + ر + خ + ت = درخت (Tree)', categoryName: 'چار حرفی لفظ' },
    { id: 'u-w4-machhli', type: '4-letter', native: 'مچھلی', roman: 'Machhli', hint: 'م + چھ + ل + ی = مچھلی (Fish)', categoryName: 'چار حرفی لفظ' },

    // Sentences
    { id: 'u-s-rab', type: 'sentence', native: 'رب کا نام لو۔', roman: 'Rab ka naam lo.', hint: 'Remember the Creator', categoryName: 'جملہ' },
    { id: 'u-s-sabaq', type: 'sentence', native: 'سبق کاپی پر لکھو۔', roman: 'Sabaq copy par likho.', hint: 'Write lesson on notebook', categoryName: 'جملہ' },
    { id: 'u-s-adab', type: 'sentence', native: 'استاد کا ادب کرو۔', roman: 'Ustaad ka adab karo.', hint: 'Respect your teachers', categoryName: 'جملہ' },
    { id: 'u-s-sach', type: 'sentence', native: 'سچ بولنا اچھی عادت ہے۔', roman: 'Sach bolna achhi aadat hai.', hint: 'Truthfulness is a good habit', categoryName: 'جملہ' },
    { id: 'u-s-ilm', type: 'sentence', native: 'علم حاصل کرو اور محنت کرو۔', roman: 'Ilm hasil karo aur mehnat karo.', hint: 'Seek knowledge and work hard', categoryName: 'جملہ' },
    { id: 'u-s-ped', type: 'sentence', native: 'درخت لگانا ثواب ہے۔', roman: 'Darakht lagana sawaab hai.', hint: 'Plant trees for goodness', categoryName: 'جملہ' },
    { id: 'u-s-haath', type: 'sentence', native: 'کھانے سے پہلے ہاتھ دھوئیں۔', roman: 'Khaane se pehle hath dhoyen.', hint: 'Wash hands before eating', categoryName: 'جملہ' }
  ],

  marathi: [
    // Letters (मुळाक्षरे)
    { id: 'm-l-a', type: 'letter', native: 'अ', roman: 'A (अननस)', hint: 'वर आडवी रेघ, उभी रेघ व गोल वळण (Ananas)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-aa', type: 'letter', native: 'आ', roman: 'Aa (आंबा)', hint: 'अ ला काना जोडून आ बनवा (Aamba)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-i', type: 'letter', native: 'इ', roman: 'I (इमारत)', hint: 'लहान वळण व खाली गाठ (Imaarat)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-ee', type: 'letter', native: 'ई', roman: 'Ee (ईडलिंबू)', hint: 'इ वर रफार जोडा (Eedlimboo)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-u', type: 'letter', native: 'उ', roman: 'U (उखळ)', hint: 'तीन (३) सारखा आकार (Ukhal)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-oo', type: 'letter', native: 'ऊ', roman: 'Oo (ऊस)', hint: 'उ च्या मागे वळण जोडा (Oos)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-e', type: 'letter', native: 'ए', roman: 'E (एक)', hint: 'उभी रेघ व तिरपे वळण (Ek)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-o', type: 'letter', native: 'ओ', roman: 'O (ओठ)', hint: 'आ वर एक मात्रा (Oth)', categoryName: 'स्वर / मूळाक्षर' },
    { id: 'm-l-k', type: 'letter', native: 'क', roman: 'Ka (कमळ)', hint: 'उभी रेघ, डावीकडे गोल व उजवीकडे वळण (Kamal)', categoryName: 'व्यंजन' },
    { id: 'm-l-kh', type: 'letter', native: 'ख', roman: 'Kha (खडू)', hint: 'र सारखे वळण व व जोडून ख (Khadu)', categoryName: 'व्यंजन' },
    { id: 'm-l-g', type: 'letter', native: 'ग', roman: 'Ga (गवत)', hint: 'उभी रेघ व डावीकडे लहान गाठ (Gavat)', categoryName: 'व्यंजन' },
    { id: 'm-l-gh', type: 'letter', native: 'घ', roman: 'Gha (घर)', hint: 'दोन अर्धगोल व उभी रेघ (Ghar)', categoryName: 'व्यंजन' },
    { id: 'm-l-ch', type: 'letter', native: 'च', roman: 'Cha (चमचा)', hint: 'आडवी रेघ, गोल व उभी रेघ (Chamcha)', categoryName: 'व्यंजन' },
    { id: 'm-l-j', type: 'letter', native: 'ज', roman: 'Ja (जहाज)', hint: 'उभी रेघ, आडवी रेघ व वाटी (Jahaaz)', categoryName: 'व्यंजन' },
    { id: 'm-l-tt', type: 'letter', native: 'ट', roman: 'Tta (टोमॅटो)', hint: 'लहान उभी रेघ व मोठा अर्धगोल (Tomato)', categoryName: 'व्यंजन' },
    { id: 'm-l-t', type: 'letter', native: 'त', roman: 'Ta (तबला)', hint: 'उभी रेघ व डावीकडे वाकलेली रेघ (Tabla)', categoryName: 'व्यंजन' },
    { id: 'm-l-d', type: 'letter', native: 'द', roman: 'Da (दप्तर)', hint: 'ट सारखे करून खाली लहान शेपूट (Daptar)', categoryName: 'व्यंजन' },
    { id: 'm-l-n', type: 'letter', native: 'न', roman: 'Na (नळ)', hint: 'गाठ, आडवी रेघ व उभी रेघ (Nal)', categoryName: 'व्यंजन' },
    { id: 'm-l-p', type: 'letter', native: 'प', roman: 'Pa (पतंग)', hint: 'वाटी सारखा आकार व उभी रेघ (Patang)', categoryName: 'व्यंजन' },
    { id: 'm-l-b', type: 'letter', native: 'ब', roman: 'Ba (बदक)', hint: 'उभी रेघ, पोटात गोल व तिरपी रेघ (Badak)', categoryName: 'व्यंजन' },
    { id: 'm-l-m', type: 'letter', native: 'म', roman: 'Ma (मगर)', hint: 'ग सारखी गाठ, आडवी व उभी रेघ (Magar)', categoryName: 'व्यंजन' },
    { id: 'm-l-r', type: 'letter', native: 'र', roman: 'Ra (रथ)', hint: 'अर्धगोल व तिरपी रेघ (Rath)', categoryName: 'व्यंजन' },
    { id: 'm-l-l', type: 'letter', native: 'ल', roman: 'La (लसूण)', hint: 'दोन वाटी व उभी रेघ (Lasoon)', categoryName: 'व्यंजन' },
    { id: 'm-l-v', type: 'letter', native: 'व', roman: 'Va (वजन)', hint: 'उभी रेघ व डावीकडे गोल (Vajan)', categoryName: 'व्यंजन' },
    { id: 'm-l-s', type: 'letter', native: 'स', roman: 'Sa (ससा)', hint: 'र ला आडवी रेघ व उभी रेघ जोडा (Sasa)', categoryName: 'व्यंजन' },
    { id: 'm-l-h', type: 'letter', native: 'ह', roman: 'Ha (हत्ती)', hint: 'लहान उभी रेघ व दोन वळणे (Hatti)', categoryName: 'व्यंजन' },
    { id: 'm-l-ll', type: 'letter', native: 'ळ', roman: 'Lla (बाळ)', hint: 'दोन अर्धगोल एकमेकांना जोडलेले (Baal)', categoryName: 'व्यंजन' },
    { id: 'm-l-dny', type: 'letter', native: 'ज्ञ', roman: 'Dnya (ज्ञान)', hint: 'ज चे वळण व खाली गाठ (Gyaan)', categoryName: 'संयुक्त अक्षर' },

    // 2-Letter Words (२ अक्षरी शब्द)
    { id: 'm-w2-ghar', type: '2-letter', native: 'घर', roman: 'Ghar', hint: 'घ + र = घर (Home / House)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-kar', type: '2-letter', native: 'कर', roman: 'Kar', hint: 'क + र = कर (Do / Hand)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-var', type: '2-letter', native: 'वर', roman: 'Var', hint: 'व + र = वर (Above / Top)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-nal', type: '2-letter', native: 'नळ', roman: 'Nal', hint: 'न + ळ = नळ (Water Tap)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-phal', type: '2-letter', native: 'फळ', roman: 'Phal', hint: 'फ + ळ = फळ (Fruit)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-kap', type: '2-letter', native: 'कप', roman: 'Kap', hint: 'क + प = कप (Cup)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-ras', type: '2-letter', native: 'रस', roman: 'Ras', hint: 'र + स = रस (Juice)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-bas', type: '2-letter', native: 'बस', roman: 'Bas', hint: 'ब + स = बस (Sit / Bus)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-haat', type: '2-letter', native: 'हात', roman: 'Haat', hint: 'हा + त = हात (Hand)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-kaam', type: '2-letter', native: 'काम', roman: 'Kaam', hint: 'का + म = काम (Work)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-paan', type: '2-letter', native: 'पान', roman: 'Paan', hint: 'पा + न = पान (Leaf)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-zhad', type: '2-letter', native: 'झाड', roman: 'Zhaad', hint: 'झा + ड = झाड (Tree)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-naav', type: '2-letter', native: 'नाव', roman: 'Naav', hint: 'ना + व = नाव (Name / Boat)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-aag', type: '2-letter', native: 'आग', roman: 'Aag', hint: 'आ + ग = आग (Fire)', categoryName: '२ अक्षरी शब्द' },
    { id: 'm-w2-dhag', type: '2-letter', native: 'ढग', roman: 'Dhag', hint: 'ढ + ग = ढग (Cloud)', categoryName: '२ अक्षरी शब्द' },

    // 3-Letter Words (३ अक्षरी शब्द)
    { id: 'm-w3-kamal', type: '3-letter', native: 'कमळ', roman: 'Kamal', hint: 'क + म + ळ = कमळ (Lotus Flower)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-gavat', type: '3-letter', native: 'गवत', roman: 'Gavat', hint: 'ग + व + त = गवत (Green Grass)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-badak', type: '3-letter', native: 'बदक', roman: 'Badak', hint: 'ब + द + क = बदक (Duck)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-magar', type: '3-letter', native: 'मगर', roman: 'Magar', hint: 'म + ग + र = मगर (Crocodile)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-sasa', type: '3-letter', native: 'ससा', roman: 'Sasa', hint: 'स + सा = ससा (Rabbit)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-chamcha', type: '3-letter', native: 'चमचा', roman: 'Chamcha', hint: 'च + म + चा = चमचा (Spoon)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-tabla', type: '3-letter', native: 'तबला', roman: 'Tabla', hint: 'त + ब + ला = तबला (Tabla)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-patang', type: '3-letter', native: 'पतंग', roman: 'Patang', hint: 'प + तं + ग = पतंग (Kite)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-lasoon', type: '3-letter', native: 'लसूण', roman: 'Lasoon', hint: 'ल + सू + ण = लसूण (Garlic)', categoryName: '३ अक्षरी शब्द' },
    { id: 'm-w3-gulab', type: '3-letter', native: 'गुलाब', roman: 'Gulaab', hint: 'गु + ला + ब = गुलाब (Rose)', categoryName: '३ अक्षरी शब्द' },

    // 4-Letter & Matra Words (४ अक्षरी शब्द)
    { id: 'm-w4-ananas', type: '4-letter', native: 'अननस', roman: 'Ananas', hint: 'अ + न + न + स = अननस (Pineapple)', categoryName: '४ अक्षरी शब्द' },
    { id: 'm-w4-kasarat', type: '4-letter', native: 'कसरत', roman: 'Kasarat', hint: 'क + स + र + त = कसरत (Exercise)', categoryName: '४ अक्षरी शब्द' },
    { id: 'm-w4-sarbat', type: '4-letter', native: 'सरबत', roman: 'Sarbat', hint: 'स + र + ब + त = सरबत (Juice)', categoryName: '४ अक्षरी शब्द' },
    { id: 'm-w4-ajgar', type: '4-letter', native: 'अजगर', roman: 'Ajgar', hint: 'अ + ज + ग + र = अजगर (Python)', categoryName: '४ अक्षरी शब्द' },
    { id: 'm-w4-daptar', type: '4-letter', native: 'दप्तर', roman: 'Daptar', hint: 'द + प् + त + र = दप्तर (School Bag)', categoryName: '४ अक्षरी शब्द' },
    { id: 'm-w4-shala', type: '4-letter', native: 'शाळाघर', roman: 'Shaalaghar', hint: 'शा + ळा + घ + र = शाळाघर (School House)', categoryName: '४ अक्षरी शब्द' },

    // Sentences (वाक्ये)
    { id: 'm-s-ghar', type: 'sentence', native: 'घर बघ.', roman: 'Ghar bagh.', hint: 'Look at the house.', categoryName: 'वाक्य' },
    { id: 'm-s-paani', type: 'sentence', native: 'आई पाणी दे.', roman: 'Aai paani de.', hint: 'Mother, give water.', categoryName: 'वाक्य' },
    { id: 'm-s-shala', type: 'sentence', native: 'शाळेत वेळेवर जा.', roman: 'Shaalet velevar jaa.', hint: 'Go to school on time.', categoryName: 'वाक्य' },
    { id: 'm-s-satya', type: 'sentence', native: 'सत्य बोला.', roman: 'Satya bola.', hint: 'Always speak the truth.', categoryName: 'वाक्य' },
    { id: 'm-s-jhade', type: 'sentence', native: 'झाडे लावा, झाडे जगवा.', roman: 'Jhaade laava, jhaade jagva.', hint: 'Plant trees, save trees.', categoryName: 'वाक्य' },
    { id: 'm-s-pustak', type: 'sentence', native: 'पुस्तक नीट वाच.', roman: 'Pustak neet vaach.', hint: 'Read book properly.', categoryName: 'वाक्य' },
    { id: 'm-s-desh', type: 'sentence', native: 'भारत माझा देश आहे.', roman: 'Bharat maaza desh aahe.', hint: 'India is my country.', categoryName: 'वाक्य' }
  ],

  hindi: [
    // Letters (वर्णमाला: स्वर व व्यंजन)
    { id: 'h-l-a', type: 'letter', native: 'अ', roman: 'A (अनार)', hint: 'ऊपर शिरोरेखा, गोल घुमाव और खड़ी पाई (Anaar)', categoryName: 'स्वर' },
    { id: 'h-l-aa', type: 'letter', native: 'आ', roman: 'Aa (आम)', hint: 'अ में आ की मात्रा (खड़ी पाई) जोड़ें (Aam)', categoryName: 'स्वर' },
    { id: 'h-l-i', type: 'letter', native: 'इ', roman: 'I (इमली)', hint: 'छोटी खड़ी पाई और ' + 'S' + ' की तरह घुमाव (Imli)', categoryName: 'स्वर' },
    { id: 'h-l-ee', type: 'letter', native: 'ई', roman: 'Ee (ईख)', hint: 'इ के ऊपर मात्रा लगाएं (Eekh)', categoryName: 'स्वर' },
    { id: 'h-l-u', type: 'letter', native: 'उ', roman: 'U (उल्लू)', hint: 'तीन (३) के आकार का घुमाव (Ullu)', categoryName: 'स्वर' },
    { id: 'h-l-oo', type: 'letter', native: 'ऊ', roman: 'Oo (ऊन)', hint: 'उ के पीछे से पूंछ निकालें (Oon)', categoryName: 'स्वर' },
    { id: 'h-l-e', type: 'letter', native: 'ए', roman: 'E (एड़ी)', hint: 'खड़ी पाई और तिरछी रेखा (Aedi)', categoryName: 'स्वर' },
    { id: 'h-l-o', type: 'letter', native: 'ओ', roman: 'O (ओखली)', hint: 'आ के ऊपर एक मात्रा लगाएं (Okhli)', categoryName: 'स्वर' },
    { id: 'h-l-k', type: 'letter', native: 'क', roman: 'Ka (कमल)', hint: 'खड़ी पाई, बाईं तरफ वृत्त और दाईं तरफ आधा वृत्त (Kamal)', categoryName: 'व्यंजन' },
    { id: 'h-l-kh', type: 'letter', native: 'ख', roman: 'Kha (खरगोश)', hint: 'र का घुमाव और व जोड़कर ख बनाएं (Khargosh)', categoryName: 'व्यंजन' },
    { id: 'h-l-g', type: 'letter', native: 'ग', roman: 'Ga (गमला)', hint: 'खड़ी पाई में गांठ और साथ में पूरी खड़ी पाई (Gamla)', categoryName: 'व्यंजन' },
    { id: 'h-l-gh', type: 'letter', native: 'घ', roman: 'Gha (घर)', hint: 'दो उल्टे अर्धवृत्त और खड़ी पाई (Ghar)', categoryName: 'व्यंजन' },
    { id: 'h-l-ch', type: 'letter', native: 'च', roman: 'Cha (चम्मच)', hint: 'शिरोरेखा, छोटी आड़ी रेखा, कटोरी और खड़ी पाई (Chammach)', categoryName: 'व्यंजन' },
    { id: 'h-l-j', type: 'letter', native: 'ज', roman: 'Ja (जहाज)', hint: 'खड़ी पाई, आड़ी रेखा और नीचे की कटोरी (Jahaaz)', categoryName: 'व्यंजन' },
    { id: 'h-l-tt', type: 'letter', native: 'ट', roman: 'Tta (टमाटर)', hint: 'छोटी खड़ी पाई और बड़ा अर्धवृत्त (Tamaatar)', categoryName: 'व्यंजन' },
    { id: 'h-l-tth', type: 'letter', native: 'ठ', roman: 'Ttha (ठठेरा)', hint: 'छोटी खड़ी पाई और पूरा गोल वृत्त (Thathera)', categoryName: 'व्यंजन' },
    { id: 'h-l-dd', type: 'letter', native: 'ड', roman: 'Dda (डमरू)', hint: 'छोटी खड़ी पाई और ' + 'S' + ' आकार (Damroo)', categoryName: 'व्यंजन' },
    { id: 'h-l-t', type: 'letter', native: 'त', roman: 'Ta (तरबूज)', hint: 'खड़ी पाई और बाईं तरफ मुड़ा हुआ हाथ (Tarbooz)', categoryName: 'व्यंजन' },
    { id: 'h-l-th', type: 'letter', native: 'थ', roman: 'Tha (थर्मस)', hint: 'ऊपर गोल गांठ और य जैसा रूप (Thermos)', categoryName: 'व्यंजन' },
    { id: 'h-l-d', type: 'letter', native: 'द', roman: 'Da (दवात)', hint: 'ट जैसा बनाकर नीचे छोटी पूंछ (Dawaat)', categoryName: 'व्यंजन' },
    { id: 'h-l-dh', type: 'letter', native: 'ध', roman: 'Dha (धनुष)', hint: 'ऊपर गांठ और घ जैसा रूप (Dhanush)', categoryName: 'व्यंजन' },
    { id: 'h-l-n', type: 'letter', native: 'न', roman: 'Na (नल)', hint: 'गांठ, आड़ी रेखा और खड़ी पाई (Nal)', categoryName: 'व्यंजन' },
    { id: 'h-l-p', type: 'letter', native: 'प', roman: 'Pa (पतंग)', hint: 'कटोरी का घुमाव और खड़ी पाई (Patang)', categoryName: 'व्यंजन' },
    { id: 'h-l-ph', type: 'letter', native: 'फ', roman: 'Pha (फल)', hint: 'प जैसा बनाकर दाईं तरफ मोड़ें (Fal)', categoryName: 'व्यंजन' },
    { id: 'h-l-b', type: 'letter', native: 'ब', roman: 'Ba (बत्तख)', hint: 'खड़ी पाई, बीच में पेट और तिरछी रेखा (Battakh)', categoryName: 'व्यंजन' },
    { id: 'h-l-bh', type: 'letter', native: 'भ', roman: 'Bha (भालू)', hint: 'ऊपर गांठ, म जैसा रूप (Bhaalu)', categoryName: 'व्यंजन' },
    { id: 'h-l-m', type: 'letter', native: 'म', roman: 'Ma (मछली)', hint: 'खड़ी पाई, गांठ और आड़ी रेखा (Machhli)', categoryName: 'व्यंजन' },
    { id: 'h-l-y', type: 'letter', native: 'य', roman: 'Ya (यज्ञ)', hint: 'कटोरी और खड़ी पाई (Yagya)', categoryName: 'व्यंजन' },
    { id: 'h-l-r', type: 'letter', native: 'र', roman: 'Ra (रथ)', hint: 'अर्धवृत्त और तिरछी रेखा (Rath)', categoryName: 'व्यंजन' },
    { id: 'h-l-l', type: 'letter', native: 'ल', roman: 'La (लट्टू)', hint: 'दो छोटे वक्र और खड़ी पाई (Lattoo)', categoryName: 'व्यंजन' },
    { id: 'h-l-v', type: 'letter', native: 'व', roman: 'Va (वन)', hint: 'खड़ी पाई और बाईं तरफ पेट (Van)', categoryName: 'व्यंजन' },
    { id: 'h-l-sh', type: 'letter', native: 'श', roman: 'Sha (शलजम)', hint: 'गांठ, र रूप और खड़ी पाई (Shaljam)', categoryName: 'व्यंजन' },
    { id: 'h-l-s', type: 'letter', native: 'स', roman: 'Sa (सपेरा)', hint: 'र से आड़ी रेखा और खड़ी पाई (Sapera)', categoryName: 'व्यंजन' },
    { id: 'h-l-h', type: 'letter', native: 'ह', roman: 'Ha (हाथी)', hint: 'छोटी खड़ी पाई और दोहरे घुमाव (Haathi)', categoryName: 'व्यंजन' },
    { id: 'h-l-ksh', type: 'letter', native: 'क्ष', roman: 'Ksha (क्षत्रिय)', hint: 'खड़ी पाई और जटिल घुमाव (Kshatriya)', categoryName: 'संयुक्त वर्ण' },
    { id: 'h-l-tra', type: 'letter', native: 'त्र', roman: 'Tra (त्रिशूल)', hint: 'खड़ी पाई और दो तिरछी रेखाएं (Trishool)', categoryName: 'संयुक्त वर्ण' },
    { id: 'h-l-gya', type: 'letter', native: 'ज्ञ', roman: 'Gya (ज्ञानी)', hint: 'ज का घुमाव और नीचे गांठ (Gyaani)', categoryName: 'संयुक्त वर्ण' },

    // 2-Letter Words (दो अक्षर वाले शब्द)
    { id: 'h-w2-ghar', type: '2-letter', native: 'घर', roman: 'Ghar', hint: 'घ + र = घर (Home / House)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-jal', type: '2-letter', native: 'जल', roman: 'Jal', hint: 'ज + ल = जल (Water)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-phal', type: '2-letter', native: 'फल', roman: 'Phal', hint: 'फ + ल = फल (Fruit)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-nal', type: '2-letter', native: 'नल', roman: 'Nal', hint: 'न + ल = नल (Water Tap)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-bus', type: '2-letter', native: 'बस', roman: 'Bus', hint: 'ब + स = बस (Bus / Enough)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-das', type: '2-letter', native: 'दस', roman: 'Das', hint: 'द + स = दस (Ten 10)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-rath', type: '2-letter', native: 'रथ', roman: 'Rath', hint: 'र + थ = रथ (Chariot)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-van', type: '2-letter', native: 'वन', roman: 'Van', hint: 'व + न = वन (Forest)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-sach', type: '2-letter', native: 'सच', roman: 'Sach', hint: 'स + च = सच (Truth)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-aam', type: '2-letter', native: 'आम', roman: 'Aam', hint: 'आ + म = आम (Mango)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-kaam', type: '2-letter', native: 'काम', roman: 'Kaam', hint: 'का + म = काम (Work)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-naam', type: '2-letter', native: 'नाम', roman: 'Naam', hint: 'ना + म = नाम (Name)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-paan', type: '2-letter', native: 'पान', roman: 'Paan', hint: 'पा + न = पान (Betel leaf)', categoryName: '२ अक्षर शब्द' },
    { id: 'h-w2-aag', type: '2-letter', native: 'आग', roman: 'Aag', hint: 'आ + ग = आग (Fire)', categoryName: '२ अक्षर शब्द' },

    // 3-Letter Words (तीन अक्षर वाले शब्द)
    { id: 'h-w3-kamal', type: '3-letter', native: 'कमल', roman: 'Kamal', hint: 'क + म + ल = कमल (Lotus)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-matar', type: '3-letter', native: 'मटर', roman: 'Matar', hint: 'म + ट + र = मटर (Peas)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-kalam', type: '3-letter', native: 'कलम', roman: 'Kalam', hint: 'क + ल + म = कलम (Pen)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-bhavan', type: '3-letter', native: 'भवन', roman: 'Bhavan', hint: 'भ + व + न = भवन (Building)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-sadak', type: '3-letter', native: 'सड़क', roman: 'Sadak', hint: 'स + ड़ + क = सड़क (Road)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-pawan', type: '3-letter', native: 'पवन', roman: 'Pawan', hint: 'प + व + न = पवन (Wind)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-magar', type: '3-letter', native: 'मगर', roman: 'Magar', hint: 'म + ग + र = मगर (Crocodile)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-namak', type: '3-letter', native: 'नमक', roman: 'Namak', hint: 'न + म + क = नमक (Salt)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-sooraj', type: '3-letter', native: 'सूरज', roman: 'Sooraj', hint: 'सू + र + ज = सूरज (Sun)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-gulaab', type: '3-letter', native: 'गुलाब', roman: 'Gulaab', hint: 'गु + ला + ब = गुलाब (Rose)', categoryName: '३ अक्षर शब्द' },
    { id: 'h-w3-kitaab', type: '3-letter', native: 'किताब', roman: 'Kitaab', hint: 'कि + ता + ब = किताब (Book)', categoryName: '३ अक्षर शब्द' },

    // 4-Letter & Matra Words (चार अक्षर व मात्रा वाले शब्द)
    { id: 'h-w4-adrak', type: '4-letter', native: 'अदरक', roman: 'Adrak', hint: 'अ + द + र + क = अदरक (Ginger)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-bargad', type: '4-letter', native: 'बरगद', roman: 'Bargad', hint: 'ब + र + ग + द = बरगद (Banyan Tree)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-kasrat', type: '4-letter', native: 'कसरत', roman: 'Kasrat', hint: 'क + स + र + त = कसरत (Exercise)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-sharbat', type: '4-letter', native: 'शरबत', roman: 'Sharbat', hint: 'श + र + ब + त = शरबत (Sweet Drink)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-upvan', type: '4-letter', native: 'उपवन', roman: 'Upvan', hint: 'उ + प + व + न = उपवन (Garden)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-tamatar', type: '4-letter', native: 'टमाटर', roman: 'Tamaatar', hint: 'ट + मा + ट + र = टमाटर (Tomato)', categoryName: '४ अक्षर शब्द' },
    { id: 'h-w4-patang', type: '4-letter', native: 'पतंग', roman: 'Patang', hint: 'प + तं + ग = पतंग (Flying Kite)', categoryName: '४ अक्षर शब्द' },

    // Sentences (सरल वाक्य)
    { id: 'h-s-ghar', type: 'sentence', native: 'घर चल।', roman: 'Ghar chal.', hint: 'Go home.', categoryName: 'वाक्य' },
    { id: 'h-s-jal', type: 'sentence', native: 'जल भर कर रख।', roman: 'Jal bhar kar rakh.', hint: 'Fill water and keep it.', categoryName: 'वाक्य' },
    { id: 'h-s-sach', type: 'sentence', native: 'सच बात कह।', roman: 'Sach baat kah.', hint: 'Always speak the truth.', categoryName: 'वाक्य' },
    { id: 'h-s-kamal', type: 'sentence', native: 'कमल का फूल सुंदर है।', roman: 'Kamal ka phool sundar hai.', hint: 'Lotus flower is beautiful.', categoryName: 'वाक्य' },
    { id: 'h-s-school', type: 'sentence', native: 'रोज समय पर स्कूल जाओ।', roman: 'Roz samay par school jaao.', hint: 'Go to school on time daily.', categoryName: 'वाक्य' },
    { id: 'h-s-kitaab', type: 'sentence', native: 'किताबें हमारी सच्ची मित्र हैं।', roman: 'Kitaabein hamari sachhi mitra hain.', hint: 'Books are our true friends.', categoryName: 'वाक्य' },
    { id: 'h-s-ped', type: 'sentence', native: 'पेड़ लगाओ और पर्यावरण बचाओ।', roman: 'Ped lagao aur paryavaran bachao.', hint: 'Plant trees and save environment.', categoryName: 'वाक्य' },
    { id: 'h-s-desh', type: 'sentence', native: 'भारत हमारा प्यारा देश है।', roman: 'Bharat hamara pyara desh hai.', hint: 'India is our beloved country.', categoryName: 'वाक्य' }
  ],

  english: [
    // Letters (A-Z Phonics)
    { id: 'e-l-a', type: 'letter', native: 'Aa', roman: 'A (Short æ / Long eɪ)', hint: 'Big slant up, slant down, and bridge across (Apple)', categoryName: 'Letter Phonics' },
    { id: 'e-l-b', type: 'letter', native: 'Bb', roman: 'B (/b/)', hint: 'Straight spine down and two round loops (Ball)', categoryName: 'Letter Phonics' },
    { id: 'e-l-c', type: 'letter', native: 'Cc', roman: 'C (/k/)', hint: 'Curved open circle from top right to bottom (Cat)', categoryName: 'Letter Phonics' },
    { id: 'e-l-d', type: 'letter', native: 'Dd', roman: 'D (/d/)', hint: 'Straight spine down and one big belly loop (Dog)', categoryName: 'Letter Phonics' },
    { id: 'e-l-e', type: 'letter', native: 'Ee', roman: 'E (/e/)', hint: 'Straight down with three horizontal arms (Egg)', categoryName: 'Letter Phonics' },
    { id: 'e-l-f', type: 'letter', native: 'Ff', roman: 'F (/f/)', hint: 'Straight down with two horizontal arms (Fish)', categoryName: 'Letter Phonics' },
    { id: 'e-l-g', type: 'letter', native: 'Gg', roman: 'G (/g/)', hint: 'Curve around like C and step inside (Goat)', categoryName: 'Letter Phonics' },
    { id: 'e-l-h', type: 'letter', native: 'Hh', roman: 'H (/h/)', hint: 'Two vertical pillars with a center bridge (Hat)', categoryName: 'Letter Phonics' },
    { id: 'e-l-i', type: 'letter', native: 'Ii', roman: 'I (/ɪ/)', hint: 'Straight line down with top and bottom caps (Ink)', categoryName: 'Letter Phonics' },
    { id: 'e-l-j', type: 'letter', native: 'Jj', roman: 'J (/dʒ/)', hint: 'Down and hook around to the left (Jug)', categoryName: 'Letter Phonics' },
    { id: 'e-l-k', type: 'letter', native: 'Kk', roman: 'K (/k/)', hint: 'Straight spine with two open diagonal branches (Kite)', categoryName: 'Letter Phonics' },
    { id: 'e-l-l', type: 'letter', native: 'Ll', roman: 'L (/l/)', hint: 'Straight down and step right on baseline (Lion)', categoryName: 'Letter Phonics' },
    { id: 'e-l-m', type: 'letter', native: 'Mm', roman: 'M (/m/)', hint: 'Two peaks: straight up, slide down, climb up, down (Mango)', categoryName: 'Letter Phonics' },
    { id: 'e-l-n', type: 'letter', native: 'Nn', roman: 'N (/n/)', hint: 'Straight down, diagonal slide, straight up (Nest)', categoryName: 'Letter Phonics' },
    { id: 'e-l-o', type: 'letter', native: 'Oo', roman: 'O (/ɒ/)', hint: 'Smooth full circle around (Orange)', categoryName: 'Letter Phonics' },
    { id: 'e-l-p', type: 'letter', native: 'Pp', roman: 'P (/p/)', hint: 'Straight spine down with top loop (Parrot)', categoryName: 'Letter Phonics' },
    { id: 'e-l-q', type: 'letter', native: 'Qq', roman: 'Q (/kw/)', hint: 'Full circle with small tail slant (Queen)', categoryName: 'Letter Phonics' },
    { id: 'e-l-r', type: 'letter', native: 'Rr', roman: 'R (/r/)', hint: 'Spine down, top loop, kick out leg (Rose)', categoryName: 'Letter Phonics' },
    { id: 'e-l-s', type: 'letter', native: 'Ss', roman: 'S (/s/)', hint: 'Snake curve: curve left, swing right, curve left (Sun)', categoryName: 'Letter Phonics' },
    { id: 'e-l-t', type: 'letter', native: 'Tt', roman: 'T (/t/)', hint: 'Straight down pillar with top roof bar (Tree)', categoryName: 'Letter Phonics' },
    { id: 'e-l-u', type: 'letter', native: 'Uu', roman: 'U (/ʌ/)', hint: 'Down, round cup bottom, and up (Umbrella)', categoryName: 'Letter Phonics' },
    { id: 'e-l-v', type: 'letter', native: 'Vv', roman: 'V (/v/)', hint: 'Slant down to point and slant up (Van)', categoryName: 'Letter Phonics' },
    { id: 'e-l-w', type: 'letter', native: 'Ww', roman: 'W (/w/)', hint: 'Double V: down, up, down, up (Watch)', categoryName: 'Letter Phonics' },
    { id: 'e-l-x', type: 'letter', native: 'Xx', roman: 'X (/ks/)', hint: 'Two crossing diagonal slants (Xylophone)', categoryName: 'Letter Phonics' },
    { id: 'e-l-y', type: 'letter', native: 'Yy', roman: 'Y (/j/)', hint: 'Little V on top of straight tail (Yak)', categoryName: 'Letter Phonics' },
    { id: 'e-l-z', type: 'letter', native: 'Zz', roman: 'Z (/z/)', hint: 'Across top, diagonal zig down, across base (Zebra)', categoryName: 'Letter Phonics' },

    // 2-Letter Words
    { id: 'e-w2-at', type: '2-letter', native: 'at', roman: 'at', hint: 'a + t = at (Preposition)', categoryName: '2-Letter Word' },
    { id: 'e-w2-in', type: '2-letter', native: 'in', roman: 'in', hint: 'i + n = in (Inside)', categoryName: '2-Letter Word' },
    { id: 'e-w2-on', type: '2-letter', native: 'on', roman: 'on', hint: 'o + n = on (Above/Surface)', categoryName: '2-Letter Word' },
    { id: 'e-w2-is', type: '2-letter', native: 'is', roman: 'is', hint: 'i + s = is (Present Be)', categoryName: '2-Letter Word' },
    { id: 'e-w2-it', type: '2-letter', native: 'it', roman: 'it', hint: 'i + t = it (Object Pronoun)', categoryName: '2-Letter Word' },
    { id: 'e-w2-go', type: '2-letter', native: 'go', roman: 'go', hint: 'g + o = go (Move/Travel)', categoryName: '2-Letter Word' },
    { id: 'e-w2-no', type: '2-letter', native: 'no', roman: 'no', hint: 'n + o = no (Negation)', categoryName: '2-Letter Word' },
    { id: 'e-w2-up', type: '2-letter', native: 'up', roman: 'up', hint: 'u + p = up (Higher)', categoryName: '2-Letter Word' },
    { id: 'e-w2-we', type: '2-letter', native: 'we', roman: 'we', hint: 'w + e = we (Plural Us)', categoryName: '2-Letter Word' },
    { id: 'e-w2-my', type: '2-letter', native: 'my', roman: 'my', hint: 'm + y = my (Possessive)', categoryName: '2-Letter Word' },

    // 3-Letter CVC Words
    { id: 'e-w3-cat', type: '3-letter', native: 'cat', roman: 'c-a-t (Cat)', hint: 'c + a + t = cat (Pet animal)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-bat', type: '3-letter', native: 'bat', roman: 'b-a-t (Bat)', hint: 'b + a + t = bat (Cricket bat/animal)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-hat', type: '3-letter', native: 'hat', roman: 'h-a-t (Hat)', hint: 'h + a + t = hat (Head cap)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-mat', type: '3-letter', native: 'mat', roman: 'm-a-t (Mat)', hint: 'm + a + t = mat (Floor mat)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-dog', type: '3-letter', native: 'dog', roman: 'd-o-g (Dog)', hint: 'd + o + g = dog (Pet dog)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-log', type: '3-letter', native: 'log', roman: 'l-o-g (Log)', hint: 'l + o + g = log (Wood log)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-sun', type: '3-letter', native: 'sun', roman: 's-u-n (Sun)', hint: 's + u + n = sun (Bright sun)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-run', type: '3-letter', native: 'run', roman: 'r-u-n (Run)', hint: 'r + u + n = run (Fast move)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-pen', type: '3-letter', native: 'pen', roman: 'p-e-n (Pen)', hint: 'p + e + n = pen (Writing pen)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-hen', type: '3-letter', native: 'hen', roman: 'h-e-n (Hen)', hint: 'h + e + n = hen (Farm hen)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-cup', type: '3-letter', native: 'cup', roman: 'c-u-p (Cup)', hint: 'c + u + p = cup (Drinking cup)', categoryName: '3-Letter CVC Word' },
    { id: 'e-w3-pin', type: '3-letter', native: 'pin', roman: 'p-i-n (Pin)', hint: 'p + i + n = pin (Small pin)', categoryName: '3-Letter CVC Word' },

    // 4-Letter & Blend Words
    { id: 'e-w4-book', type: '4-letter', native: 'book', roman: 'book (Book)', hint: 'b + oo + k = book (Reading book)', categoryName: '4-Letter Word' },
    { id: 'e-w4-tree', type: '4-letter', native: 'tree', roman: 'tree (Tree)', hint: 't + r + ee = tree (Green tree)', categoryName: '4-Letter Word' },
    { id: 'e-w4-fish', type: '4-letter', native: 'fish', roman: 'fish (Fish)', hint: 'f + i + sh = fish (Water fish)', categoryName: '4-Letter Word' },
    { id: 'e-w4-star', type: '4-letter', native: 'star', roman: 'star (Star)', hint: 's + t + ar = star (Night star)', categoryName: '4-Letter Word' },
    { id: 'e-w4-bird', type: '4-letter', native: 'bird', roman: 'bird (Bird)', hint: 'b + ir + d = bird (Flying bird)', categoryName: '4-Letter Word' },
    { id: 'e-w4-ball', type: '4-letter', native: 'ball', roman: 'ball (Ball)', hint: 'b + a + ll = ball (Play ball)', categoryName: '4-Letter Word' },
    { id: 'e-w4-frog', type: '4-letter', native: 'frog', roman: 'frog (Frog)', hint: 'f + r + o + g = frog (Green frog)', categoryName: '4-Letter Word' },

    // Sentences
    { id: 'e-s-cat', type: 'sentence', native: 'The cat sat on the mat.', roman: 'The cat sat on the mat.', hint: 'A friendly cat sat comfortably.', categoryName: 'Sentence' },
    { id: 'e-s-hen', type: 'sentence', native: 'A red hen is in the pen.', roman: 'A red hen is in the pen.', hint: 'The hen stays inside.', categoryName: 'Sentence' },
    { id: 'e-s-sun', type: 'sentence', native: 'The sun is hot and bright.', roman: 'The sun is hot and bright.', hint: 'Sunny day in the sky.', categoryName: 'Sentence' },
    { id: 'e-s-book', type: 'sentence', native: 'Read your book every day.', roman: 'Read your book every day.', hint: 'Daily reading practice.', categoryName: 'Sentence' },
    { id: 'e-s-tree', type: 'sentence', native: 'Birds sing in the green tree.', roman: 'Birds sing in the green tree.', hint: 'Nature singing sound.', categoryName: 'Sentence' },
    { id: 'e-s-school', type: 'sentence', native: 'We go to school on time.', roman: 'We go to school on time.', hint: 'Daily punctuality habit.', categoryName: 'Sentence' }
  ]
};

const SLATE_THEMES = [
  { id: 'green', name: 'Traditional Green (روایتی تختی)', bg: 'bg-emerald-950', border: 'border-amber-700', textDefault: '#ffffff' },
  { id: 'black', name: 'Black Slate (काळी पाटी / سیاہ سلیٹ)', bg: 'bg-slate-950', border: 'border-slate-700', textDefault: '#fbbf24' },
  { id: 'white', name: 'White Notebook (सफेद वही / کاپی)', bg: 'bg-amber-50/90', border: 'border-amber-200', textDefault: '#1e293b' }
];

const COLOR_PALETTE = [
  { name: 'Chalk White', hex: '#ffffff' },
  { name: 'Yellow', hex: '#facc15' },
  { name: 'Lime', hex: '#4ade80' },
  { name: 'Sky Blue', hex: '#38bdf8' },
  { name: 'Pink', hex: '#f472b6' },
  { name: 'Orange', hex: '#fb923c' },
  { name: 'Ink Black', hex: '#0f172a' }
];

export const WritingPracticePad: React.FC<WritingPracticePadProps> = ({
  progress,
  onBackToMap,
  initialWord
}) => {
  const currentLang = progress.selectedLanguage || 'urdu';
  const isUrdu = currentLang === 'urdu';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Active filter category
  const [selectedCategory, setSelectedCategory] = useState<PracticeCategory>('all');

  // Custom word state
  const [customWord, setCustomWord] = useState<string>(initialWord || '');
  const [selectedColor, setSelectedColor] = useState('#facc15');
  const [penSize, setPenSize] = useState(6);
  const [isEraser, setIsEraser] = useState(false);
  const [slateTheme, setSlateTheme] = useState(SLATE_THEMES[0]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [hasWritten, setHasWritten] = useState(false);
  const [showDottedGuide, setShowDottedGuide] = useState(true);

  // Get full material for current language
  const languageMaterials = useMemo(() => {
    return FALLBACK_PRACTICE_ITEMS[currentLang] || FALLBACK_PRACTICE_ITEMS.urdu;
  }, [currentLang]);

  // Filtered items according to category tab
  const filteredMaterials = useMemo(() => {
    if (selectedCategory === 'all') return languageMaterials;
    return languageMaterials.filter((item) => item.type === selectedCategory);
  }, [languageMaterials, selectedCategory]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index if filtered list changes
  useEffect(() => {
    setCurrentIndex(0);
    clearCanvas();
  }, [selectedCategory, currentLang]);

  useEffect(() => {
    if (initialWord) {
      setCustomWord(initialWord);
    }
  }, [initialWord]);

  const presetItem = filteredMaterials[currentIndex] || languageMaterials[0];
  const activeNativeText = customWord.trim() ? customWord : (presetItem?.native || '');
  const activeRomanText = customWord.trim() 
    ? (currentLang === 'urdu' ? 'مشقی لفظ' : currentLang === 'marathi' ? 'सराव शब्द' : currentLang === 'hindi' ? 'अभ्यास शब्द' : 'Custom Word')
    : (presetItem?.roman || '');
  const activeHint = customWord.trim()
    ? (currentLang === 'urdu' ? 'اپنے لکھے ہوئے لفظ کو تختی پر لکھ کر مشق کریں' : currentLang === 'marathi' ? 'स्वतःचा शब्द पाटीवर लिहून सराव करा' : currentLang === 'hindi' ? 'अपने लिखे शब्द को स्लेट पर लिखकर अभ्यास करें' : 'Trace and practice your custom word on the digital slate')
    : (presetItem?.hint || '');

  // Exact Font Family
  const fontStyle = fontMap[currentLang] || fontMap.urdu;

  // Initialize Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set high DPI resolution
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    // Save initial blank state
    saveState();
  }, [currentIndex, slateTheme, activeNativeText]);

  const saveState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-10), imgData]);
  };

  const handleUndo = () => {
    if (history.length <= 1) {
      clearCanvas();
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const newHistory = [...history];
    newHistory.pop(); // Remove current
    const previousState = newHistory[newHistory.length - 1];
    if (previousState) {
      ctx.putImageData(previousState, 0, 0);
      setHistory(newHistory);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasWritten(false);
    saveState();
  };

  // Drawing Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasWritten(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = penSize;

    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = selectedColor;
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveState();
    }
  };

  const handlePlayAudio = () => {
    speakText(activeNativeText, currentLang);
  };

  const handleNextItem = () => {
    setCustomWord('');
    setCurrentIndex((prev) => (prev + 1) % filteredMaterials.length);
    clearCanvas();
    playSuccessSound();
  };

  const handlePrevItem = () => {
    setCustomWord('');
    setCurrentIndex((prev) => (prev - 1 + filteredMaterials.length) % filteredMaterials.length);
    clearCanvas();
  };

  const handlePrintWorksheet = () => {
    window.print();
  };

  // Category Tabs Configuration
  const categoryTabs = [
    {
      id: 'all' as PracticeCategory,
      label: isUrdu ? 'تمام مشقیں' : currentLang === 'marathi' ? 'सर्व सराव' : currentLang === 'hindi' ? 'सभी अभ्यास' : 'All Items',
      icon: '✨'
    },
    {
      id: 'letter' as PracticeCategory,
      label: isUrdu ? 'حروف' : currentLang === 'marathi' ? 'मुळाक्षरे' : currentLang === 'hindi' ? 'वर्णमाला' : 'Letters',
      icon: '🔤'
    },
    {
      id: '2-letter' as PracticeCategory,
      label: isUrdu ? 'دو حرفی الفاظ' : currentLang === 'marathi' ? '२ अक्षरी शब्द' : currentLang === 'hindi' ? '२ अक्षर शब्द' : '2-Letter Words',
      icon: '📖'
    },
    {
      id: '3-letter' as PracticeCategory,
      label: isUrdu ? 'تین حرفی الفاظ' : currentLang === 'marathi' ? '३ अक्षरी शब्द' : currentLang === 'hindi' ? '३ अक्षर शब्द' : '3-Letter Words',
      icon: '📚'
    },
    {
      id: '4-letter' as PracticeCategory,
      label: isUrdu ? 'چار حرفی' : currentLang === 'marathi' ? '४ अक्षरी व मात्रा' : currentLang === 'hindi' ? '४ अक्षर व मात्रा' : '4-Letter & Vowels',
      icon: '🎓'
    },
    {
      id: 'sentence' as PracticeCategory,
      label: isUrdu ? 'جملے' : currentLang === 'marathi' ? 'वाक्ये' : currentLang === 'hindi' ? 'सरल वाक्य' : 'Sentences',
      icon: '📜'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-5 sm:p-6 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 rtl:space-x-reverse mb-1">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur text-white">
              <PenTool className="w-7 h-7" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black">
              {isUrdu ? 'Digital Takhti & Writing Slate (لکھنے کی مشق کا پورٹل)' :
               currentLang === 'marathi' ? 'डिजिटल पाटी व सुलेखन सराव (Digital Slate)' :
               currentLang === 'hindi' ? 'डिजिटल स्लेट व लेखन अभ्यास (Digital Slate)' :
               'Digital Writing Slate & Handwriting Practice'}
            </h1>
          </div>
          <p className="text-xs text-amber-100 font-medium">
            {isUrdu ? 'حروفِ تہجی، دو حرفی، تین حرفی الفاظ اور جملوں کی نستعلیق خوشخطی مشق کریں!' :
             currentLang === 'marathi' ? 'मुळाक्षरे, २-३-४ अक्षरी शब्द आणि सोपी वाक्ये पाटीवर लिहून सुंदर हस्ताक्षर बनवा!' :
             currentLang === 'hindi' ? 'वर्णमाला, २-३-४ अक्षर वाले शब्द और सरल वाक्य स्लेट पर लिखकर सुंदर लिखावट सीखें!' :
             'Practice handwriting for Alphabet letters, CVC 2-letter, 3-letter, 4-letter words & sentences!'}
          </p>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <button
            onClick={handlePrintWorksheet}
            className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition flex items-center space-x-1.5 rtl:space-x-reverse"
          >
            <Printer className="w-4 h-4" />
            <span>Print Worksheet</span>
          </button>

          {onBackToMap && (
            <button
              onClick={onBackToMap}
              className="px-4 py-2 rounded-xl bg-white text-amber-900 font-extrabold text-xs hover:bg-amber-100 transition shadow-sm"
            >
              {isUrdu ? 'نقشہ پر واپس جائیں' : currentLang === 'marathi' ? 'रोडमॅप वर जा' : currentLang === 'hindi' ? 'रोडमैप पर जाएं' : 'Back to Roadmap'}
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs Strip (Letters vs 2-Letter vs 3-Letter vs 4-Letter vs Sentences) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categoryTabs.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCategory(tab.id);
                setCustomWord('');
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap shadow-xs ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md scale-[1.02] ring-2 ring-amber-400/40'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Word/Letter Selection Cards (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-amber-600 dark:text-amber-400 font-bold text-sm">
              <BookOpen className="w-4 h-4" />
              <span>
                {isUrdu ? 'مشق کا مواد (Exercises)' :
                 currentLang === 'marathi' ? 'सराव साहित्य (Exercises)' :
                 currentLang === 'hindi' ? 'अभ्यास सामग्री (Exercises)' :
                 'Practice Exercises'}
              </span>
            </div>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
              {currentIndex + 1} / {filteredMaterials.length}
            </span>
          </div>

          {/* Custom Word / Input Text on Slate */}
          <div className="p-3 bg-amber-50/70 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-1.5">
            <label className="text-[11px] font-bold text-amber-900 dark:text-amber-300 block">
              {isUrdu ? 'کوئی بھی حرف یا لفظ درج کریں (Custom Text):' :
               currentLang === 'marathi' ? 'स्वतःचा कोणताही शब्द किंवा अक्षर टाइप करा:' :
               currentLang === 'hindi' ? 'कोई भी अक्षर या शब्द टाइप करें:' :
               'Type any custom letter, word or sentence:'}
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={customWord}
                onChange={(e) => {
                  setCustomWord(e.target.value);
                  clearCanvas();
                }}
                placeholder={
                  isUrdu ? 'مثلاً: بھارت، کتاب، قلم...' :
                  currentLang === 'marathi' ? 'उदा. भारत, कमळ, शाळा...' :
                  currentLang === 'hindi' ? 'उदा. भारत, कमल, पाठशाला...' :
                  'e.g. apple, sun, tree...'
                }
                style={{ fontFamily: fontStyle }}
                className="w-full px-3 py-1.5 rounded-xl border border-amber-300 bg-white dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500"
                dir={isUrdu ? 'rtl' : 'ltr'}
              />
              {customWord && (
                <button
                  onClick={() => {
                    setCustomWord('');
                    clearCanvas();
                  }}
                  className="px-2 py-1 rounded-xl bg-slate-200 dark:bg-slate-700 text-xs text-slate-600 dark:text-slate-300"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* List of Practice Cards */}
          <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
            {filteredMaterials.map((item, idx) => {
              const isSelected = !customWord && idx === currentIndex;
              return (
                <button
                  key={item.id || idx}
                  onClick={() => {
                    setCustomWord('');
                    setCurrentIndex(idx);
                    clearCanvas();
                  }}
                  className={`w-full p-3.5 rounded-2xl text-right transition border flex items-center justify-between ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-600 shadow-md scale-[1.02]'
                      : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-left">
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}>
                      {item.categoryName || item.type}
                    </span>
                    <span className="text-xs font-bold">{item.roman}</span>
                  </div>

                  <div 
                    className="text-xl font-bold px-1"
                    style={{ fontFamily: fontStyle, lineHeight: isUrdu ? '1.8' : '1.3' }}
                    dir={isUrdu ? 'rtl' : 'ltr'}
                  >
                    {item.native}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive Writing Slate Canvas (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Active Target Banner */}
          <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 p-5 rounded-3xl border border-emerald-500/20 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {isUrdu ? 'لکھنے کے لیے ہدف (Target to Write):' :
                 currentLang === 'marathi' ? 'पाटीवर लिहिण्याचे अक्षर / शब्द (Target):' :
                 currentLang === 'hindi' ? 'स्लेट पर लिखने का अक्षर / शब्द (Target):' :
                 'Target Character / Word to Write:'}
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse flex-wrap gap-2">
                <span 
                  className="text-3xl sm:text-4xl font-black text-emerald-800 dark:text-emerald-300"
                  style={{ fontFamily: fontStyle, lineHeight: isUrdu ? '1.8' : '1.3' }}
                  dir={isUrdu ? 'rtl' : 'ltr'}
                >
                  {activeNativeText}
                </span>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                  ({activeRomanText})
                </span>
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-400 italic">
                💡 {activeHint}
              </div>
            </div>

            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <button
                onClick={handlePlayAudio}
                className="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center space-x-2 rtl:space-x-reverse active:scale-95"
              >
                <Volume2 className="w-5 h-5" />
                <span className="text-xs font-bold">
                  {isUrdu ? 'آواز سنیں' : currentLang === 'marathi' ? 'उच्चार ऐका' : currentLang === 'hindi' ? 'आवाज़ सुनें' : 'Listen Sound'}
                </span>
              </button>

              <button
                onClick={handlePrevItem}
                className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition text-slate-700 dark:text-slate-200 active:scale-95"
                title="Previous"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
              </button>

              <button
                onClick={handleNextItem}
                className="p-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition flex items-center space-x-1.5 rtl:space-x-reverse shadow-md active:scale-95"
              >
                <span className="text-xs">
                  {isUrdu ? 'اگلا' : currentLang === 'marathi' ? 'पुढील' : currentLang === 'hindi' ? 'अगला' : 'Next'}
                </span>
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Slate Controls Toolbar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md flex flex-wrap items-center justify-between gap-3">
            
            {/* Color Palette */}
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="text-xs font-bold text-slate-500 mr-1 rtl:ml-1">Color:</span>
              {COLOR_PALETTE.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => {
                    setSelectedColor(c.hex);
                    setIsEraser(false);
                  }}
                  className={`w-7 h-7 rounded-full transition transform ${
                    !isEraser && selectedColor === c.hex ? 'scale-125 ring-2 ring-offset-2 ring-amber-500' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>

            {/* Eraser & Stroke Size */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse flex-wrap gap-2">
              <button
                onClick={() => setIsEraser(!isEraser)}
                className={`p-2 rounded-xl border text-xs font-bold transition flex items-center space-x-1.5 rtl:space-x-reverse ${
                  isEraser
                    ? 'bg-rose-600 text-white border-rose-700 shadow-inner'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Eraser className="w-4 h-4" />
                <span>Eraser</span>
              </button>

              {/* Stroke Width Buttons */}
              <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {[4, 8, 12].map((size) => (
                  <button
                    key={size}
                    onClick={() => setPenSize(size)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                      penSize === size ? 'bg-amber-500 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {size === 4 ? 'Thin' : size === 8 ? 'Medium' : 'Thick'}
                  </button>
                ))}
              </div>

              {/* Guide Watermark Toggle */}
              <button
                onClick={() => setShowDottedGuide((prev) => !prev)}
                className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 ${
                  showDottedGuide
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                }`}
                title="Toggle Background Dotted Trace Guide"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{showDottedGuide ? 'Guide: On' : 'Guide: Off'}</span>
              </button>
            </div>

            {/* Clear & Undo Actions */}
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <button
                onClick={handleUndo}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse"
                title="Undo last stroke"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Undo</span>
              </button>

              <button
                onClick={clearCanvas}
                className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 hover:bg-rose-200 text-rose-700 dark:text-rose-300 text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse"
              >
                <Trash2 className="w-4 h-4" />
                <span>
                  {isUrdu ? 'تختی صاف کریں' : currentLang === 'marathi' ? 'पाटी पुसा' : currentLang === 'hindi' ? 'स्लेट साफ करें' : 'Clear Slate'}
                </span>
              </button>
            </div>

          </div>

          {/* Digital Slate Canvas Board */}
          <div className={`relative rounded-3xl p-6 border-4 shadow-2xl transition duration-300 ${slateTheme.bg} ${slateTheme.border} min-h-[340px] flex items-center justify-center overflow-hidden`}>
            
            {/* Background Guided Dotted Line / Tracing Outline */}
            {showDottedGuide && (
              <div 
                className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none select-none text-6xl md:text-8xl font-black px-6 text-center break-words"
                style={{ 
                  color: slateTheme.textDefault, 
                  fontFamily: fontStyle,
                  lineHeight: isUrdu ? '1.8' : '1.3'
                }}
                dir={isUrdu ? 'rtl' : 'ltr'}
              >
                {activeNativeText}
              </div>
            )}

            {/* Canvas Surface */}
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-full min-h-[290px] cursor-crosshair touch-none z-10 relative"
            />

            {/* Slate Footer Watermark */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white/40 pointer-events-none">
              <span>
                {customWord ? 'Custom Practice' : `${presetItem?.categoryName || 'Item'} • ${currentIndex + 1}/${filteredMaterials.length}`}
              </span>
              <span>
                {isUrdu ? 'خوشخطی کے لیے انگلی، قلم یا ماؤس کا استعمال کریں' :
                 currentLang === 'marathi' ? 'पाटीवर गिरवण्यासाठी बोट किंवा स्टाइलस वापरा' :
                 currentLang === 'hindi' ? 'स्लेट पर लिखने के लिए उंगली या स्टाइलस का उपयोग करें' :
                 'Use fingers, stylus or mouse to trace on slate'}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
