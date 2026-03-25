import { useState } from "react";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";
import { Brain, Sparkles, Calendar } from "lucide-react";

interface TimeBlock {
  time: string;
  subject: string;
  topic: string;
  duration: string;
}

export default function AIPlanner() {
  const { subjects, exams } = useAppStore();
  const [hours, setHours] = useState('6');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(subjects.map(s => s.name));
  const [plan, setPlan] = useState<TimeBlock[] | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = () => {
    setLoading(true);
    // Simulated AI plan generation
    setTimeout(() => {
      const blocks: TimeBlock[] = [];
      const availableHours = parseInt(hours) || 6;
      const subjectsToStudy = selectedSubjects.length ? selectedSubjects : subjects.map(s => s.name);
      let hour = 9;

      for (let i = 0; i < availableHours; i++) {
        const subj = subjectsToStudy[i % subjectsToStudy.length];
        const exam = exams.find(e => e.subject === subj);
        blocks.push({
          time: `${hour.toString().padStart(2, '0')}:00`,
          subject: subj,
          topic: exam ? `Review for ${exam.title}` : `Study ${subj} concepts`,
          duration: '50 min + 10 min break',
        });
        hour++;
      }
      setPlan(blocks);
      setLoading(false);
    }, 1200);
  };

  const toggleSubject = (name: string) => {
    setSelectedSubjects(prev =>
      prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">AI Study Planner</h1>
        <p className="text-sm text-muted-foreground">Generate a smart study timetable based on your exams and availability</p>
      </div>

      <MotionCard>
        <div className="space-y-5">
          <div>
            <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Subjects</label>
            <div className="flex flex-wrap gap-2">
              {subjects.map(s => (
                <button
                  key={s.id}
                  onClick={() => toggleSubject(s.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedSubjects.includes(s.name)
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-secondary text-muted-foreground border border-transparent hover:border-border'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Available Hours</label>
            <input
              type="number"
              className="obsidian-glow-input w-32"
              value={hours}
              min={1}
              max={16}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-muted-foreground mb-2 block uppercase tracking-wider">Upcoming Exams</label>
            <div className="space-y-2">
              {exams.slice(0, 3).map(exam => {
                const daysLeft = Math.ceil((new Date(exam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                return (
                  <div key={exam.id} className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground flex-1">{exam.title}</span>
                    <span className={`text-xs font-mono-tabular ${daysLeft <= 7 ? 'text-obsidian-rose' : 'text-muted-foreground'}`}>{daysLeft}d left</span>
                  </div>
                );
              })}
            </div>
          </div>

          <Button variant="hero" size="lg" className="w-full" onClick={generatePlan} disabled={loading}>
            {loading ? (
              <><Sparkles className="h-4 w-4 animate-pulse-glow" /> Generating...</>
            ) : (
              <><Brain className="h-4 w-4" /> Generate Study Plan</>
            )}
          </Button>
        </div>
      </MotionCard>

      {plan && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Your AI-Generated Plan</h2>
          {plan.map((block, i) => (
            <MotionCard key={i} index={i} className="!p-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-mono-tabular text-primary font-medium w-14">{block.time}</span>
                <div className="h-8 w-0.5 bg-border rounded-full" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{block.topic}</p>
                  <p className="text-xs text-muted-foreground">{block.subject} · {block.duration}</p>
                </div>
              </div>
            </MotionCard>
          ))}
        </div>
      )}
    </div>
  );
}
