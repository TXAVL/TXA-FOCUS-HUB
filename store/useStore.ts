import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppState, Settings, Mode, Task, AnalyticsData, Theme } from '../types';

const getTodayDateString = () => new Date().toISOString().split('T')[0];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      mode: 'focus',
      timerRunning: false,
      timeLeft: 25 * 60,
      focusSessionsInCycle: 0,
      settings: {
        focusTime: 25,
        shortBreak: 5,
        longBreak: 15,
        theme: 'Deep Focus',
        soundEffectsEnabled: true,
        soundEffectsVolume: 0.5,
      },
      tasks: [],
      analytics: {},
      isSettingsModalOpen: false,
      isDashboardModalOpen: false,

      toggleTimer: () => {
        set((state) => ({ timerRunning: !state.timerRunning }));
      },

      resetTimer: (resetTasks = true) => {
        const { settings, mode } = get();
        let newTimeLeft: number;
        switch (mode) {
            case 'shortBreak':
                newTimeLeft = settings.shortBreak * 60;
                break;
            case 'longBreak':
                newTimeLeft = settings.longBreak * 60;
                break;
            default: // 'focus'
                newTimeLeft = settings.focusTime * 60;
        }

        const newState: Partial<AppState> = {
            timerRunning: false,
            timeLeft: newTimeLeft,
        };
        if (resetTasks) {
            newState.tasks = [];
        }
        set(newState);
      },

      switchMode: (newMode: Mode) => {
        const { settings } = get();
        let newTimeLeft: number;
        if (newMode === 'focus') {
          newTimeLeft = settings.focusTime * 60;
        } else if (newMode === 'shortBreak') {
          newTimeLeft = settings.shortBreak * 60;
        } else { // longBreak
          newTimeLeft = settings.longBreak * 60;
        }
        set({ mode: newMode, timeLeft: newTimeLeft, timerRunning: false });
      },

      tick: () => {
        if (!get().timerRunning) return;

        if (get().timeLeft > 0) {
          set((state) => ({ timeLeft: state.timeLeft - 1 }));
        } else {
          const { mode, focusSessionsInCycle, analytics } = get();
          
          if (Notification.permission === 'granted') {
             new Notification('TXA Focus Hub', { body: `${mode} session complete!` });
          }

          if (mode === 'focus') {
            const today = getTodayDateString();
            const newAnalytics = { ...analytics, [today]: (analytics[today] || 0) + 1 };
            const newFocusSessionsInCycle = focusSessionsInCycle + 1;

            set({
                analytics: newAnalytics,
                focusSessionsInCycle: newFocusSessionsInCycle
            });

            const nextMode = newFocusSessionsInCycle % 4 === 0 ? 'longBreak' : 'shortBreak';
            get().switchMode(nextMode);
          } else { // break ended
            get().switchMode('focus');
          }
        }
      },

      addTask: (text: string) => {
        set((state) => ({
          tasks: [...state.tasks, { id: Date.now(), text, completed: false }],
        }));
      },

      toggleTask: (id: number) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        }));
      },
      
      clearTasks: () => {
        set({ tasks: [] });
      },

      updateSettings: (newSettings: Partial<Settings>) => {
        set((state) => {
            const updatedSettings = { ...state.settings, ...newSettings };
            // If the timer is not running, update timeLeft for the current mode
            if (!state.timerRunning) {
                let newTimeLeft: number;
                 switch (state.mode) {
                    case 'focus':
                        newTimeLeft = updatedSettings.focusTime * 60;
                        break;
                    case 'shortBreak':
                        newTimeLeft = updatedSettings.shortBreak * 60;
                        break;
                    case 'longBreak':
                        newTimeLeft = updatedSettings.longBreak * 60;
                        break;
                }
                return { settings: updatedSettings, timeLeft: newTimeLeft };
            }
            return { settings: updatedSettings };
        });
      },

      toggleSettingsModal: () => {
        set((state) => ({ isSettingsModalOpen: !state.isSettingsModalOpen }));
      },

      toggleDashboardModal: () => {
        set((state) => ({ isDashboardModalOpen: !state.isDashboardModalOpen }));
      },
    }),
    {
      name: 'txa-focus-hub-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);