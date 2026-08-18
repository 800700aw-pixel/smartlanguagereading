import React, { useState, useEffect } from 'react';
import { 
  Download, 
  X, 
  CheckCircle2, 
  Smartphone, 
  Monitor, 
  Share2, 
  PlusSquare, 
  Sparkles, 
  WifiOff, 
  Laptop
} from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: any;
  onInstalled?: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  onInstalled
}) => {
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);

  useEffect(() => {
    // Check if running as installed standalone app
    const isRunningStandalone = window.matchMedia('(display-mode: standalone)').matches || 
      (window.navigator as any).standalone || 
      document.referrer.includes('android-app://');
    setIsStandalone(Boolean(isRunningStandalone));

    // Check device type
    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));
    setIsAndroid(/android/.test(userAgent));
  }, []);

  if (!isOpen) return null;

  const activePrompt = deferredPrompt || (window as any).deferredPWAInstallPrompt;

  const handleInstallClick = async () => {
    if (activePrompt) {
      try {
        activePrompt.prompt();
        const choiceResult = await activePrompt.userChoice;
        if (choiceResult.outcome === 'accepted') {
          setInstallSuccess(true);
          (window as any).deferredPWAInstallPrompt = null;
          if (onInstalled) onInstalled();
        }
      } catch (err) {
        console.error('PWA install error:', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-700 via-teal-800 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-inner">
              <Download className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                Install SmartLanguage App
              </h3>
              <p className="text-xs text-emerald-200 font-medium">
                Install on Phone, Tablet or Computer (PWA)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Status Message if already installed */}
          {isStandalone || installSuccess ? (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="text-base font-black text-emerald-800 dark:text-emerald-200">
                App is Successfully Installed!
              </h4>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                You can now launch SmartLanguage directly from your Home Screen or App Launcher.
              </p>
            </div>
          ) : (
            <>
              {/* Native Quick Install Button */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-teal-500/15 border-2 border-emerald-500/40 text-center space-y-3 shadow-sm">
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Direct App Install (थेट इन्स्टॉलेशन)
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {activePrompt
                    ? 'Click below to directly install SmartLanguage onto your device.'
                    : isIOS
                    ? 'On iOS Safari: Tap Share (⎋) at bottom ➔ "Add to Home Screen" (➕).'
                    : 'Click below or follow the simple 2-step guide for your browser.'}
                </p>
                <button
                  onClick={handleInstallClick}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition active:scale-95"
                >
                  <Download className="w-5 h-5" />
                  <span>Direct Install / ॲप इन्स्टॉल करा</span>
                </button>
              </div>

              {/* Benefits of Installing */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                    <WifiOff className="w-4 h-4" />
                    <span>Works 100% Offline</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Study anytime without internet connection in remote classrooms.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-black text-amber-600 dark:text-amber-400">
                    <Sparkles className="w-4 h-4" />
                    <span>Fast Full Screen</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    No browser address bars, smooth audio, and instant loading.
                  </p>
                </div>
              </div>

              {/* Manual Installation Guides by Device */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  How to Install on Different Devices:
                </h4>

                {/* 1. Android Guide */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 font-black text-xs text-slate-800 dark:text-slate-200">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <span>Android (Google Chrome):</span>
                  </div>
                  <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1 pl-1 font-medium">
                    <li>Tap the three dots menu (⋮) in Chrome at top-right.</li>
                    <li>Select <span className="font-bold text-slate-800 dark:text-slate-200">"Add to Home Screen"</span> or <span className="font-bold text-slate-800 dark:text-slate-200">"Install App"</span>.</li>
                    <li>Click <span className="font-bold text-emerald-600">Install</span> to finish.</li>
                  </ol>
                </div>

                {/* 2. iOS Safari Guide */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 font-black text-xs text-slate-800 dark:text-slate-200">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span>iPhone / iPad (Safari):</span>
                  </div>
                  <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1 pl-1 font-medium">
                    <li>Tap the <span className="font-bold text-slate-800 dark:text-slate-200">Share button</span> (square with arrow ⎋) at the bottom.</li>
                    <li>Scroll down and tap <span className="font-bold text-slate-800 dark:text-slate-200">"Add to Home Screen"</span> (➕).</li>
                    <li>Tap <span className="font-bold text-blue-600">Add</span> in the top right corner.</li>
                  </ol>
                </div>

                {/* 3. Computer / Desktop Guide */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 font-black text-xs text-slate-800 dark:text-slate-200">
                    <Laptop className="w-4 h-4 text-purple-600" />
                    <span>Computer (Chrome / Edge):</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    Look for the <span className="font-bold text-slate-800 dark:text-slate-200">Install icon (⊕)</span> on the right side of your browser address bar and click it.
                  </p>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-black transition"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
