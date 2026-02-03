
import { Subject } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'math', name: 'Mathematics', icon: '📐', color: 'bg-blue-500' },
  { id: 'physics', name: 'Physics', icon: '⚛️', color: 'bg-purple-500' },
  { id: 'prog', name: 'Programming', icon: '💻', color: 'bg-emerald-500' },
  { id: 'writing', name: 'Writing', icon: '🖋️', color: 'bg-orange-500' },
  { id: 'history', name: 'History', icon: '📜', color: 'bg-amber-600' },
  { id: 'bio', name: 'Biology', icon: '🌿', color: 'bg-green-500' },
  { id: 'chem', name: 'Chemistry', icon: '🧪', color: 'bg-red-400' },
  { id: 'other', name: 'Other', icon: '🎯', color: 'bg-slate-500' },
];

export const DEFAULT_SESSION_TIME = 25 * 60; // 25 minutes in seconds
