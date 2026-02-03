
import React from 'react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-in fade-in duration-500">
      <div className="mb-8 relative">
        <div className="absolute -inset-4 bg-indigo-50 rounded-full blur-2xl opacity-70 animate-pulse"></div>
        <div className="relative text-7xl mb-4">⏳</div>
      </div>
      
      <h1 className="text-4xl font-outfit font-extrabold text-slate-800 mb-4 tracking-tight">
        Welcome to <span className="text-indigo-600">SmartStudy</span>
      </h1>
      
      <p className="text-slate-500 max-w-sm mb-12 text-lg leading-relaxed">
        The intelligent way to manage your focus. Use the Pomodoro technique enhanced with AI-powered motivation.
      </p>
      
      <button 
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
      >
        Start Study Session
        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>

      <div className="mt-16 grid grid-cols-3 gap-8 w-full">
        <div className="text-center">
          <div className="text-slate-800 font-bold text-xl font-outfit">25m</div>
          <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mt-1">Focus</div>
        </div>
        <div className="text-center">
          <div className="text-slate-800 font-bold text-xl font-outfit">5m</div>
          <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mt-1">Break</div>
        </div>
        <div className="text-center">
          <div className="text-slate-800 font-bold text-xl font-outfit">AI</div>
          <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold mt-1">Tips</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
