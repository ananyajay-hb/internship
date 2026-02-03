
import React, { useState } from 'react';
import { Subject } from '../types';

interface TaskSelectionProps {
  subjects: Subject[];
  onSelect: (subject: Subject) => void;
  onBack: () => void;
}

const TaskSelection: React.FC<TaskSelectionProps> = ({ subjects, onSelect, onBack }) => {
  const [selected, setSelected] = useState<Subject | null>(null);

  return (
    <div className="p-8 h-full flex flex-col animate-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-2xl font-outfit font-bold text-slate-800">Choose your focus</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-auto">
        {subjects.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setSelected(sub)}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl transition-all border-2 ${
              selected?.id === sub.id 
                ? 'border-indigo-600 bg-indigo-50 scale-105' 
                : 'border-slate-100 bg-white hover:border-slate-200'
            }`}
          >
            <span className="text-4xl mb-3">{sub.icon}</span>
            <span className={`font-semibold text-sm ${selected?.id === sub.id ? 'text-indigo-700' : 'text-slate-600'}`}>
              {sub.name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <button
          disabled={!selected}
          onClick={() => selected && onSelect(selected)}
          className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all ${
            selected 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 translate-y-0' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed translate-y-2'
          }`}
        >
          Confirm {selected ? selected.name : 'Task'}
        </button>
      </div>
    </div>
  );
};

export default TaskSelection;
