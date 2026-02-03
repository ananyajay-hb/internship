
import React, { useState, useEffect } from 'react';
import { Screen, Subject, Session } from './types';
import { SUBJECTS } from './constants';
import Home from './components/Home';
import TaskSelection from './components/TaskSelection';
import Timer from './components/Timer';
import Progress from './components/Progress';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [sessionHistory, setSessionHistory] = useState<Session[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('study_sessions');
    if (saved) {
      try {
        setSessionHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  const saveSession = (durationMinutes: number) => {
    if (!selectedSubject) return;
    
    const newSession: Session = {
      id: Date.now().toString(),
      subjectId: selectedSubject.id,
      subjectName: selectedSubject.name,
      durationMinutes,
      timestamp: Date.now(),
    };
    
    const updatedHistory = [...sessionHistory, newSession];
    setSessionHistory(updatedHistory);
    localStorage.setItem('study_sessions', JSON.stringify(updatedHistory));
  };

  const navigateTo = (screen: Screen) => setCurrentScreen(screen);

  const startSession = (subject: Subject) => {
    setSelectedSubject(subject);
    navigateTo(Screen.TIMER);
  };

  const endSession = (completed: boolean, actualMinutes: number) => {
    if (completed) {
      saveSession(actualMinutes);
    }
    navigateTo(Screen.PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 text-slate-900">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 min-h-[600px] flex flex-col">
        {/* Navigation / Header */}
        <header className="p-6 flex items-center justify-between border-b border-slate-50">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => navigateTo(Screen.HOME)}
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="font-outfit text-xl font-bold tracking-tight text-slate-800">
              SmartStudy
            </span>
          </div>
          {currentScreen !== Screen.HOME && (
            <button 
              onClick={() => navigateTo(Screen.PROGRESS)}
              className="text-slate-500 hover:text-indigo-600 font-medium transition-colors"
            >
              My Stats
            </button>
          )}
        </header>

        {/* Screen Router */}
        <main className="flex-1 relative overflow-y-auto">
          {currentScreen === Screen.HOME && (
            <Home onStart={() => navigateTo(Screen.TASK_SELECTION)} />
          )}
          
          {currentScreen === Screen.TASK_SELECTION && (
            <TaskSelection 
              subjects={SUBJECTS} 
              onSelect={startSession} 
              onBack={() => navigateTo(Screen.HOME)}
            />
          )}

          {currentScreen === Screen.TIMER && selectedSubject && (
            <Timer 
              subject={selectedSubject} 
              onComplete={(mins) => endSession(true, mins)} 
              onEnd={() => endSession(false, 0)}
            />
          )}

          {currentScreen === Screen.PROGRESS && (
            <Progress 
              history={sessionHistory} 
              onNewSession={() => navigateTo(Screen.TASK_SELECTION)} 
            />
          )}
        </main>
      </div>
      
      <footer className="mt-8 text-slate-400 text-sm">
        Enhancing focus with AI &bull; Smart Study Timer 2024
      </footer>
    </div>
  );
};

export default App;
