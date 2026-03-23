import React from "react";
import { Copy, User, Phone, Mail, Calendar } from "lucide-react";
import { useSessions } from "../../hooks/useSessions";
import { useExams } from "../../hooks/useExams";
import { formatDate } from "../../utils/formatters";
import LevelBadge from "../shared/LevelBadge";
import ScoreGauge from "../shared/ScoreGauge";
import SessionBarChart from "../shared/SessionBarChart";
import ExamTable from "../shared/ExamTable";
import ReportGenerator from "./ReportGenerator";
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from "recharts";
import type { UserProfile } from "../../app-types";

interface StudentDetailProps {
  student: UserProfile;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student }) => {
  const { data: sessions = [] } = useSessions(student.id);
  const { data: exams = [] } = useExams(student.id);

  const avgPronunciation = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.pronunciationScore || 0), 0) / sessions.length)
    : 0;

  const avgGaming = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.gamingScore || 0), 0) / sessions.length)
    : 0;

  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const currentLevelIdx = levels.indexOf(student.currentLevel?.toUpperCase() || "A1");

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex-1 ml-64 p-8 bg-gray-50 dark:bg-gray-900/50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* 1. USER DETAILS CARD */}
        <section className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">Student Intelligence</h2>
            <LevelBadge level={student.currentLevel || "A1"} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</p>
              <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-2xl">
                <User size={18} className="text-primary-500" />
                <p className="text-sm font-bold dark:text-gray-200">{student.displayName}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Contact Phone</p>
              <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-2xl">
                <Phone size={18} className="text-emerald-500" />
                <p className="text-sm font-bold dark:text-gray-200">{student.phone}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email System</p>
              <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-2xl">
                <Mail size={18} className="text-amber-500" />
                <p className="text-sm font-bold dark:text-gray-200 truncate">{student.email}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Registry Date</p>
              <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-2xl">
                <Calendar size={18} className="text-purple-500" />
                <p className="text-sm font-bold dark:text-gray-200">{formatDate(student.createdAt)}</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center space-x-2 pt-6 border-t border-gray-100 dark:border-gray-700">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Internal ID:</span>
            <code className="px-3 py-1 bg-gray-100 dark:bg-gray-900 rounded-lg text-[10px] font-mono font-bold dark:text-gray-400">{student.id}</code>
            <button onClick={() => copyToClipboard(student.id)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl text-gray-400 transition-all active:scale-95">
              <Copy size={14} />
            </button>
          </div>
        </section>

        {/* 2. LANGUAGE LEVEL PROGRESS */}
        <section className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">Language Acquisition Progress</h3>
          <div className="relative pt-1">
            <div className="flex mb-4 items-center justify-between">
              {levels.map((lvl, idx) => (
                <div key={lvl} className={`flex flex-col items-center flex-1 ${idx <= currentLevelIdx ? 'text-primary-600' : 'text-gray-300 dark:text-gray-700'}`}>
                  <span className={`text-[10px] font-black mb-3 tracking-widest`}>{lvl}</span>
                  <div className={`h-4 w-full border-r-2 last:border-r-0 border-white dark:border-gray-800 ${idx <= currentLevelIdx ? 'bg-primary-500 shadow-lg shadow-primary-500/20' : 'bg-gray-100 dark:bg-gray-900'} ${idx === 0 ? 'rounded-l-full' : ''} ${idx === 5 ? 'rounded-r-full' : ''}`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 & 5. PRONUNCIATION & GAMING SCORES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700 overflow-hidden">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2" />
              Pronunciation Performance
            </h3>
            <ScoreGauge value={avgPronunciation} label="Average Level" color="#4F46E5" />
            <div className="h-24 w-full mt-6 -mx-8 -mb-8 bg-primary-50/30 dark:bg-primary-900/10 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sessions.slice(0, 10).reverse()}>
                  <Line type="monotone" dataKey="pronunciationScore" stroke="#4F46E5" strokeWidth={3} dot={false} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip labelFormatter={() => ""} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700 overflow-hidden">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2" />
              Gaming Interaction
            </h3>
            <ScoreGauge value={avgGaming} label="Average Level" color="#10B981" />
            <div className="h-24 w-full mt-6 -mx-8 -mb-8 bg-emerald-50/30 dark:bg-emerald-900/10 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sessions.slice(0, 10).reverse()}>
                  <Line type="monotone" dataKey="gamingScore" stroke="#10B981" strokeWidth={3} dot={false} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip labelFormatter={() => ""} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* 6. DAILY SESSION ANALYSIS */}
        <section className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Chronological Activity Analysis</h3>
          <SessionBarChart data={sessions} />
        </section>

        {/* 3. EXAM HISTORY TABLE */}
        <section className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm p-8 border border-gray-100 dark:border-gray-700">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">Examination Logs</h3>
          <ExamTable exams={exams} />
        </section>

        {/* 7. CUSTOM REPORT GENERATOR */}
        <ReportGenerator studentId={student.id} />

      </div>
    </div>
  );
};

export default StudentDetail;
