import React, { useState } from "react";
import { Download, BarChart2 } from "lucide-react";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { exportToCSV } from "../../utils/csvExport";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatDate } from "../../utils/formatters";

interface ReportGeneratorProps {
  studentId: string;
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({ studentId }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reportData, setReportData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) return;

    setLoading(true);
    try {
      const startTimestamp = Timestamp.fromDate(new Date(startDate));
      const endTimestamp = Timestamp.fromDate(new Date(endDate));

      const sessionsRef = collection(db, "users", studentId, "sessions");
      const q = query(sessionsRef, where("date", ">=", startTimestamp), where("date", "<=", endTimestamp));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ ...doc.data(), dateFormatted: formatDate(doc.data().date) }));
      
      setReportData(data);
    } catch (error) {
      console.error("Error generating report:", error);
    } finally {
      setLoading(false);
    }
  };

  const computeStats = () => {
    if (!reportData || reportData.length === 0) return null;
    
    const pronunScores = reportData.map(d => d.pronunciationScore).filter(s => s !== undefined);
    const gamingScores = reportData.map(d => d.gamingScore).filter(s => s !== undefined);
    
    return {
      avgPronunciation: Math.round(pronunScores.reduce((a, b) => a + b, 0) / pronunScores.length) || 0,
      avgGaming: Math.round(gamingScores.reduce((a, b) => a + b, 0) / gamingScores.length) || 0,
      maxPronunciation: Math.max(...pronunScores, 0),
      maxGaming: Math.max(...gamingScores, 0),
      totalSessions: reportData.length,
    };
  };

  const stats = computeStats();

  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 flex items-center">
        <BarChart2 size={16} className="mr-2" />
        Custom Report Generator
      </h3>

      <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">From</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase mb-2">To</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2 rounded-xl font-bold hover:bg-primary-700 transition"
          >
            {loading ? "Generating..." : "Generate Report"}
          </button>
        </div>
      </form>

      {reportData && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-primary-600 uppercase">Avg Pronunciation</p>
              <p className="text-2xl font-bold dark:text-white">{stats?.avgPronunciation}%</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-emerald-600 uppercase">Avg Gaming</p>
              <p className="text-2xl font-bold dark:text-white">{stats?.avgGaming}%</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/30 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-500 uppercase">Total Sessions</p>
              <p className="text-2xl font-bold dark:text-white">{stats?.totalSessions}</p>
            </div>
            <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-primary-600 uppercase">Max Pronun.</p>
              <p className="text-2xl font-bold dark:text-white">{stats?.maxPronunciation}%</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-emerald-600 uppercase">Max Gaming</p>
              <p className="text-2xl font-bold dark:text-white">{stats?.maxGaming}%</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="dateFormatted" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="pronunciationScore" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="gamingScore" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => exportToCSV(reportData, `report_${studentId}.csv`)}
              className="flex items-center space-x-2 text-sm font-bold text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-4 py-2 rounded-xl transition"
            >
              <Download size={18} />
              <span>Download CSV</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ReportGenerator;
