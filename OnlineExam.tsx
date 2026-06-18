import { useState, useEffect } from 'react';
import { Award, Clock, ChevronRight, ChevronLeft, CheckSquare, RefreshCw, BookmarkCheck } from 'lucide-react';
import type { OnlineExam } from '../types';

interface OnlineExamProps {
  examsList: OnlineExam[];
  userRole: string;
  onGradeSubmitted: (examId: string, finalScore: number) => void;
  examStatus: 'pending' | 'submitted';
  examScore?: number;
}

export default function OnlineExamComponent({ 
  examsList, 
  userRole, 
  onGradeSubmitted,
  examStatus,
  examScore
}: OnlineExamProps) {
  const [selectedExam, setSelectedExam] = useState<OnlineExam | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [studentAnswers, setStudentAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [autoSaveText, setAutoSaveText] = useState('All changes saved instantly');
  const [isExamActive, setIsExamActive] = useState(false);

  // Load Exam quiz duration setup
  const startExamInstance = (exam: OnlineExam) => {
    if (userRole !== 'student') {
      alert("Test portals are strictly designated for student users. Log in as Alex Miller student@school.com to test examinations.");
      return;
    }
    setSelectedExam(exam);
    setIsExamActive(true);
    setCurrentQuestionIndex(0);
    setStudentAnswers({});
    setTimeLeft(exam.durationMinutes * 60);
  };

  // Settle Countdown timer logic
  useEffect(() => {
    if (!isExamActive || timeLeft <= 0) {
      if (isExamActive && timeLeft === 0) {
        // Auto-submit on expiration
        finalizeQuizSubmission();
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isExamActive]);

  // Format countdown text string
  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60);
    const s = secs % 60;
    return `${min.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const selectOption = (questionId: number, optionIndex: number) => {
    setStudentAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    setAutoSaveText('Saving response...');
    
    // Simulate high frequency auto-save interval
    setTimeout(() => {
      setAutoSaveText('All changes saved to cloud');
    }, 400);
  };

  const finalizeQuizSubmission = () => {
    if (!selectedExam) return;

    let points = 0;
    const questions = selectedExam.questions || [];
    questions.forEach((q) => {
      if (studentAnswers[q.id] === q.correctOptionIndex) {
        points += 1;
      }
    });

    const scorePct = Math.round((points / questions.length) * 100);
    
    onGradeSubmitted(selectedExam.id, scorePct);
    setIsExamActive(false);
    setSelectedExam(null);
    alert(`Quiz successfully completed! Your Auto-Graded score is: ${scorePct}%. Results saved directly is dashboard metrics.`);
  };

  // Render the pre-exam launch room
  if (!isExamActive) {
    const targetExam = examsList[0]; // Quantitative equations quiz
    return (
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 animate-fade-in text-brand-dark">
        <div className="flex items-center justify-between border-b border-slate-50 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Award className="text-brand-purple" size={20} />
              <h3 className="font-display font-bold text-lg text-slate-800">Online Examination lobby</h3>
            </div>
            <p className="text-xs text-slate-450 font-medium">Verify countdown timers, auto-grading controllers, and submit your answers.</p>
          </div>
        </div>

        {examStatus === 'submitted' ? (
          /* Scoring details visual card */
          <div className="max-w-md mx-auto text-center border border-emerald-100 bg-emerald-50/20 p-8 rounded-[2rem] space-y-4">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <Award size={32} />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-base text-slate-800">Excellent, exam evaluation posted!</h4>
              <p className="text-xs text-slate-400">Class: <strong>Grade 10-A Maths</strong> | Teacher: David Miller</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-emerald-50 w-fit mx-auto space-y-1">
              <p className="text-[10px] text-slate-400 tracking-wider font-extrabold uppercase leading-none">Scoring Result</p>
              <h3 className="text-3xl font-extrabold text-slate-800 leading-none">{examScore}%</h3>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Your results settled on the school server. You may close this portal or review course handouts on Materials tab.
            </p>
          </div>
        ) : (
          /* Available Active Exams */
          <div className="border border-slate-100 rounded-3xl p-6 hover:border-slate-200 transition-all space-y-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block text-[10px] font-extrabold tracking-wide uppercase bg-purple-50 text-brand-purple px-2 py-0.5 rounded">
                Active Assessment
              </span>
              <h4 className="font-display font-bold text-base text-slate-800">{targetExam.title}</h4>
              <p className="text-xs text-slate-500 leading-normal max-w-lg">Course: {targetExam.subject} | Duration: {targetExam.durationMinutes} Minutes | Includes: {targetExam.questions?.length} multiple choice questions.</p>
            </div>

            <button
              onClick={() => startExamInstance(targetExam)}
              className="bg-brand-blue text-white hover:bg-blue-600 font-bold text-xs py-3.5 px-6 rounded-xl shadow-md cursor-pointer transition-colors whitespace-nowrap h-fit text-center"
            >
              Start Exam Instance
            </button>
          </div>
        )}
      </div>
    );
  }

  // Active testing interface panel
  const activeQuestionsList = selectedExam?.questions || [];
  const activeQuestion = activeQuestionsList[currentQuestionIndex];

  return (
    <div className="fixed inset-0 bg-slate-900/95 overflow-y-auto text-white p-4 md:p-8 z-50 flex items-center justify-center select-none">
      
      {/* Test Center Container */}
      <div className="w-full max-w-5xl bg-slate-950 border border-slate-850 rounded-[2.5rem] shadow-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-[500px]">
        
        {/* Left Side: Active question and options stream */}
        <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Nav top header */}
            <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-3 rounded-2xl">
              <span className="text-xs font-semibold text-slate-400">Question {currentQuestionIndex + 1} of {activeQuestionsList.length}</span>
              
              <div className="flex items-center gap-2 text-brand-blue font-mono font-bold text-xs">
                <RefreshCw size={12} className="animate-spin text-slate-405" />
                <span className="text-slate-400 font-semibold">{autoSaveText}</span>
              </div>
            </div>

            {/* Prompt */}
            <div className="space-y-2 mt-4 text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-wide text-brand-blue">Active Question Prompt</span>
              <h3 className="font-display font-medium text-lg text-slate-100">{activeQuestion.text}</h3>
            </div>

            {/* Choice Options list */}
            <div className="space-y-3 pt-4 text-left">
              {activeQuestion.options.map((opt, oIdx) => {
                const isSelected = studentAnswers[activeQuestion.id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    onClick={() => selectOption(activeQuestion.id, oIdx)}
                    className={`w-full text-left p-4 rounded-2xl flex items-center gap-3 border transition-all text-sm font-semibold cursor-pointer ${
                      isSelected 
                        ? 'bg-brand-blue/15 border-brand-blue text-white shadow-lg' 
                        : 'bg-slate-900 border-slate-850 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[11px] ${
                      isSelected ? 'border-brand-blue bg-brand-blue text-white font-bold' : 'border-slate-600 text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation deck */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-900">
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 rounded-xl flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Prev Unit
            </button>

            {currentQuestionIndex < activeQuestionsList.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-850 rounded-xl flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer"
              >
                Next Unit <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={() => {
                  const confirmSubmit = window.confirm("Ready to lock in responses and submit your evaluation sheet?");
                  if (confirmSubmit) finalizeQuizSubmission();
                }}
                className="px-5 py-2.5 bg-gradient-to-r from-brand-blue to-brand-purple text-white hover:opacity-95 rounded-xl flex items-center gap-2 text-xs font-extrabold transition-all cursor-pointer shadow-md shadow-blue-900/20"
              >
                <BookmarkCheck size={16} /> Submit Test
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Countdown and Question Navigation Grid */}
        <div className="bg-slate-900/50 border border-slate-850 p-6 rounded-3xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Timer visual block */}
            <div className="flex items-center justify-center gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-850">
              <Clock size={18} className="text-rose-400" />
              <div className="leading-none text-left">
                <span className="text-[9px] uppercase font-bold text-slate-500 block tracking-wider">Remaining Time</span>
                <span className={`text-xl font-mono font-extrabold block mt-1 ${timeLeft < 120 ? 'text-rose-400 animate-pulse' : 'text-slate-200'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>

            {/* Question Navigator Grid */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-wider text-left">Sheet Navigator</span>
              <div className="grid grid-cols-5 gap-2">
                {activeQuestionsList.map((q, idx) => {
                  const isAnswered = studentAnswers[q.id] !== undefined;
                  const isCurrent = idx === currentQuestionIndex;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      className={`h-11 rounded-xl text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                        isCurrent 
                          ? 'bg-brand-blue text-white ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-950' 
                          : isAnswered 
                            ? 'bg-slate-800 text-brand-green border border-emerald-500/20' 
                            : 'bg-slate-950 border border-slate-850 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="text-left space-y-3 p-4 bg-slate-950 rounded-2xl border border-slate-850">
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Warning Notes</h4>
            <p className="text-[10px] text-zinc-400 leading-normal">
              Auto-save state preserves inputs. Modifying tabs or frames is monitored by proctor logging. Auto-submits instantly when counter logs 00:00.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
