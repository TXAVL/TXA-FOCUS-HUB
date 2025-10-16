export type Mode = 'focus' | 'shortBreak' | 'longBreak';

export type Theme = 'Deep Focus' | 'Cozy Cafe' | 'Ocean Calm';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface Settings {
  focusTime: number;
  shortBreak: number;
  longBreak: number;
  theme: Theme;
  soundEffectsEnabled: boolean;
  soundEffectsVolume: number;
}

export interface AnalyticsData {
  [date: string]: number; // date in 'YYYY-MM-DD' format, value is number of completed sessions
}

export interface AppState {
  mode: Mode;
  timerRunning: boolean;
  timeLeft: number;
  focusSessionsInCycle: number;
  settings: Settings;
  tasks: Task[];
  analytics: AnalyticsData;
  isSettingsModalOpen: boolean;
  isDashboardModalOpen: boolean;

  // Actions
  toggleTimer: () => void;
  resetTimer: (resetTasks?: boolean) => void;
  switchMode: (newMode: Mode) => void;
  tick: () => void;
  
  addTask: (text: string) => void;
  toggleTask: (id: number) => void;
  clearTasks: () => void;

  updateSettings: (newSettings: Partial<Settings>) => void;
  
  toggleSettingsModal: () => void;
  toggleDashboardModal: () => void;
}