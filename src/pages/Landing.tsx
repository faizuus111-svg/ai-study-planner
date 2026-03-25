import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Brain, Timer, BarChart3, StickyNote, CheckSquare, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  { icon: Brain, title: "AI Study Plans", desc: "Smart timetables generated from your syllabus and exam dates" },
  { icon: Timer, title: "Focus Timer", desc: "Pomodoro timer with session tracking and daily goals" },
  { icon: BarChart3, title: "Analytics", desc: "Track study hours, subject progress, and productivity trends" },
  { icon: StickyNote, title: "Smart Notes", desc: "Markdown notes with subject tagging and instant search" },
  { icon: CheckSquare, title: "Task Manager", desc: "Priority-based task lists with completion tracking" },
  { icon: Zap, title: "Exam Countdown", desc: "Countdown timers with preparation status tracking" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Brain className="h-4 w-4 text-primary" />
            </div>
            <span className="font-semibold text-foreground tracking-tight">AI Study Planner</span>
          </div>
          <Link to="/login">
            <Button variant="hero" size="sm">Get Started <ArrowRight className="h-3 w-3" /></Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-6">
              <Zap className="h-3 w-3" /> AI-Powered Study Engine
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.05] mb-6">
              Master your curriculum.
              <br />
              <span className="obsidian-gradient-text">Not your calendar.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              The AI-powered engine that transforms syllabi into actionable daily sprints.
              Focus on learning, not planning.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/login">
                <Button variant="hero" size="lg" className="text-base px-8">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="glow" size="lg" className="text-base px-8">
                  View Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Everything you need to excel</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Built for students who treat their education like a craft.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="obsidian-card p-6 group"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="obsidian-card p-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to transform your study habits?</h2>
            <p className="text-muted-foreground mb-8">Join thousands of students achieving more with less stress.</p>
            <Link to="/login">
              <Button variant="hero" size="lg" className="text-base px-10">
                Start Planning <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">AI Study Planner</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 AI Study Planner. Built for students, by students.</p>
        </div>
      </footer>
    </div>
  );
}
