import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import FocusTimer from "./pages/FocusTimer";
import Exams from "./pages/Exams";
import Notes from "./pages/Notes";
import Tasks from "./pages/Tasks";
import AIPlanner from "./pages/AIPlanner";
import Analytics from "./pages/Analytics";
import Reminders from "./pages/Reminders";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";
import Quiz from "./pages/Quiz";
import NotFound from "./pages/NotFound";

const ProtectedDashboard = () => (
  <ProtectedRoute><DashboardLayout /></ProtectedRoute>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route element={<ProtectedDashboard />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/planner" element={<AIPlanner />} />
                <Route path="/exams" element={<Exams />} />
                <Route path="/focus" element={<FocusTimer />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/reminders" element={<Reminders />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/quiz" element={<Quiz />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
