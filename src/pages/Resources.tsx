import { useState } from "react";
import { useAppStore, Resource } from "@/stores/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, ExternalLink, Search, Video, FileText, Globe, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";

function detectType(url: string): Resource["type"] {
  if (/youtube\.com|youtu\.be/i.test(url)) return "youtube";
  if (/\.pdf(\?|$)/i.test(url)) return "pdf";
  if (/medium\.com|dev\.to|blog|article/i.test(url)) return "article";
  return "other";
}

function getYouTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function getDomain(url: string) {
  try { return new URL(url).hostname.replace("www.", ""); } catch { return url; }
}

const typeIcons = { youtube: Video, pdf: FileText, article: Globe, other: Globe };
const typeColors: Record<string, string> = {
  youtube: "bg-destructive/20 text-destructive",
  pdf: "bg-primary/20 text-primary",
  article: "bg-accent/20 text-accent-foreground",
  other: "bg-muted text-muted-foreground",
};

export default function Resources() {
  const { resources, addResource, removeResource, subjects } = useAppStore();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");

  const handleAdd = () => {
    if (!title.trim() || !url.trim()) return;
    addResource({
      id: crypto.randomUUID(),
      title: title.trim(),
      url: url.trim(),
      type: detectType(url),
      subject: subject || undefined,
      createdAt: new Date().toISOString(),
    });
    setTitle(""); setUrl(""); setSubject(""); setOpen(false);
  };

  const filtered = resources.filter((r) => {
    if (filterSubject !== "all" && r.subject !== filterSubject) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resource Library</h1>
          <p className="text-muted-foreground text-sm">Save YouTube videos, PDFs, articles per subject</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="hero"><Plus className="h-4 w-4 mr-1" />Add Resource</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Resource</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Linear Algebra Lecture 5" /></div>
              <div><Label>URL</Label><Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." /></div>
              {url && <Badge className={typeColors[detectType(url)]}>{detectType(url).toUpperCase()}</Badge>}
              <div>
                <Label>Subject (optional)</Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAdd} className="w-full">Add Resource</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search resources..." className="pl-9" />
          {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="h-3 w-3 text-muted-foreground" /></button>}
        </div>
        <Select value={filterSubject} onValueChange={setFilterSubject}>
          <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {subjects.map((s) => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Resource Cards */}
      {filtered.length === 0 ? (
        <Card className="obsidian-card p-12 text-center">
          <p className="text-muted-foreground">No resources yet. Click "Add Resource" to get started!</p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((r) => {
              const Icon = typeIcons[r.type];
              const ytId = r.type === "youtube" ? getYouTubeId(r.url) : null;
              return (
                <motion.div key={r.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Card className="obsidian-card overflow-hidden group">
                    {ytId && (
                      <div className="aspect-video bg-secondary">
                        <img src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`} alt={r.title} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    )}
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-sm font-medium line-clamp-2">{r.title}</CardTitle>
                        <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" onClick={() => removeResource(r.id)}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Icon className="h-3.5 w-3.5" />
                        <span className="truncate">{getDomain(r.url)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={typeColors[r.type]} variant="secondary">{r.type}</Badge>
                        {r.subject && <Badge variant="outline" className="text-xs">{r.subject}</Badge>}
                      </div>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1">
                        Open <ExternalLink className="h-3 w-3" />
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
