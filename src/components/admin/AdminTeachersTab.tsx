import React, { useState } from "react";
import { Search, Mail, Phone, Plus, ChevronRight, X } from "lucide-react";
import { useTeachers } from "../../hooks/useStudents";
import { formatDate } from "../../utils/formatters";
import UpdateFeed from "../shared/UpdateFeed";
import { collection, addDoc, Timestamp, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../../firebase";
import { useQuery } from "@tanstack/react-query";
import type { UserProfile, Batch, Update } from "../../app-types";

const AdminTeachersTab: React.FC = () => {
  const { data: teachers = [] } = useTeachers();
  const [search, setSearch] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState<UserProfile | null>(null);

  const filteredTeachers = teachers.filter(t => 
    t.displayName.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase())
  );

  const { data: batches = [] } = useQuery<Batch[]>({
    queryKey: ["batches", selectedTeacher?.id],
    queryFn: async () => {
      if (!selectedTeacher) return [];
      const q = query(collection(db, "batches"), where("teacherId", "==", selectedTeacher.id));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Batch));
    },
    enabled: !!selectedTeacher,
  });

  const { data: updates = [], refetch: refetchUpdates } = useQuery<Update[]>({
    queryKey: ["teacherUpdates", selectedTeacher?.id],
    queryFn: async () => {
      if (!selectedTeacher) return [];
      const q = query(
        collection(db, "teacherUpdates"), 
        where("teacherId", "==", selectedTeacher.id),
        orderBy("postedAt", "desc")
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Update));
    },
    enabled: !!selectedTeacher,
  });

  const handlePostUpdate = async (message: string) => {
    if (!selectedTeacher) return;
    await addDoc(collection(db, "teacherUpdates"), {
      teacherId: selectedTeacher.id,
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
            placeholder="Search mentors by name or credentials..."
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
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Mentor Profile</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Communication</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">System Identifier</th>
              <th className="px-8 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Activation Date</th>
              <th className="px-8 py-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredTeachers.map((teacher) => (
              <tr 
                key={teacher.id} 
                className="hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors cursor-pointer group"
                onClick={() => setSelectedTeacher(teacher)}
              >
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 font-bold mr-4 group-hover:scale-110 transition-transform">
                      {teacher.displayName ? teacher.displayName[0] : "?"}
                    </div>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">{teacher.displayName}</span>
                  </div>
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <div className="text-xs text-gray-500 font-medium space-y-1">
                    <div className="flex items-center"><Mail size={12} className="mr-2 text-primary-400" /> {teacher.email}</div>
                    <div className="flex items-center"><Phone size={12} className="mr-2 text-emerald-400" /> {teacher.phone}</div>
                  </div>
                </td>
                <td className="px-8 py-6 whitespace-nowrap">
                  <code className="text-[10px] bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg text-gray-500 dark:text-gray-400 font-mono font-bold tracking-tight">{teacher.id}</code>
                </td>
                <td className="px-8 py-6 whitespace-nowrap text-xs font-medium text-gray-500">
                  {formatDate(teacher.createdAt)}
                </td>
                <td className="px-8 py-6 text-right">
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-over Panel */}
      {selectedTeacher && (
        <div className="fixed inset-0 z-[200] overflow-hidden">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity duration-500" onClick={() => setSelectedTeacher(null)} />
          <div className="absolute inset-y-0 right-0 max-w-xl w-full bg-white dark:bg-gray-900 shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col pt-20">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black dark:text-white">Mentor Intelligence</h2>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Deep analysis of {selectedTeacher.displayName}</p>
              </div>
              <button onClick={() => setSelectedTeacher(null)} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl text-gray-400 transition-all active:scale-90"><X size={20} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-12">
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Organizational Batches</h3>
                  <button className="flex items-center space-x-2 text-[10px] font-black text-primary-600 bg-primary-50 dark:bg-primary-900/20 px-4 py-2 rounded-xl transition-all hover:bg-primary-100 uppercase tracking-widest">
                    <Plus size={14} /> <span>Create Structure</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {batches.map((batch) => (
                    <div key={batch.id} className="p-5 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-gray-100 dark:border-gray-700 group hover:border-primary-500/30 transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <p className="font-bold text-lg dark:text-white">{batch.batchName}</p>
                        <span className="text-[10px] bg-white dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 font-black uppercase tracking-widest shadow-sm">{batch.studentIds.length} Assets</span>
                      </div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Formed {formatDate(batch.createdAt)}</p>
                    </div>
                  ))}
                  {batches.length === 0 && <p className="text-sm text-gray-400 italic text-center py-12 font-medium">No instructional units defined.</p>}
                </div>
              </section>

              <section>
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Engagement Protocol</h3>
                <UpdateFeed 
                  updates={updates} 
                  onPost={handlePostUpdate} 
                  placeholder={`Broadcast a secure directive to ${selectedTeacher.displayName}...`}
                />
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeachersTab;
