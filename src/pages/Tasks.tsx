import { useState } from "react";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";
import { Plus, Trash2, Check } from "lucide-react";

export default function Tasks() {
  const { tasks, addTask, toggleTask, removeTask, subjects } = useAppStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium' as const, subject: '' });
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');

  const handleAdd = () => {
    if (!newTask.title) return;
    addTask({ ...newTask, id: Date.now().toString(), completed: false });
    setNewTask({ title: '', priority: 'medium', subject: '' });
    setShowAdd(false);
  };

  const filtered = tasks.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const completed = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Tasks</h1>
          <p className="text-sm text-muted-foreground">{completed}/{tasks.length} completed</p>
        </div>
        <Button variant="hero" size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4" /> Add Task
        </Button>
      </div>

      {/* Progress */}
      <MotionCard>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${tasks.length ? (completed / tasks.length) * 100 : 0}%` }} />
            </div>
          </div>
          <span className="text-sm font-mono-tabular text-muted-foreground">{tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%</span>
        </div>
      </MotionCard>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'pending', 'done'] as const).map(f => (
          <Button key={f} variant={filter === f ? 'hero' : 'secondary'} size="sm" onClick={() => setFilter(f)} className="capitalize">
            {f}
          </Button>
        ))}
      </div>

      {showAdd && (
        <MotionCard>
          <div className="grid gap-3 sm:grid-cols-3">
            <input className="obsidian-glow-input sm:col-span-3" placeholder="Task title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
            <select className="obsidian-glow-input" value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select className="obsidian-glow-input" value={newTask.subject} onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}>
              <option value="">No subject</option>
              {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <div className="flex gap-2">
              <Button variant="hero" size="sm" onClick={handleAdd}>Add</Button>
              <Button variant="secondary" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </div>
        </MotionCard>
      )}

      <div className="space-y-2">
        {filtered.map((task, i) => (
          <MotionCard key={task.id} index={i} className="!p-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleTask(task.id)}
                className={`h-5 w-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                  task.completed ? 'bg-primary border-primary' : 'border-border hover:border-primary/50'
                }`}
              >
                {task.completed && <Check className="h-3 w-3 text-primary-foreground" />}
              </button>
              <span className={`text-sm flex-1 ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{task.title}</span>
              <div className={`h-2 w-2 rounded-full shrink-0 ${
                task.priority === 'high' ? 'bg-obsidian-rose' : task.priority === 'medium' ? 'bg-obsidian-amber' : 'bg-obsidian-emerald'
              }`} />
              {task.subject && <span className="text-xs text-muted-foreground hidden sm:block">{task.subject}</span>}
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0" onClick={() => removeTask(task.id)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
