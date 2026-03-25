import { useState } from "react";
import { MotionCard } from "@/components/MotionCard";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";
import { Plus, Trash2, Edit2, Save, X } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function Notes() {
  const { notes, addNote, updateNote, removeNote, subjects } = useAppStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', subject: '' });
  const [editContent, setEditContent] = useState('');
  const [editTitle, setEditTitle] = useState('');

  const handleAdd = () => {
    if (!newNote.title) return;
    addNote({ ...newNote, id: Date.now().toString(), updatedAt: new Date().toISOString().split('T')[0] });
    setNewNote({ title: '', content: '', subject: '' });
    setShowAdd(false);
  };

  const startEdit = (id: string) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      setEditingId(id);
      setEditTitle(note.title);
      setEditContent(note.content);
    }
  };

  const saveEdit = () => {
    if (editingId) {
      updateNote(editingId, { title: editTitle, content: editContent, updatedAt: new Date().toISOString().split('T')[0] });
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Notes</h1>
          <p className="text-sm text-muted-foreground">Markdown-powered study notes</p>
        </div>
        <Button variant="hero" size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4" /> New Note
        </Button>
      </div>

      {showAdd && (
        <MotionCard>
          <div className="space-y-3">
            <input className="obsidian-glow-input w-full" placeholder="Note title" value={newNote.title} onChange={(e) => setNewNote({ ...newNote, title: e.target.value })} />
            <select className="obsidian-glow-input w-full" value={newNote.subject} onChange={(e) => setNewNote({ ...newNote, subject: e.target.value })}>
              <option value="">No subject</option>
              {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <textarea className="obsidian-glow-input w-full min-h-[120px] resize-y" placeholder="Write in Markdown..." value={newNote.content} onChange={(e) => setNewNote({ ...newNote, content: e.target.value })} />
            <div className="flex gap-2">
              <Button variant="hero" size="sm" onClick={handleAdd}>Create</Button>
              <Button variant="secondary" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </div>
        </MotionCard>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {notes.map((note, i) => (
          <MotionCard key={note.id} index={i}>
            {editingId === note.id ? (
              <div className="space-y-3">
                <input className="obsidian-glow-input w-full" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <textarea className="obsidian-glow-input w-full min-h-[150px] resize-y font-mono-tabular text-sm" value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                <div className="flex gap-2">
                  <Button variant="hero" size="sm" onClick={saveEdit}><Save className="h-3 w-3" /> Save</Button>
                  <Button variant="secondary" size="sm" onClick={() => setEditingId(null)}><X className="h-3 w-3" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{note.title}</h3>
                    <div className="flex gap-2 mt-1">
                      {note.subject && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{note.subject}</span>}
                      <span className="text-xs text-muted-foreground">{note.updatedAt}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={() => startEdit(note.id)}>
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => removeNote(note.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="prose prose-sm prose-invert max-w-none text-sm text-muted-foreground leading-relaxed [&_h1]:text-foreground [&_h1]:text-base [&_h2]:text-foreground [&_h2]:text-sm [&_h3]:text-foreground [&_strong]:text-foreground [&_li]:text-muted-foreground">
                  <ReactMarkdown>{`${note.content.slice(0, 200)}${note.content.length > 200 ? '...' : ''}`}</ReactMarkdown>
                </div>
              </>
            )}
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
