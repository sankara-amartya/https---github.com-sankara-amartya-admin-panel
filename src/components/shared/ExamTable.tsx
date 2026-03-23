import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { formatDate, getScoreBg } from "../../utils/formatters";
import type { Exam } from "../../app-types";

interface ExamTableProps {
  exams: Exam[];
  showAll?: boolean;
}

const ExamTable: React.FC<ExamTableProps> = ({ exams, showAll: initialShowAll = false }) => {
  const [showAll, setShowAll] = useState(initialShowAll);
  const displayedExams = showAll ? exams : exams.slice(0, 10);

  if (exams.length === 0) {
    return <div className="text-center py-8 text-gray-500 font-medium">No exam records found.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-900/50">
          <tr>
            <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Exam Title</th>
            <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Score</th>
            <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
            <th className="px-6 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {displayedExams.map((exam) => (
            <tr key={exam.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">{exam.title}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`px-2.5 py-1 rounded-lg font-black ${getScoreBg(exam.score)}`}>
                  {exam.score}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest ${exam.passed ? 'bg-success/10 text-success border border-success/20' : 'bg-danger/10 text-danger border border-danger/20'}`}>
                  {exam.passed ? 'PASSED' : 'FAILED'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-xs font-medium text-gray-500 dark:text-gray-400">
                {formatDate(exam.takenAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {exams.length > 10 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full py-4 flex items-center justify-center space-x-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
        >
          <span>{showAll ? 'Show Latest' : `View All (${exams.length})`}</span>
          {showAll ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      )}
    </div>
  );
};

export default ExamTable;
