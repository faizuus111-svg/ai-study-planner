import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface Exam {
  id: string;
  subject: string;
  title: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
  status: 'not-started' | 'in-progress' | 'ready';
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  subject?: string;
  dueDate?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  subject?: string;
  updatedAt: string;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: 'youtube' | 'pdf' | 'article' | 'other';
  subject?: string;
  createdAt: string;
}

interface AppState {
  subjects: Subject[];
  exams: Exam[];
  tasks: Task[];
  notes: Note[];
  resources: Resource[];
  addSubject: (s: Subject) => void;
  addExam: (e: Exam) => void;
  removeExam: (id: string) => void;
  updateExam: (id: string, e: Partial<Exam>) => void;
  addTask: (t: Task) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  addNote: (n: Note) => void;
  updateNote: (id: string, n: Partial<Note>) => void;
  removeNote: (id: string) => void;
  addResource: (r: Resource) => void;
  removeResource: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      subjects: [
        { id: '1', name: 'Mathematics', color: 'hsl(217, 91%, 60%)' },
        { id: '2', name: 'Physics', color: 'hsl(161, 94%, 30%)' },
        { id: '3', name: 'Computer Science', color: 'hsl(38, 92%, 50%)' },
      ],
      exams: [
        { id: '1', subject: 'Mathematics', title: 'Calculus III Final', date: '2026-04-15', priority: 'high', status: 'in-progress' },
        { id: '2', subject: 'Physics', title: 'Quantum Mechanics Midterm', date: '2026-04-02', priority: 'high', status: 'not-started' },
        { id: '3', subject: 'Computer Science', title: 'Algorithms Quiz', date: '2026-03-25', priority: 'medium', status: 'in-progress' },
      ],
      tasks: [
        { id: '1', title: 'Review Calculus Chapter 12', completed: false, priority: 'high', subject: 'Mathematics' },
        { id: '2', title: 'Complete Physics problem set', completed: false, priority: 'medium', subject: 'Physics' },
        { id: '3', title: 'Read sorting algorithms', completed: true, priority: 'low', subject: 'Computer Science' },
        { id: '4', title: 'Practice integration techniques', completed: false, priority: 'high', subject: 'Mathematics' },
      ],
      notes: [
        { id: '1', title: 'Calculus III - Integration by Parts', content: '# Integration by Parts\n\n$$\\int u\\,dv = uv - \\int v\\,du$$\n\nSteps:\n1. Choose u and dv\n2. Find du and v\n3. Apply formula', subject: 'Mathematics', updatedAt: '2026-03-15' },
        { id: '2', title: 'Quantum Mechanics Notes', content: '# Wave-Particle Duality\n\nKey concepts:\n- De Broglie wavelength\n- Heisenberg uncertainty principle\n- Schrödinger equation', subject: 'Physics', updatedAt: '2026-03-14' },
      ],
      resources: [],
      addSubject: (s) => set((st) => ({ subjects: [...st.subjects, s] })),
      addExam: (e) => set((st) => ({ exams: [...st.exams, e] })),
      removeExam: (id) => set((st) => ({ exams: st.exams.filter((e) => e.id !== id) })),
      updateExam: (id, e) => set((st) => ({ exams: st.exams.map((ex) => ex.id === id ? { ...ex, ...e } : ex) })),
      addTask: (t) => set((st) => ({ tasks: [...st.tasks, t] })),
      toggleTask: (id) => set((st) => ({ tasks: st.tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t) })),
      removeTask: (id) => set((st) => ({ tasks: st.tasks.filter((t) => t.id !== id) })),
      addNote: (n) => set((st) => ({ notes: [...st.notes, n] })),
      updateNote: (id, n) => set((st) => ({ notes: st.notes.map((note) => note.id === id ? { ...note, ...n } : note) })),
      removeNote: (id) => set((st) => ({ notes: st.notes.filter((n) => n.id !== id) })),
      addResource: (r) => set((st) => ({ resources: [...st.resources, r] })),
      removeResource: (id) => set((st) => ({ resources: st.resources.filter((r) => r.id !== id) })),
    }),
    { name: 'app-store' }
  )
);
