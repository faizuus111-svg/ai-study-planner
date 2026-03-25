import { useState } from "react";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";
import { Plus, Trash2, Clock } from "lucide-react";

export default function Exams() {
  const { exams, addExam, removeExam, updateExam } = useAppStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newExam, setNewExam] = useState({ subject: '', title: '', date: '', priority: 'medium' as const });

  const sorted = [...exams].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handleAdd = () => {
    if (!newExam.title || !newExam.date) return;
    addExam({ ...newExam, id: Date.now().toString(), status: 'not-started' });
    setNewExam({ subject: '', title: '', date: '', priority: 'medium' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Exam Countdown</h1>
          <p className="text-sm text-muted-foreground">Track your upcoming exams</p>
        </div>
        <Button variant="hero" size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4" /> Add Exam
        </Button>
      </div>

      {showAdd && (
        <MotionCard>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="obsidian-glow-input" placeholder="Exam title" value={newExam.title} onChange={(e) => setNewExam({ ...newExam, title: e.target.value })} />
            <input className="obsidian-glow-input" placeholder="Subject" value={newExam.subject} onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })} />
            <input className="obsidian-glow-input" type="date" value={newExam.date} onChange={(e) => setNewExam({ ...newExam, date: e.target.value })} />
            <select className="obsidian-glow-input" value={newExam.priority} onChange={(e) => setNewExam({ ...newExam, priority: e.target.value as any })}>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="hero" size="sm" onClick={handleAdd}>Add</Button>
            <Button variant="secondary" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
          </div>
        </MotionCard>
      )}

      <div className="space-y-4">
        {sorted.map((exam, i) => {
          const daysLeft = Math.ceil((new Date(exam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
          const isPast = daysLeft < 0;
          return (
            <MotionCard key={exam.id} index={i}>
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${
                  exam.priority === 'high' ? 'bg-obsidian-rose/10' : exam.priority === 'medium' ? 'bg-obsidian-amber/10' : 'bg-obsidian-emerald/10'
                }`}>
                  <Clock className={`h-5 w-5 ${
                    exam.priority === 'high' ? 'text-obsidian-rose' : exam.priority === 'medium' ? 'text-obsidian-amber' : 'text-obsidian-emerald'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground">{exam.title}</h3>
                  <p className="text-xs text-muted-foreground">{exam.subject} · {new Date(exam.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-lg font-bold font-mono-tabular ${isPast ? 'text-muted-foreground' : daysLeft <= 7 ? 'text-obsidian-rose' : 'text-foreground'}`}>
                    {isPast ? 'Past' : `${daysLeft}d`}
                  </p>
                  <select
                    className="text-xs bg-transparent text-muted-foreground border-none outline-none cursor-pointer"
                    value={exam.status}
                    onChange={(e) => updateExam(exam.id, { status: e.target.value as any })}
                  >
                    <option value="not-started">Not Started</option>
                    <option value="in-progress">In Progress</option>
                    <option value="ready">Ready</option>
                  </select>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeExam(exam.id)} className="text-muted-foreground hover:text-destructive shrink-0">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </MotionCard>
          );
        })}
      </div>
    </div>
  );
}
