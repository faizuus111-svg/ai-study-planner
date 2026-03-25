import { useEffect, useRef } from "react";
import { useTimerStore } from "@/stores/useTimerStore";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function FocusTimer() {
  const {
    isRunning, mode, timeLeft, sessionsCompleted, dailyGoal,
    totalFocusToday, setRunning, setMode, tick, reset, completeSession,
  } = useTimerStore();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => tick(), 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, tick]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setRunning(false);
      if (mode === 'focus') {
        completeSession();
      } else {
        setMode('focus');
      }
    }
  }, [timeLeft, isRunning, mode, setRunning, completeSession, setMode]);

  useEffect(() => {
    if (isRunning && mode === 'focus') {
      const m = Math.floor(timeLeft / 60);
      const s = timeLeft % 60;
      document.title = `(${m}:${s.toString().padStart(2, '0')}) Focus`;
    } else {
      document.title = 'AI Study Planner';
    }
  }, [timeLeft, isRunning, mode]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalTime = mode === 'focus' ? 25 * 60 : 5 * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Focus Timer</h1>
        <p className="text-sm text-muted-foreground">Deep work, one session at a time</p>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2">
        <Button
          variant={mode === 'focus' ? 'hero' : 'secondary'}
          size="sm"
          onClick={() => { setMode('focus'); setRunning(false); }}
        >
          <Brain className="h-4 w-4" /> Focus
        </Button>
        <Button
          variant={mode === 'break' ? 'hero' : 'secondary'}
          size="sm"
          onClick={() => { setMode('break'); setRunning(false); }}
        >
          <Coffee className="h-4 w-4" /> Break
        </Button>
      </div>

      {/* Timer */}
      <MotionCard className="flex flex-col items-center py-12">
        <div className="relative mb-8">
          <svg className="h-48 w-48 -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
            <motion.circle
              cx="100" cy="100" r="90" fill="none"
              stroke={mode === 'focus' ? 'hsl(var(--primary))' : 'hsl(var(--obsidian-emerald))'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${(progress / 100) * 565} 565`}
              initial={false}
              animate={{ strokeDasharray: `${(progress / 100) * 565} 565` }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold font-mono-tabular text-foreground">
              {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </span>
            <span className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">
              {mode === 'focus' ? 'Focus Mode' : 'Break Time'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="hero" size="lg" onClick={() => setRunning(!isRunning)}>
            {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            {isRunning ? 'Pause' : 'Start'}
          </Button>
          <Button variant="secondary" size="lg" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </MotionCard>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <MotionCard index={1}>
          <p className="text-xs text-muted-foreground mb-1">Sessions</p>
          <p className="text-2xl font-bold font-mono-tabular text-foreground">{sessionsCompleted}</p>
        </MotionCard>
        <MotionCard index={2}>
          <p className="text-xs text-muted-foreground mb-1">Focus Today</p>
          <p className="text-2xl font-bold font-mono-tabular text-foreground">{totalFocusToday}m</p>
        </MotionCard>
        <MotionCard index={3}>
          <p className="text-xs text-muted-foreground mb-1">Daily Goal</p>
          <p className="text-2xl font-bold font-mono-tabular text-foreground">{sessionsCompleted}/{dailyGoal}</p>
        </MotionCard>
      </div>
    </div>
  );
}
