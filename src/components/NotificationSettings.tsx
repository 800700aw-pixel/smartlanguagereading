import React, { useState } from 'react';
import { UserProgress } from '../types';
import { saveUserProgress } from '../utils/storage';
import { Bell, Clock, CheckCircle2, ShieldAlert, Sparkles, X } from 'lucide-react';

interface NotificationSettingsProps {
  progress: UserProgress;
  onUpdateProgress: (progress: UserProgress) => void;
  onClose: () => void;
}

export const NotificationSettings: React.FC<NotificationSettingsProps> = ({
  progress,
  onUpdateProgress,
  onClose,
}) => {
  const [enabled, setEnabled] = useState(progress.notificationsEnabled);
  const [reminderTime, setReminderTime] = useState(progress.reminderTime);
  const [notificationSent, setNotificationSent] = useState(false);

  const handleToggle = async () => {
    if (!enabled) {
      if ('Notification' in window) {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          setEnabled(true);
        } else {
          alert('Notification permission denied in browser.');
          return;
        }
      } else {
        setEnabled(true);
      }
    } else {
      setEnabled(false);
    }
  };

  const handleSave = () => {
    const updated = {
      ...progress,
      notificationsEnabled: enabled,
      reminderTime: reminderTime,
    };
    saveUserProgress(updated);
    onUpdateProgress(updated);

    // Test notification trigger
    if (enabled && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('BhashaSetu Daily Reminder Set! 📚', {
        body: `Daily study reminder active at ${reminderTime}. Keep up your streak!`,
        icon: '/manifest.json'
      });
      setNotificationSent(true);
    } else {
      setNotificationSent(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Daily Study Reminders
              </h3>
              <p className="text-xs text-slate-500">Push notifications for maintaining your streak</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Controls */}
        <div className="space-y-4 text-xs font-medium">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100 block">
                Enable Daily Notifications
              </span>
              <span className="text-slate-500 text-[11px]">
                Receive a daily reminder on your device
              </span>
            </div>

            <button
              onClick={handleToggle}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${
                enabled
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {enabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div>
            <label className="block text-slate-500 mb-1 font-bold">Reminder Time</label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          {notificationSent && (
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Reminder schedule saved successfully!</span>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
          >
            Close
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-md"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
