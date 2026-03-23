import React from "react";

interface LevelBadgeProps {
  level: string;
}

const LevelBadge: React.FC<LevelBadgeProps> = ({ level }) => {
  const getStyles = (lvl: string) => {
    switch (lvl.toUpperCase()) {
      case "A1": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
      case "A2": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "B1": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400";
      case "B2": return "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400";
      case "C1": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
      case "C2": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${getStyles(level)}`}>
      {level}
    </span>
  );
};

export default LevelBadge;
