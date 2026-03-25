import { useState } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { HelpCircle, Loader2, CheckCircle2, XCircle, ArrowRight, RotateCcw, StickyNote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

type Step = "select" | "loading" | "quiz" | "results";

export default function Quiz() {
  const { notes } = useAppStore();
  const [step, setStep] = useState<Step>("select");
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const generateQuiz = async () => {
    const note = notes.find((n) => n.id === selectedNote);
    if (!note) return;
    setStep("loading");
    try {
      const { data, error } = await supabase.functions.invoke("generate-quiz", {
        body: { content: note.content, title: note.title },
      });
      if (error) throw error;
      if (data?.questions?.length) {
        setQuestions(data.questions);
        setAnswers(new Array(data.questions.length).fill(null));
        setCurrentQ(0);
        setShowExplanation(false);
        setStep("quiz");
      } else {
        throw new Error("No questions generated");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to generate quiz");
      setStep("select");
    }
  };

  const selectAnswer = (idx: number) => {
    if (answers[currentQ] !== null) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setStep("results");
    }
  };

  const restart = () => {
    setStep("select");
    setSelectedNote(null);
    setQuestions([]);
    setAnswers([]);
    setCurrentQ(0);
  };

  const score = answers.filter((a, i) => a === questions[i]?.correctIndex).length;

  // SELECT NOTE
  if (step === "select") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Quiz Generator</h1>
          <p className="text-muted-foreground text-sm">Select a note to generate a quiz from its content</p>
        </div>
        {notes.length === 0 ? (
          <Card className="obsidian-card p-12 text-center">
            <StickyNote className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No notes found. Create some notes first!</p>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {notes.map((note) => (
              <Card
                key={note.id}
                className={cn("obsidian-card cursor-pointer transition-all", selectedNote === note.id && "border-primary ring-1 ring-primary/30")}
                onClick={() => setSelectedNote(note.id)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">{note.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground line-clamp-2">{note.content.slice(0, 120)}...</p>
                  {note.subject && <Badge variant="outline" className="mt-2 text-xs">{note.subject}</Badge>}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        {selectedNote && (
          <Button onClick={generateQuiz} variant="hero" size="lg" className="w-full">
            <HelpCircle className="h-4 w-4 mr-2" />Generate Quiz
          </Button>
        )}
      </div>
    );
  }

  // LOADING
  if (step === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">AI is generating your quiz...</p>
      </div>
    );
  }

  // QUIZ
  if (step === "quiz") {
    const q = questions[currentQ];
    const answered = answers[currentQ] !== null;
    const isCorrect = answers[currentQ] === q.correctIndex;
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Question {currentQ + 1} of {questions.length}</span>
          <Badge variant="outline">{score} / {questions.length}</Badge>
        </div>
        <Progress value={((currentQ + (answered ? 1 : 0)) / questions.length) * 100} className="h-1.5" />
        <AnimatePresence mode="wait">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Card className="obsidian-card">
              <CardHeader>
                <CardTitle className="text-base leading-relaxed">{q.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {q.options.map((opt, i) => {
                  const selected = answers[currentQ] === i;
                  const correct = i === q.correctIndex;
                  return (
                    <button
                      key={i}
                      onClick={() => selectAnswer(i)}
                      disabled={answered}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-lg border transition-all text-sm",
                        !answered && "hover:bg-secondary/50 border-border/50 cursor-pointer",
                        answered && correct && "border-accent bg-accent/10 text-accent-foreground",
                        answered && selected && !correct && "border-destructive bg-destructive/10 text-destructive",
                        answered && !selected && !correct && "opacity-50 border-border/30"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="shrink-0 h-6 w-6 rounded-full border flex items-center justify-center text-xs font-medium">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span>{opt}</span>
                        {answered && correct && <CheckCircle2 className="ml-auto h-4 w-4 text-accent shrink-0" />}
                        {answered && selected && !correct && <XCircle className="ml-auto h-4 w-4 text-destructive shrink-0" />}
                      </div>
                    </button>
                  );
                })}
                {showExplanation && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/30">
                    <p className="text-xs font-medium text-muted-foreground mb-1">{isCorrect ? "✅ Correct!" : "❌ Wrong!"}</p>
                    <p className="text-sm text-foreground">{q.explanation}</p>
                  </motion.div>
                )}
                {answered && (
                  <Button onClick={nextQuestion} className="w-full mt-2" variant="glow">
                    {currentQ < questions.length - 1 ? <><ArrowRight className="h-4 w-4 mr-1" />Next</> : "View Results"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // RESULTS
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <Card className="obsidian-card text-center p-8">
          <div className="text-5xl font-bold obsidian-gradient-text mb-2">{score}/{questions.length}</div>
          <p className="text-muted-foreground mb-4">
            {score === questions.length ? "Perfect! 🎉" : score >= questions.length * 0.7 ? "Great job! 🌟" : "Keep studying! 📚"}
          </p>
          <Progress value={(score / questions.length) * 100} className="h-2 mb-6" />
          <div className="space-y-2">
            {questions.map((q, i) => (
              <div key={i} className={cn("flex items-center gap-2 text-sm px-3 py-2 rounded-lg", answers[i] === q.correctIndex ? "bg-accent/10" : "bg-destructive/10")}>
                {answers[i] === q.correctIndex ? <CheckCircle2 className="h-4 w-4 text-accent shrink-0" /> : <XCircle className="h-4 w-4 text-destructive shrink-0" />}
                <span className="text-left truncate">{q.question}</span>
              </div>
            ))}
          </div>
          <Button onClick={restart} variant="hero" className="mt-6">
            <RotateCcw className="h-4 w-4 mr-2" />Try Another Quiz
          </Button>
        </Card>
      </motion.div>
    </div>
  );
}
