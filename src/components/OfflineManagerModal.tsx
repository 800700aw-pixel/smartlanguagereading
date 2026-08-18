import React, { useState } from 'react';
import { X, Wifi, WifiOff, Download, CheckCircle2, HardDrive, RefreshCw } from 'lucide-react';
import { UserProgress, LanguageId } from '../types';
import { LANGUAGES } from '../data/languages';
import { playSuccessSound } from '../utils/speech';

interface OfflineManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const OfflineManagerModal: React.FC<OfflineManagerModalProps> = ({
  isOpen,
  onClose,
  progress,
  onUpdateProgress,
}) => {
  const [downloadingLang, setDownloadingLang] = useState<LanguageId | null>(null);

  if (!isOpen) return null;

  const handleToggleOfflineMode = () => {
    onUpdateProgress((prev) => ({ ...prev, offlineMode: !prev.offlineMode }));
    playSuccessSound();
  };

  const handleDownloadLanguagePack = (langId: LanguageId) => {
    setDownloadingLang(langId);
    setTimeout(() => {
      onUpdateProgress((prev) => {
        const currentDownloaded = prev.downloadedLanguages || [];
        const updated = currentDownloaded.includes(langId)
          ? currentDownloaded
          : [...currentDownloaded, langId];
        return { ...prev, downloadedLanguages: updated };
      });
      setDownloadingLang(null);
      playSuccessSound();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="p-2.5 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
              <WifiOff className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Offline School PWA Mode
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Study anywhere without an active internet connection
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Offline Toggle Switch */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            {progress.offlineMode ? (
              <WifiOff className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            ) : (
              <Wifi className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            )}
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Offline Mode Status
              </div>
              <div className="text-xs text-slate-500">
                {progress.offlineMode ? 'Active (Using local cached storage)' : 'Online (Connected)'}
              </div>
            </div>
          </div>

          <button
            onClick={handleToggleOfflineMode}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              progress.offlineMode
                ? 'bg-teal-600 text-white'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {progress.offlineMode ? 'Enabled' : 'Enable'}
          </button>
        </div>

        {/* Language Pack Downloads */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Downloaded Offline Language Qaida Packs:
          </div>

          <div className="space-y-2">
            {Object.values(LANGUAGES).map((lang) => {
              const isDownloaded = progress.downloadedLanguages.includes(lang.id);
              const isDownloading = downloadingLang === lang.id;

              return (
                <div
                  key={lang.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                    <span className="text-2xl">{lang.flag}</span>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {lang.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isDownloaded ? 'Downloaded (Offline Ready)' : 'Available for Offline'}
                      </div>
                    </div>
                  </div>

                  {isDownloaded ? (
                    <span className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1 rtl:ml-1" />
                      Downloaded
                    </span>
                  ) : (
                    <button
                      onClick={() => handleDownloadLanguagePack(lang.id)}
                      disabled={isDownloading}
                      className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition flex items-center space-x-1 rtl:space-x-reverse"
                    >
                      {isDownloading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Pack</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
