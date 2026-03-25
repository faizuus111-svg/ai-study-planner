import { MotionCard } from "@/components/MotionCard";
import { useAppStore } from "@/stores/useAppStore";
import { useTimerStore } from "@/stores/useTimerStore";
import { Brain, Clock, CheckSquare, Timer, Target, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const quotes = [
  "The secret of getting ahead is getting started. — Mark Twain",
  "It does not matter how slowly you go as long as you do not stop. — Confucius",
  "Success is the sum of small efforts repeated day in and day out. — Robert Collier",
];

export default function Dashboard() {
  const { exams, tasks } = useAppStore();
  const { sessionsCompleted, dailyGoal, totalFocusToday } = useTimerStore();
  const completedTasks = tasks.filter((t) => t.completed).length;
  const todayQuote = quotes[new Date().getDate() % quotes.length];

  const upcomingExams = [...exams]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Your study command center</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Focus Sessions", value: sessionsCompleted, icon: Timer, color: "text-primary" },
          { label: "Focus Today", value: `${totalFocusToday}m`, icon: Target, color: "text-obsidian-emerald" },
          { label: "Tasks Done", value: `${completedTasks}/${tasks.length}`, icon: CheckSquare, color: "text-obsidian-amber" },
          { label: "Upcoming Exams", value: exams.length, icon: Clock, color: "text-obsidian-rose" },
        ].map((stat, i) => (
          <MotionCard key={stat.label} index={i}>
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <span className="text-2xl font-bold font-mono-tabular text-foreground">{stat.value}</span>
            </div>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </MotionCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <MotionCard index={4}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Today's Tasks</h2>
            <Link to="/tasks">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View all</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {pendingTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                <div className={`h-2 w-2 rounded-full ${
                  task.priority === 'high' ? 'bg-obsidian-rose' : task.priority === 'medium' ? 'bg-obsidian-amber' : 'bg-obsidian-emerald'
                }`} />
                <span className="text-sm text-foreground flex-1">{task.title}</span>
                {task.subject && <span className="text-xs text-muted-foreground">{task.subject}</span>}
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">All tasks completed! 🎉</p>
            )}
          </div>
        </MotionCard>

        {/* Upcoming Exams */}
        <MotionCard index={5}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Upcoming Exams</h2>
            <Link to="/exams">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View all</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingExams.map((exam) => {
              const daysLeft = Math.ceil((new Date(exam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
              return (
                <div key={exam.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                  <div className={`h-2 w-2 rounded-full ${
                    exam.priority === 'high' ? 'bg-obsidian-rose' : exam.priority === 'medium' ? 'bg-obsidian-amber' : 'bg-obsidian-emerald'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">{exam.title}</p>
                    <p className="text-xs text-muted-foreground">{exam.subject}</p>
                  </div>
                  <span className={`text-xs font-mono-tabular font-medium ${daysLeft <= 7 ? 'text-obsidian-rose' : 'text-muted-foreground'}`}>
                    {daysLeft}d
                  </span>
                </div>
              );
            })}
          </div>
        </MotionCard>

        {/* Focus Progress */}
        <MotionCard index={6}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Daily Focus Goal</h2>
            <Link to="/focus">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">Open Timer</Button>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="35" fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
                <circle
                  cx="40" cy="40" r="35" fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${(sessionsCompleted / dailyGoal) * 220} 220`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold font-mono-tabular text-foreground">{sessionsCompleted}/{dailyGoal}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-foreground font-medium">{totalFocusToday} minutes focused</p>
              <p className="text-xs text-muted-foreground">{Math.max(0, dailyGoal - sessionsCompleted)} sessions remaining</p>
            </div>
          </div>
        </MotionCard>

        {/* Quote */}
        <MotionCard index={7}>
          <div className="flex items-start gap-3">
            <Quote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-foreground mb-3">Daily Motivation</h2>
              <p className="text-sm text-muted-foreground italic leading-relaxed">{todayQuote}</p>
            </div>
          </div>
        </MotionCard>
      </div>
    </div>
  );
}
