import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import AdminTeachersTab from "../components/admin/AdminTeachersTab";
import AdminStudentsTab from "../components/admin/AdminStudentsTab";
import { LogOut, Sun, Moon, Users, GraduationCap, LayoutDashboard } from "lucide-react";
import { auth } from "../firebase";
// import { signOut } from "firebase/auth";

const AdminDashboard: React.FC = () => {
  const { user, mockLogout } = useAuth();
  const [activeTab, setActiveTab] = useState<"teachers" | "students">("teachers");
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 z-[120] px-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-xl shadow-primary-500/20">A</div>
          <div>
            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">Antigravity</span>
            <span className="text-[10px] block font-black text-gray-400 uppercase tracking-[0.2em] -mt-1">Administrative Control</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all active:scale-90"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="h-8 w-px bg-gray-100 dark:bg-gray-800"></div>
          
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black dark:text-white leading-none">{user?.displayName || "System Administrator"}</p>
              <p className="text-[10px] text-primary-500 uppercase tracking-widest font-black mt-1">Full Root Access</p>
            </div>
            <button 
              onClick={() => mockLogout()}
              className="p-3 text-gray-400 hover:text-danger hover:bg-danger/10 rounded-2xl transition-all active:scale-90"
              title="Terminate Admin Session"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-16 px-8 lg:px-16 max-w-[1500px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl font-black dark:text-white mb-3 tracking-tight">Institutional Overview</h1>
            <p className="text-gray-500 dark:text-gray-400 flex items-center text-sm font-bold uppercase tracking-widest">
              <LayoutDashboard size={16} className="mr-3 text-primary-500" />
              Infrastructure Monitoring & Governance
            </p>
          </div>
          
          <div className="flex p-2 bg-gray-200/50 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl border border-gray-100 dark:border-gray-700 shadow-inner">
            <button
              onClick={() => setActiveTab("teachers")}
              className={`flex items-center space-x-3 px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === "teachers" 
                  ? "bg-white dark:bg-gray-700 text-primary-600 dark:text-white shadow-xl shadow-black/5" 
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              <Users size={18} />
              <span>Mentors</span>
            </button>
            <button
              onClick={() => setActiveTab("students")}
              className={`flex items-center space-x-3 px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === "students" 
                  ? "bg-white dark:bg-gray-700 text-primary-600 dark:text-white shadow-xl shadow-black/5" 
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              <GraduationCap size={18} />
              <span>Learners</span>
            </button>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          {activeTab === "teachers" ? <AdminTeachersTab /> : <AdminStudentsTab />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
