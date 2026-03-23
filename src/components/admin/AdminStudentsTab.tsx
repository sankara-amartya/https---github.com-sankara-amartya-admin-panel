import React, { useState } from "react";
import { Search, ChevronRight, X, AlertTriangle } from "lucide-react";
import { useStudents } from "../../hooks/useStudents";
import { formatDate } from "../../utils/formatters";
import UpdateFeed from "../shared/UpdateFeed";
import { collection, addDoc, Timestamp, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "../../firebase";
import { useQuery } from "@tanstack/react-query";
import type { UserProfile, Update } from "../../app-types";

const AdminStudentsTab: React.FC = () => {
  const { data: students = [] } = useStudents();
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<UserProfile | null>(null);

  const filteredStudents = students.filter(s => 
    s.displayName.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const { data: statusData = {} } = useQuery({
    queryKey: ["studentsStatus", students.map(s => s.id)],
    queryFn: async () => {
      const results: any = {};
      for (const student of students) {
        const sessRef = collection(db, "users", student.id, "sessions");
        const sessQ = query(sessRef, orderBy("date", "desc"), limit(1));
        const sessSnap = await getDocs(sessQ);
        const lastSession = sessSnap.docs[0]?.data();

        const avgQ = query(sessRef, orderBy("date", "desc"), limit(5));
        const avgSnap = await getDocs(avgQ);
        const last5 = avgSnap.docs.map(d => d.data());
        const avgPronun = last5.reduce((a, b) => a + (b.pronunciationScore || 0), 0) / (last5.length || 1);
        const avgGaming = last5.reduce((a, b) => a + (b.gamingScore || 0), 0) / (last5.length || 1);

        results[student.id] = {
          lastSessionDate: lastSession?.date,
          avgPronun: Math.round(avgPronun),
          avgGaming: Math.round(avgGaming),
          isInactive: lastSession?.date ? (Date.now() - lastSession.date.toDate().getTime() > 7 * 24 * 60 * 60 * 1000) : true
        };
      }
      return results;
    },
    enabled: students.length > 0,
  });

  const { data: updates = [], refetch: refetchUpdates } = useQuery<Update[]>({
    queryKey: ["studentUpdates", selectedStudent?.id],
    queryFn: async () => {
      if (!selectedStudent) return [];
      const q = query(
        collection(db, "studentUpdates"), 
        where("studentId", "==", selectedStudent.id),
        orderBy("postedAt", "desc")
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Update));
    },
    enabled: !!selectedStudent,
  });

  const handlePostUpdate = async (message: string) => {
    if (!selectedStudent) return;
    await addDoc(collection(db, "studentUpdates"), {
      studentId: selectedStudent.id,
      message,
      postedAt: Timestamp.now(),
    });
    refetchUpdates();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search learners by name or identification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500 shadow-sm dark:text-white font-medium"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Learner Profile</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Activity Status</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Aggregate Data</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Mentor Reference</th>
              <th className="px-8 py-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredStudents.map((student) => {
              const status = (statusData as any)[student.id] || {};
              return (
                <tr 
                  key={student.id} 
                  className={`hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors cursor-pointer group ${status.isInactive ? 'bg-amber-50/20 dark:bg-amber-900/5' : ''}`}
                  onClick={() => setSelectedStudent(student)}
                >
                  <td className="px-8 py-6 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 font-bold mr-4 group-hover:scale-110 transition-transform">
                        {student.displayName ? student.displayName[0] : "?"}
                      </div>
                      <div>
                        <span className="block">{student.displayName}</span>
                        <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest">{student.currentLevel}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-tight">
                      {status.isInactive && <AlertTriangle size={14} className="text-warning mr-2" />}
                      {status.lastSessionDate ? formatDate(status.lastSessionDate) : "Zero Activity"}
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex space-x-4 text-[10px] font-black uppercase tracking-widest">
                      <span className="text-primary-600">Cognition: {status.avgPronun || 0}%</span>
                      <span className="text-emerald-600">Engagement: {status.avgGaming || 0}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <code className="text-[10px] bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg text-gray-500 font-mono font-bold tracking-tight">{student.teacherId || "Stand-alone"}</code>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <ChevronRight size={18} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Slide-over Panel */}
      {selectedStudent && (
        <div className="fixed inset-0 z-[200] overflow-hidden">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity duration-500" onClick={() => setSelectedStudent(null)} />
          <div className="absolute inset-y-0 right-0 max-w-xl w-full bg-white dark:bg-gray-900 shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col pt-20">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black dark:text-white">Learner Dossier</h2>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Institutional analysis for {selectedStudent.displayName}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl text-gray-400 transition-all active:scale-90"><X size={20} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-12">
              <section className="space-y-6">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Internal Activity Log</h3>
                <UpdateFeed 
                  updates={updates} 
                  onPost={handlePostUpdate} 
                  placeholder={`Document administrative observations for this learner...`}
                />
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStudentsTab;
