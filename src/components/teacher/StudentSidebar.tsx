import React, { useState } from "react";
import { Search } from "lucide-react";
import LevelBadge from "../shared/LevelBadge";
import type { UserProfile } from "../../app-types";

interface StudentSidebarProps {
  students: UserProfile[];
  onSelectStudent: (id: string) => void;
  selectedStudentId?: string;
}

const StudentSidebar: React.FC<StudentSidebarProps> = ({ students, onSelectStudent, selectedStudentId }) => {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter(s => 
    s.displayName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-64 fixed left-0 top-0 h-full bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col pt-20">
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all dark:text-white font-medium"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {filteredStudents.map((student) => (
          <button
            key={student.id}
            onClick={() => onSelectStudent(student.id)}
            className={`w-full flex items-center p-3 rounded-xl transition-all ${
              selectedStudentId === student.id
                ? "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mr-3 font-bold text-gray-500 uppercase">
              {student.displayName?.split(" ").map(n => n[0]).join("") || "U"}
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-bold truncate dark:text-gray-200">{student.displayName}</p>
              <LevelBadge level={student.currentLevel || "A1"} />
            </div>
          </button>
        ))}
        {filteredStudents.length === 0 && (
          <div className="p-4 text-center text-sm text-gray-500">
            No students found.
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentSidebar;
