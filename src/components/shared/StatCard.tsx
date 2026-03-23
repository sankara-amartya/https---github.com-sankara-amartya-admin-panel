import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  score: string | number;
  unit?: string;
  trend?: number; // percentage
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, score, unit, trend, className }) => {
  const isPositive = trend && trend > 0;

  return (
    <div className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 ${className}`}>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <div className="mt-2 flex items-baseline justify-between">
        <div className="flex items-baseline">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">{score}</span>
          {unit && <span className="ml-1 text-sm font-medium text-gray-500">{unit}</span>}
        </div>
        {trend !== undefined && (
          <div className={`flex items-center text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
            {isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
