import React, { useState } from 'react';
import { X, Award, Mic, Clock, CheckCircle2, FileText, Printer, Sparkles, User, GraduationCap } from 'lucide-react';
import { UserProgress, ReadingStageId, ReadingAssessment } from '../types';
import { saveReadingAssessment } from '../utils/storage';
import { startSpeechRecognition, playSuccessSound } from '../utils/speech';

interface TeacherAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const TeacherAssessmentModal: React.FC<TeacherAssessmentModalProps> = ({
  isOpen,
  onClose,
  progress,
  onUpdateProgress,
}) => {
  const [activeTab, setActiveTab] = useState<'evaluator' | 'history' | 'worksheet'>('evaluator');
  
  // Evaluator Form State
  const [studentName, setStudentName] = useState('Sara Khan (Grade 2)');
  const [selectedStage, setSelectedStage] = useState<ReadingStageId>('do_hurufi');
  const [targetPassage, setTargetPassage] = useState('سبق کاپی پر لکھو اور استاد کا ادب کرو۔');
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [timeSpent, setTimeSpent] = useState(25);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<ReadingAssessment | null>(null);

  if (!isOpen) return null;

  const handleStartMicEvaluation = () => {
    setIsRecording(true);
    setSpokenTranscript('');

    startSpeechRecognition(
      progress.selectedLanguage,
      (transcript) => {
        setIsRecording(false);
        setSpokenTranscript(transcript);
        playSuccessSound();
      },
      (err) => {
        setIsRecording(false);
      }
    );
  };

  const handleRunAiEvaluation = async () => {
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/evaluate-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetText: targetPassage,
          spokenText: spokenTranscript || targetPassage,
          language: progress.selectedLanguage,
          timeSeconds: timeSpent
        })
      });

      if (res.ok) {
        const data = await res.json();
        const newEval = saveReadingAssessment({
          studentName,
          language: progress.selectedLanguage,
          stage: selectedStage,
          wordsReadCount: (targetPassage.match(/\S+/g) || []).length,
          timeSpentSeconds: timeSpent,
          wpm: data.wpm || 24,
          accuracyScorePercent: data.accuracyScorePercent || 92,
          rating: data.rating || 'Mumtaz (Excellent)',
          teacherNotes: data.feedbackText || 'Good reading rhythm and clear letter pronunciation.',
          date: new Date().toISOString().split('T')[0]
        });

        onUpdateProgress((prev) => ({
          ...prev,
          assessments: newEval.assessments
        }));

        setEvaluationResult(newEval.assessments[0]);
        playSuccessSound();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handlePrintWorksheet = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold">School Teacher Portal (استاد کا پورٹل)</h2>
              <p className="text-xs text-emerald-100">
                Student Reading Evaluation • WPM Reading Speed • Printable Worksheets
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2 gap-2">
          <button
            onClick={() => setActiveTab('evaluator')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 rtl:space-x-reverse ${
              activeTab === 'evaluator'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Reading Test Evaluator</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 rtl:space-x-reverse ${
              activeTab === 'history'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Student Certificates ({progress.assessments.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('worksheet')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 rtl:space-x-reverse ${
              activeTab === 'worksheet'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Printable Test Sheet</span>
          </button>
        </div>

        {/* Tab 1: Evaluator */}
        {activeTab === 'evaluator' && (
          <div className="p-6 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Student Name & Grade:
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3 rtl:right-3 rtl:left-auto" />
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full pl-9 pr-3 rtl:pr-9 rtl:pl-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Reading Stage:
                </label>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value as ReadingStageId)}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="do_hurufi">Level 2: 2-Letter Words (دو حرفی)</option>
                  <option value="teen_hurufi">Level 3: 3-Letter Words (تین حرفی)</option>
                  <option value="char_hurufi">Level 4: 4-Letter Words (چار حرفی)</option>
                  <option value="jumlay">Level 5: Sentence Reading (جملے)</option>
                  <option value="stories">Level 6: Story Reading (کہانیاں)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Target Reading Passage for Assessment:
              </label>
              <textarea
                rows={2}
                value={targetPassage}
                onChange={(e) => setTargetPassage(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Mic Record & Timer Controls */}
            <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={handleStartMicEvaluation}
                  disabled={isRecording}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-2 rtl:space-x-reverse transition ${
                    isRecording ? 'bg-rose-600 text-white animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  <span>{isRecording ? 'Recording Student Voice...' : 'Record Student Reading (Mic)'}</span>
                </button>

                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Time Taken:</span>
                  <input
                    type="number"
                    value={timeSpent}
                    onChange={(e) => setTimeSpent(Number(e.target.value))}
                    className="w-16 p-1 rounded-lg border text-center text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  />
                  <span className="text-xs text-slate-500">sec</span>
                </div>
              </div>

              {spokenTranscript && (
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <span className="font-bold text-emerald-600">Spoken Transcript:</span> "{spokenTranscript}"
                </div>
              )}
            </div>

            <button
              onClick={handleRunAiEvaluation}
              disabled={isEvaluating}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isEvaluating ? 'Evaluating Student Accuracy & WPM...' : 'Generate Teacher Assessment & Score'}</span>
            </button>

            {/* Generated Result Card */}
            {evaluationResult && (
              <div className="bg-emerald-50 dark:bg-emerald-950/60 p-6 rounded-2xl border-2 border-emerald-500 space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-600 text-white">
                    {evaluationResult.rating}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {evaluationResult.date}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                      {evaluationResult.wpm}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500">
                      Reading Speed (WPM)
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <div className="text-2xl font-black text-teal-700 dark:text-teal-400">
                      {evaluationResult.accuracyScorePercent}%
                    </div>
                    <div className="text-[11px] font-bold text-slate-500">
                      Accuracy Score
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">Teacher Note:</span> {evaluationResult.teacherNotes}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Tab 2: History & Certificates */}
        {activeTab === 'history' && (
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {progress.assessments.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                No student reading evaluations recorded yet. Run a test in Evaluator tab.
              </div>
            ) : (
              progress.assessments.map((a) => (
                <div key={a.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 dark:text-white text-base">
                      {a.studentName}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {a.rating}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 rtl:space-x-reverse text-xs text-slate-600 dark:text-slate-400 font-semibold">
                    <span>Speed: {a.wpm} WPM</span>
                    <span>Accuracy: {a.accuracyScorePercent}%</span>
                    <span>Date: {a.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    "{a.teacherNotes}"
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Printable Worksheet Sheet */}
        {activeTab === 'worksheet' && (
          <div className="p-6 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 text-center space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Classroom Dictation & Homework Sheet (املا و مشق)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Generate and print a physical paper practice sheet for 2-letter, 3-letter, and sentence reading for primary school students:
              </p>

              <button
                onClick={handlePrintWorksheet}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center space-x-2 rtl:space-x-reverse shadow-md transition"
              >
                <Printer className="w-4 h-4" />
                <span>Print Worksheet Page</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
