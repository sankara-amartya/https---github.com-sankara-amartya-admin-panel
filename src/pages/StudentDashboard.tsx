import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useSessions } from "../hooks/useSessions";
import { useExams } from "../hooks/useExams";
import LevelBadge from "../components/shared/LevelBadge";
import ScoreGauge from "../components/shared/ScoreGauge";
import SessionBarChart from "../components/shared/SessionBarChart";
import ExamTable from "../components/shared/ExamTable";
import { LogOut, Sun, Moon, Award, BookOpen, Activity, Command } from "lucide-react";
import { auth, db } from "../firebase";
// import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import type { UserProfile } from "../app-types";

const StudentDashboard: React.FC = () => {
  const { user, mockLogout } = useAuth();
  const { data: sessions = [] } = useSessions(user?.uid || "");
  const { data: exams = [] } = useExams(user?.uid || "");
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");

  const { data: studentDoc } = useQuery<UserProfile | null>({
    queryKey: ["studentProfile", user?.uid],
    queryFn: async () => {
      if (!user) return null;
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as UserProfile) : null;
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const avgPronunciation = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.pronunciationScore || 0), 0) / sessions.length)
    : 0;

  const avgGaming = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.gamingScore || 0), 0) / sessions.length)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center text-white font-black text-xl">A</div>
          <div>
            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-emerald-400 font-sans">Student Portal</span>
            <span className="text-[10px] block font-black text-gray-400 uppercase tracking-[0.2em] -mt-1">Performance Intelligence</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button onClick={() => setDarkMode(!darkMode)} className="p-3 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-all active:scale-90">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="h-8 w-px bg-gray-100 dark:bg-gray-800 mx-1"></div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black dark:text-white leading-none">{user?.displayName || "Asset Beta"}</p>
              <div className="mt-1.5"><LevelBadge level={studentDoc?.currentLevel || "A1"} /></div>
            </div>
            <button onClick={() => mockLogout()} className="p-3 text-gray-400 hover:text-danger hover:bg-danger/10 rounded-2xl transition-all active:scale-90" title="Terminate Session"><LogOut size={20} /></button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-16 px-8 max-w-[1300px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <header className="flex flex-col md:flex-row md:items-end justify-between space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl font-black dark:text-white tracking-tight mb-2">Cognition Dashboard</h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs flex items-center">
              <Command size={14} className="mr-2 text-emerald-500" />
              Real-time Performance Metrics & Analytics
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 px-8 py-5 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center space-x-8">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600"><Activity size={20} /></div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Units</p>
                <p className="text-xl font-black dark:text-white">{sessions.length}</p>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-100 dark:bg-gray-800" />
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-600"><Award size={20} /></div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Validations</p>
                <p className="text-xl font-black dark:text-white">{exams.length}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm p-10 border border-gray-100 dark:border-gray-700 group hover:border-primary-500/30 transition-all">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8 flex items-center">
              <BookOpen size={16} className="mr-3 text-primary-500" />
              Pronunciation Synthesis
            </h3>
            <ScoreGauge value={avgPronunciation} label="System Rank" color="#4F46E5" />
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm p-10 border border-gray-100 dark:border-gray-700 group hover:border-emerald-500/30 transition-all">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8 flex items-center">
              <Activity size={16} className="mr-3 text-emerald-500" />
              Gamification Efficiency
            </h3>
            <ScoreGauge value={avgGaming} label="System Rank" color="#10B981" />
          </section>
        </div>

        <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm p-10 border border-gray-100 dark:border-gray-700">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-10">Chronological Cognitive Flow</h3>
          <SessionBarChart data={sessions} />
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-sm p-10 border border-gray-100 dark:border-gray-700">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-10">Historical Validation Logs</h3>
          <ExamTable exams={exams} />
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
