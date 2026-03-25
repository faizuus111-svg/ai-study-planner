

# Plan: 4 Major Features Addition

## Overview
Add Resource Library, Dark/Light Mode, Profile Page, and AI Quiz Generator (from notes) to the study planner app.

---

## Feature 1: Resource Library Page

**What**: A page to save and organize links (YouTube, PDFs, articles) per subject.

**Store changes** (`useAppStore.ts`):
- Add `Resource` interface: `{ id, title, url, type: 'youtube'|'pdf'|'article'|'other', subject?, createdAt }`
- Add `resources` array with CRUD actions (`addResource`, `removeResource`)

**New page** (`src/pages/Resources.tsx`):
- Add resource form: title, URL (auto-detect type from URL), subject selector
- Display resources grouped by subject in card grid
- YouTube links show embedded thumbnail preview
- PDF/article links show favicon + domain
- Filter by subject, search by title

**Sidebar**: Add "Resources" nav item with `Library` icon

---

## Feature 2: Dark/Light Mode Toggle

**What**: Theme switcher in sidebar footer, persisted in localStorage.

**Implementation**:
- Create `src/contexts/ThemeContext.tsx` with `useTheme` hook
- Manage `dark`/`light` class on `<html>` element
- Persist choice in localStorage

**CSS changes** (`index.css`):
- Add `:root` light theme variables (white backgrounds, dark text)
- Keep current dark variables under `.dark` class

**Sidebar**: Add Sun/Moon toggle button in sidebar footer above sign out

---

## Feature 3: Profile Page

**What**: Page to edit display name, avatar, and bio.

**Database migration**:
- Add `bio` column to `profiles` table (text, nullable)

**New page** (`src/pages/Profile.tsx`):
- Show current avatar (or placeholder), display name, email (read-only), bio
- Avatar upload using storage bucket (create `avatars` bucket)
- Edit form with save button, updates `profiles` table via Supabase
- Success toast on save

**Sidebar**: Add "Profile" nav item or make user info card in footer clickable to navigate to `/profile`

---

## Feature 4: AI Quiz Generator (from Notes)

**What**: Select a note, AI generates MCQ quiz from its content. Users answer and get scored.

**Backend** (`supabase/functions/generate-quiz/index.ts`):
- Edge function that receives note content
- Calls Lovable AI Gateway with prompt to generate 5-10 MCQ questions
- Uses tool calling (structured output) to return `{ questions: [{ question, options: string[], correctIndex, explanation }] }`
- Returns JSON quiz data

**New page** (`src/pages/Quiz.tsx`):
- Step 1: Select a note from existing notes list
- Step 2: Click "Generate Quiz" → loading state → AI generates questions
- Step 3: Quiz UI — show questions one at a time, select answer, next button
- Step 4: Results screen — score, correct/wrong breakdown, explanations
- Animations on correct/wrong answers

**Sidebar**: Add "AI Quiz" nav item with `HelpCircle` icon

**App.tsx**: Add routes for `/resources`, `/profile`, `/quiz`

---

## Technical Details

### Database Migration SQL
```sql
-- Add bio to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio text;

-- Create avatars storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);

-- Storage RLS: users can upload their own avatar
CREATE POLICY "Users can upload avatar" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Users can update avatar" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Anyone can view avatars" ON storage.objects FOR SELECT TO public USING (bucket_id = 'avatars');
```

### Edge Function for Quiz (`supabase/functions/generate-quiz/index.ts`)
- Uses `LOVABLE_API_KEY` (already available)
- Model: `google/gemini-3-flash-preview`
- Structured output via tool calling for reliable JSON quiz format
- CORS headers included
- Handles 429/402 errors

### Light Theme CSS Variables
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;
  --card: 0 0% 98%;
  --card-foreground: 222 47% 11%;
  --primary: 217 91% 60%;
  /* ... full light palette */
}
.dark {
  /* current dark theme variables moved here */
}
```

### Files to Create
1. `src/pages/Resources.tsx`
2. `src/pages/Profile.tsx`
3. `src/pages/Quiz.tsx`
4. `src/contexts/ThemeContext.tsx`
5. `supabase/functions/generate-quiz/index.ts`

### Files to Modify
1. `src/stores/useAppStore.ts` — add Resource type and CRUD
2. `src/index.css` — light/dark theme variables
3. `src/App.tsx` — add routes
4. `src/components/AppSidebar.tsx` — add nav items + theme toggle
5. `src/main.tsx` — wrap with ThemeProvider
6. `src/contexts/AuthContext.tsx` — add bio to profile fetch

