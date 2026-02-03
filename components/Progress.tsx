
import React, { useState, useEffect } from 'react';
import { Session } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { fetchProgressAnalysis } from '../services/geminiService';

interface ProgressProps {
  history: Session[];
  onNewSession: () => void;
}

const Progress: React.FC<ProgressProps> = ({ history, onNewSession }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Group by subject for the chart
  const data = history.reduce((acc: any[], session) => {
    const existing = acc.find(a => a.name === session.subjectName);
    if (existing) {
      existing.minutes += session.durationMinutes;
      existing.count += 1;
    } else {
      acc.push({ name: session.subjectName, minutes: session.durationMinutes, count: 1 });
    }
    return acc;
  }, []);

  const totalSessions = history.length;
  const totalMinutes = history.reduce((sum, s) => sum + s.durationMinutes, 0);

  useEffect(() => {
    if (history.length > 0) {
      const runAnalysis = async () => {
        setLoading(true);
        const analysis = await fetchProgressAnalysis(data.map(d => ({ subjectName: d.name, count: d.count })));
        setAiAnalysis(analysis);
        setLoading(false);
      };
      runAnalysis();
    }
  }, []);

  const COLORS = ['#4f46e5', '#8b5cf6', '#10b981', '#f59e0b', '#dc2626', '#0891b2'];

  return (
    <div className="p-8 h-full flex flex-col animate-in slide-in-from-bottom duration-500">
      <h2 className="text-3xl font-outfit font-black text-slate-800 mb-6">Daily Progress</h2>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
          <div className="text-4xl font-outfit font-bold text-indigo-700">{totalSessions}</div>
          <div className="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1">Sessions Today</div>
        </div>
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <div className="text-4xl font-outfit font-bold text-emerald-700">{totalMinutes}</div>
          <div className="text-emerald-400 text-xs font-bold uppercase tracking-widest mt-1">Focus Minutes</div>
        </div>
      </div>

      {history.length > 0 ? (
        <>
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm mb-8 h-64">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Focus by Subject</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-indigo-600 text-white p-6 rounded-3xl shadow-lg shadow-indigo-100 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">AI Session Analysis</h3>
            {loading ? (
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-2 bg-indigo-400 rounded w-3/4"></div>
                  <div className="h-2 bg-indigo-400 rounded"></div>
                </div>
              </div>
            ) : (
              <p className="text-sm font-medium leading-relaxed">
                {aiAnalysis || "Keep pushing forward! Every session brings you closer to your goals."}
              </p>
            )}
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl mb-8">
          <span className="text-6xl mb-4">📊</span>
          <p className="text-lg">No sessions completed yet.<br/>Your stats will appear here.</p>
        </div>
      )}

      <button
        onClick={onNewSession}
        className="mt-auto w-full py-5 bg-slate-900 text-white rounded-3xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-xl"
      >
        Start New Session
      </button>
    </div>
  );
};

export default Progress;
