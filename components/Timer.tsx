
import React, { useState, useEffect, useRef } from 'react';
import { Subject } from '../types';
import { DEFAULT_SESSION_TIME } from '../constants';
import { fetchStudyTip } from '../services/geminiService';

interface TimerProps {
  subject: Subject;
  onComplete: (durationMinutes: number) => void;
  onEnd: () => void;
}

const Timer: React.FC<TimerProps> = ({ subject, onComplete, onEnd }) => {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_SESSION_TIME);
  const [isActive, setIsActive] = useState(true);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  // Fix: Use ReturnType<typeof setInterval> instead of NodeJS.Timeout to avoid namespace errors in browser
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Fetch AI Tip once per session
    const loadTip = async () => {
      const tip = await fetchStudyTip(subject.name);
      setAiTip(tip);
    };
    loadTip();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [subject.name]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setIsCompleted(true);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = ((DEFAULT_SESSION_TIME - timeLeft) / DEFAULT_SESSION_TIME) * 100;

  return (
    <div className="p-8 h-full flex flex-col items-center animate-in zoom-in-95 duration-500">
      <div className="flex items-center gap-3 self-start mb-8 px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 font-semibold">
        <span>{subject.icon}</span>
        <span>Currently Studying: {subject.name}</span>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        {/* Progress Ring */}
        <svg className="absolute w-full h-full -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={754}
            strokeDashoffset={754 - (754 * progress) / 100}
            strokeLinecap="round"
            className="text-indigo-600 transition-all duration-1000 ease-linear"
          />
        </svg>
        
        <div className="flex flex-col items-center">
          <span className="text-6xl font-outfit font-black tracking-tighter text-slate-800">
            {formatTime(timeLeft)}
          </span>
          <span className="text-slate-400 font-medium uppercase tracking-widest text-xs mt-2">
            Remaining
          </span>
        </div>
      </div>

      {isCompleted && (
        <div className="text-center mb-8 animate-bounce">
          <h3 className="text-2xl font-bold text-emerald-600">Session Completed! 🎉</h3>
          <p className="text-slate-500">You did great. Time for a short break?</p>
        </div>
      )}

      <div className="flex gap-4 w-full max-w-sm mb-12">
        {!isCompleted ? (
          <>
            <button
              onClick={() => setIsActive(!isActive)}
              className={`flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                isActive ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isActive ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Pause
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Resume
                </>
              )}
            </button>
            <button
              onClick={onEnd}
              className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
            >
              End Session
            </button>
          </>
        ) : (
          <button
            onClick={() => onComplete(25)}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-shadow shadow-lg shadow-indigo-100"
          >
            Finish & Record
          </button>
        )}
      </div>

      {aiTip && !isCompleted && (
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center max-w-sm">
          <div className="flex items-center justify-center gap-2 text-indigo-600 mb-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            <span className="text-xs uppercase tracking-widest font-bold">Smart Tip</span>
          </div>
          <p className="text-slate-600 italic leading-relaxed">"{aiTip}"</p>
        </div>
      )}
    </div>
  );
};

export default Timer;
