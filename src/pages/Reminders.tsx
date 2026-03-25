import { useState } from "react";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { Bell, Plus, Trash2, Clock } from "lucide-react";

interface Reminder {
  id: string;
  title: string;
  time: string;
  type: 'study' | 'exam' | 'break';
  active: boolean;
}

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', title: 'Morning Study Session', time: '08:00', type: 'study', active: true },
    { id: '2', title: 'Calculus Exam Prep', time: '14:00', type: 'exam', active: true },
    { id: '3', title: 'Evening Review', time: '19:00', type: 'study', active: false },
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const [newReminder, setNewReminder] = useState({ title: '', time: '', type: 'study' as const });

  const handleAdd = () => {
    if (!newReminder.title || !newReminder.time) return;
    setReminders(prev => [...prev, { ...newReminder, id: Date.now().toString(), active: true }]);
    setNewReminder({ title: '', time: '', type: 'study' });
    setShowAdd(false);
  };

  const toggle = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Reminders</h1>
          <p className="text-sm text-muted-foreground">Stay on track with study alerts</p>
        </div>
        <Button variant="hero" size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4" /> Add Reminder
        </Button>
      </div>

      {showAdd && (
        <MotionCard>
          <div className="grid gap-3 sm:grid-cols-3">
            <input className="obsidian-glow-input sm:col-span-2" placeholder="Reminder title" value={newReminder.title} onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })} />
            <input className="obsidian-glow-input" type="time" value={newReminder.time} onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })} />
            <select className="obsidian-glow-input" value={newReminder.type} onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as any })}>
              <option value="study">Study</option>
              <option value="exam">Exam</option>
              <option value="break">Break</option>
            </select>
            <div className="flex gap-2">
              <Button variant="hero" size="sm" onClick={handleAdd}>Add</Button>
              <Button variant="secondary" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </div>
        </MotionCard>
      )}

      <div className="space-y-3">
        {reminders.map((r, i) => (
          <MotionCard key={r.id} index={i} className="!p-4">
            <div className="flex items-center gap-4">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                r.type === 'exam' ? 'bg-obsidian-rose/10' : r.type === 'study' ? 'bg-primary/10' : 'bg-obsidian-emerald/10'
              }`}>
                {r.type === 'exam' ? <Bell className="h-4 w-4 text-obsidian-rose" /> : <Clock className="h-4 w-4 text-primary" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${r.active ? 'text-foreground' : 'text-muted-foreground line-through'}`}>{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.time} · {r.type}</p>
              </div>
              <button
                onClick={() => toggle(r.id)}
                className={`h-5 w-10 rounded-full transition-all relative ${r.active ? 'bg-primary' : 'bg-secondary'}`}
              >
                <div className={`h-4 w-4 rounded-full bg-foreground absolute top-0.5 transition-all ${r.active ? 'left-5' : 'left-0.5'}`} />
              </button>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => setReminders(prev => prev.filter(x => x.id !== r.id))}>
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
