import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useStudents } from "../hooks/useStudents";
import StudentSidebar from "../components/teacher/StudentSidebar";
import StudentDetail from "../components/teacher/StudentDetail";
import { LogOut, Sun, Moon } from "lucide-react";
import { auth } from "../firebase";
// import { signOut } from "firebase/auth";


const TeacherDashboard: React.FC = () => {
  const { user, mockLogout } = useAuth();
  const { data: students = [], isLoading } = useStudents(user?.uid);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (students.length > 0 && !selectedStudentId) {
      setSelectedStudentId(students[0].id);
    }
  }, [students, selectedStudentId]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-2xl shadow-xl shadow-primary-500/20 flex items-center justify-center text-white font-black text-xl">A</div>
          <div>
            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">Antigravity</span>
            <span className="text-[10px] block font-black text-gray-400 uppercase tracking-[0.2em] -mt-1">Instructional Control</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-all active:scale-90"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="h-8 w-px bg-gray-100 dark:bg-gray-800"></div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black dark:text-white leading-none">{user?.displayName || "System Mentor"}</p>
              <p className="text-[10px] text-primary-500 uppercase tracking-widest font-black mt-1">Authorized Teacher</p>
            </div>
            <button 
              onClick={() => mockLogout()}
              className="p-3 text-gray-400 hover:text-danger hover:bg-danger/10 rounded-2xl transition-all active:scale-90"
              title="Terminate Session"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      {isLoading ? (
        <div className="flex items-center justify-center h-screen pt-20">
          <div className="relative">
            <div className="animate-ping absolute inset-0 rounded-full h-12 w-12 bg-primary-500/20"></div>
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-100 border-t-primary-600"></div>
          </div>
        </div>
      ) : (
        <div className="flex pt-20">
          <StudentSidebar 
            students={students} 
            selectedStudentId={selectedStudentId || undefined} 
            onSelectStudent={setSelectedStudentId} 
          />
          {selectedStudent ? (
            <StudentDetail student={selectedStudent} />
          ) : (
            <div className="flex-1 ml-64 p-8 flex flex-col items-center justify-center text-gray-400 min-h-[calc(100vh-5rem)]">
              <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-[2.5rem] flex items-center justify-center mb-6">
                <Sun size={40} className="text-gray-200" />
              </div>
              <p className="font-bold uppercase tracking-widest text-xs">Ready for Intelligence Analysis</p>
              <p className="text-sm mt-2 text-center max-w-xs">Select a student from the sidebar to launch deep performance metrics.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
