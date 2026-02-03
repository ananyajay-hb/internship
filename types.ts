
export enum Screen {
  HOME = 'HOME',
  TASK_SELECTION = 'TASK_SELECTION',
  TIMER = 'TIMER',
  PROGRESS = 'PROGRESS'
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Session {
  id: string;
  subjectId: string;
  subjectName: string;
  durationMinutes: number;
  timestamp: number;
}
