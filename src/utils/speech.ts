// Web Speech API and Web Audio API helper for BhashaSetu

// Language speech codes and primary language tags
const SPEECH_CODES: Record<string, string> = {
  urdu: 'ur-PK',
  hindi: 'hi-IN',
  marathi: 'mr-IN',
  english: 'en-US',
};

// Isolated Urdu letters mapped to full phonetic letter names for natural TTS pronunciation
const URDU_LETTER_SPOKEN_MAP: Record<string, string> = {
  'ا': 'الف',
  'آ': 'مد آ',
  'ب': 'بے',
  'پ': 'پے',
  'ت': 'تے',
  'ٹ': 'ٹے',
  'ث': 'ثے',
  'ج': 'جیم',
  'چ': 'چے',
  'ح': 'حے',
  'خ': 'خے',
  'د': 'دال',
  'ڈ': 'ڈال',
  'ذ': 'ذال',
  'ر': 'رے',
  'ڑ': 'ڑے',
  'ز': 'زے',
  'ژ': 'ژے',
  'س': 'سین',
  'ش': 'شین',
  'ص': 'صاد',
  'ض': 'ضاد',
  'ط': 'طوئے',
  'ظ': 'ظوئے',
  'ع': 'عین',
  'غ': 'غین',
  'ف': 'فے',
  'ق': 'قاف',
  'ک': 'کاف',
  'گ': 'گاف',
  'ل': 'لام',
  'م': 'میم',
  'ن': 'نون',
  'ں': 'نون غنہ',
  'و': 'واؤ',
  'ہ': 'چھوٹی ہے',
  'ھ': 'دو چشمی ہے',
  'ء': 'ہمزہ',
  'ی': 'چھوٹی یے',
  'ے': 'بڑی یے'
};

// Isolated Devanagari matras mapped to clear names
const DEVANAGARI_MATRA_SPOKEN_MAP: Record<string, string> = {
  'ा': 'आ की मात्रा',
  'ि': 'इ की मात्रा',
  'ी': 'ई की मात्रा',
  'ु': 'उ की मात्रा',
  'ू': 'ऊ की मात्रा',
  'े': 'ए की मात्रा',
  'ै': 'ऐ की मात्रा',
  'ो': 'ओ की मात्रा',
  'ौ': 'औ की मात्रा',
  'ं': 'अनुस्वार',
  'ः': 'विसर्ग',
  'ॅ': 'ऑ ॲ स्वर',
  'ॉ': 'ऑ स्वर',
  'ृ': 'ऋ की मात्रा'
};

// Initialize voice listener early to populate voices cache
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  } catch (e) {
    // Ignore initial voice retrieval errors
  }
}

// Audio elements tracking & in-memory cache for zero-latency audio playback
let currentPlayingAudio: HTMLAudioElement | null = null;
const audioBlobCache = new Map<string, string>();

/**
 * High-reliability server TTS audio player
 * Bypasses OS voice limitations on Windows/Desktop/Chromebooks
 */
function playServerTTS(text: string, language: string, rate: number = 0.9): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      // Stop previous playing audio
      if (currentPlayingAudio) {
        currentPlayingAudio.pause();
        currentPlayingAudio.currentTime = 0;
        currentPlayingAudio = null;
      }

      // Stop any browser speech synthesis if active
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }

      const cacheKey = `${language}:${text}`;
      let audioUrl = audioBlobCache.get(cacheKey);

      if (!audioUrl) {
        audioUrl = `/api/tts?text=${encodeURIComponent(text)}&lang=${encodeURIComponent(language)}`;
      }

      const audio = new Audio(audioUrl);
      currentPlayingAudio = audio;
      audio.playbackRate = Math.max(0.7, Math.min(1.4, rate));

      let hasResolved = false;

      const timeoutId = setTimeout(() => {
        if (!hasResolved) {
          hasResolved = true;
          if (currentPlayingAudio === audio) {
            currentPlayingAudio = null;
          }
          resolve(false);
        }
      }, 6000);

      audio.onended = () => {
        if (!hasResolved) {
          hasResolved = true;
          clearTimeout(timeoutId);
          if (currentPlayingAudio === audio) {
            currentPlayingAudio = null;
          }
          resolve(true);
        }
      };

      audio.onerror = () => {
        if (!hasResolved) {
          hasResolved = true;
          clearTimeout(timeoutId);
          if (currentPlayingAudio === audio) {
            currentPlayingAudio = null;
          }
          resolve(false);
        }
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (!hasResolved) {
            hasResolved = true;
            clearTimeout(timeoutId);
            if (currentPlayingAudio === audio) {
              currentPlayingAudio = null;
            }
            resolve(false);
          }
        });
      }
    } catch (e) {
      resolve(false);
    }
  });
}

// Smart voice finder with language cross-compatibility (e.g. Hindi voice for Marathi Devanagari)
function getBestVoiceForLanguage(language: string): { voice: SpeechSynthesisVoice | null; effectiveLang: string } {
  const langKey = language.toLowerCase();
  const defaultCode = SPEECH_CODES[langKey] || 'en-US';

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { voice: null, effectiveLang: defaultCode };
  }

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) {
    if (langKey === 'marathi') return { voice: null, effectiveLang: 'hi-IN' };
    if (langKey === 'urdu') return { voice: null, effectiveLang: 'ur-PK' };
    return { voice: null, effectiveLang: defaultCode };
  }

  if (langKey === 'marathi') {
    const mrVoice = voices.find((v) => v.lang.toLowerCase().startsWith('mr') || v.name.toLowerCase().includes('marathi'));
    if (mrVoice) return { voice: mrVoice, effectiveLang: mrVoice.lang };

    const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi') || v.name.toLowerCase().includes('hindi'));
    if (hiVoice) return { voice: hiVoice, effectiveLang: hiVoice.lang || 'hi-IN' };

    const inVoice = voices.find((v) => v.lang.toLowerCase().includes('in'));
    if (inVoice) return { voice: inVoice, effectiveLang: inVoice.lang };
    
    return { voice: null, effectiveLang: 'hi-IN' };
  }

  if (langKey === 'urdu') {
    const urVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ur') || v.name.toLowerCase().includes('urdu'));
    if (urVoice) return { voice: urVoice, effectiveLang: urVoice.lang };

    const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi') || v.name.toLowerCase().includes('hindi'));
    if (hiVoice) return { voice: hiVoice, effectiveLang: hiVoice.lang || 'hi-IN' };

    const arVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
    if (arVoice) return { voice: arVoice, effectiveLang: arVoice.lang };

    return { voice: null, effectiveLang: 'ur-PK' };
  }

  if (langKey === 'hindi') {
    const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith('hi') || v.name.toLowerCase().includes('hindi'));
    if (hiVoice) return { voice: hiVoice, effectiveLang: hiVoice.lang };

    const mrVoice = voices.find((v) => v.lang.toLowerCase().startsWith('mr'));
    if (mrVoice) return { voice: mrVoice, effectiveLang: mrVoice.lang };

    return { voice: null, effectiveLang: 'hi-IN' };
  }

  if (langKey === 'english') {
    const enVoice = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (enVoice) return { voice: enVoice, effectiveLang: enVoice.lang };
  }

  return { voice: null, effectiveLang: defaultCode };
}

/**
 * Play speech using Web Speech Synthesis as fallback
 */
function playBrowserSpeechSynthesis(processedText: string, language: string, rate: number = 0.9): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve(false);
      return;
    }

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(processedText);
      const { voice, effectiveLang } = getBestVoiceForLanguage(language);

      utterance.lang = effectiveLang;
      utterance.rate = rate;

      if (voice) {
        utterance.voice = voice;
      }

      let isFinished = false;

      const watchdog = setTimeout(() => {
        if (!isFinished) {
          isFinished = true;
          resolve(false);
        }
      }, 4000);

      utterance.onend = () => {
        if (!isFinished) {
          isFinished = true;
          clearTimeout(watchdog);
          resolve(true);
        }
      };

      utterance.onerror = () => {
        if (!isFinished) {
          isFinished = true;
          clearTimeout(watchdog);
          resolve(false);
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      resolve(false);
    }
  });
}

// Master speakText function: High compatibility for both Desktop PCs and Mobile devices
export async function speakText(text: string, language: string, rate = 0.9): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) {
    return;
  }

  // Expand isolated letters/matras to full phonetics
  let processedText = trimmed;
  if (language === 'urdu' && URDU_LETTER_SPOKEN_MAP[trimmed]) {
    processedText = URDU_LETTER_SPOKEN_MAP[trimmed];
  } else if ((language === 'marathi' || language === 'hindi') && DEVANAGARI_MATRA_SPOKEN_MAP[trimmed]) {
    processedText = DEVANAGARI_MATRA_SPOKEN_MAP[trimmed];
  }

  // Strategy 1: For non-English languages (Urdu, Marathi, Hindi) where Windows desktop lacks installed voices,
  // execute Server TTS stream directly for guaranteed crystal-clear pronunciation!
  if (language === 'urdu' || language === 'marathi' || language === 'hindi') {
    const serverSuccess = await playServerTTS(processedText, language, rate);
    if (serverSuccess) {
      return;
    }
    // If server stream was blocked, try browser speech synthesis
    const synthSuccess = await playBrowserSpeechSynthesis(processedText, language, rate);
    if (synthSuccess) {
      return;
    }
    // Subtle acoustic confirmation tone if audio failed
    playBeep(480, 0.1);
    return;
  }

  // Strategy 2: For English, try browser synthesis first (standard on all computers), then Server TTS fallback
  const synthSuccess = await playBrowserSpeechSynthesis(processedText, 'english', rate);
  if (synthSuccess) {
    return;
  }

  const serverSuccess = await playServerTTS(processedText, 'english', rate);
  if (!serverSuccess) {
    playBeep(480, 0.1);
  }
}

// Web Audio API Sound Effects Synthesizer (No external mp3 needed!)
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playBeep(freq = 440, duration = 0.15) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // Ignore audio context errors
  }
}

export function playSuccessSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.2);
    });
  } catch (e) {}
}

export function playCardFlipSound() {
  playBeep(320, 0.05);
}

export function playPopSound() {
  playBeep(650, 0.04);
}

export function playWrongSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [250, 180].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.15);
    });
  } catch (e) {}
}

export function playVictorySound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.35);
    });
  } catch (e) {}
}

export function playXpSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [600, 900].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.1, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.15);
    });
  } catch (e) {}
}

// Browser Microphone Speech Recognition Helper
export function startSpeechRecognition(
  language: string,
  onResult: (text: string) => void,
  onError: (err: string) => void
): { stop: () => void } | null {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    onError('Speech recognition is not supported in this browser.');
    return null;
  }

  try {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = SPEECH_CODES[language] || 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onerror = (event: any) => {
      onError(event.error || 'Speech recognition error');
    };

    recognition.start();

    return {
      stop: () => {
        try {
          recognition.stop();
        } catch (e) {}
      },
    };
  } catch (err: any) {
    onError(err.message || 'Could not start microphone');
    return null;
  }
}
