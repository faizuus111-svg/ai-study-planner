import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TimerState {
  isRunning: boolean;
  mode: 'focus' | 'break';
  timeLeft: number;
  focusDuration: number;
  breakDuration: number;
  sessionsCompleted: number;
  dailyGoal: number;
  totalFocusToday: number;
  setRunning: (running: boolean) => void;
  setMode: (mode: 'focus' | 'break') => void;
  setTimeLeft: (time: number) => void;
  tick: () => void;
  reset: () => void;
  completeSession: () => void;
}

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      isRunning: false,
      mode: 'focus',
      timeLeft: 25 * 60,
      focusDuration: 25,
      breakDuration: 5,
      sessionsCompleted: 0,
      dailyGoal: 8,
      totalFocusToday: 0,
      setRunning: (running) => set({ isRunning: running }),
      setMode: (mode) => set({ mode, timeLeft: mode === 'focus' ? get().focusDuration * 60 : get().breakDuration * 60 }),
      setTimeLeft: (time) => set({ timeLeft: time }),
      tick: () => {
        const { timeLeft } = get();
        if (timeLeft > 0) set({ timeLeft: timeLeft - 1 });
      },
      reset: () => set((s) => ({ isRunning: false, timeLeft: s.mode === 'focus' ? s.focusDuration * 60 : s.breakDuration * 60 })),
      completeSession: () => set((s) => ({
        sessionsCompleted: s.sessionsCompleted + 1,
        totalFocusToday: s.totalFocusToday + s.focusDuration,
        mode: 'break',
        timeLeft: s.breakDuration * 60,
        isRunning: false,
      })),
    }),
    { name: 'timer-store' }
  )
);
