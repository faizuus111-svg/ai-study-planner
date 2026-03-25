import { MotionCard } from "@/components/MotionCard";
import { useAppStore } from "@/stores/useAppStore";
import { useTimerStore } from "@/stores/useTimerStore";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(161, 94%, 30%)', 'hsl(38, 92%, 50%)', 'hsl(346, 77%, 50%)'];

export default function Analytics() {
  const { tasks, subjects, exams } = useAppStore();
  const { sessionsCompleted, totalFocusToday } = useTimerStore();

  const weeklyData = [
    { day: 'Mon', hours: 3.5 }, { day: 'Tue', hours: 4.2 }, { day: 'Wed', hours: 2.8 },
    { day: 'Thu', hours: 5.1 }, { day: 'Fri', hours: 3.9 }, { day: 'Sat', hours: 6.0 },
    { day: 'Sun', hours: 2.0 },
  ];

  const subjectData = subjects.map((s, i) => ({
    name: s.name,
    tasks: tasks.filter(t => t.subject === s.name).length,
    completed: tasks.filter(t => t.subject === s.name && t.completed).length,
    fill: COLORS[i % COLORS.length],
  }));

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const examsPrepared = exams.filter(e => e.status === 'ready').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Progress Analytics</h1>
        <p className="text-sm text-muted-foreground">Insights into your study habits</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Sessions', value: sessionsCompleted },
          { label: 'Tasks Completed', value: `${completedTasks}/${totalTasks}` },
          { label: 'Exams Ready', value: `${examsPrepared}/${exams.length}` },
          { label: 'Focus Today', value: `${totalFocusToday}m` },
        ].map((stat, i) => (
          <MotionCard key={stat.label} index={i}>
            <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-2xl font-bold font-mono-tabular text-foreground">{stat.value}</p>
          </MotionCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <MotionCard index={4}>
          <h2 className="text-sm font-semibold text-foreground mb-4">Study Hours This Week</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 19%, 14%)" />
                <XAxis dataKey="day" tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: 'hsl(222, 47%, 7%)', border: '1px solid hsl(217, 19%, 14%)', borderRadius: '8px', color: 'hsl(210, 40%, 96%)' }}
                  cursor={{ fill: 'hsl(217, 19%, 14%, 0.3)' }}
                />
                <Bar dataKey="hours" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </MotionCard>

        <MotionCard index={5}>
          <h2 className="text-sm font-semibold text-foreground mb-4">Subject Distribution</h2>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={subjectData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="tasks" label={({ name }) => name}>
                  {subjectData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'hsl(222, 47%, 7%)', border: '1px solid hsl(217, 19%, 14%)', borderRadius: '8px', color: 'hsl(210, 40%, 96%)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </MotionCard>
      </div>
    </div>
  );
}
