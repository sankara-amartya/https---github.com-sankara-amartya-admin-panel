import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { formatDate } from "../../utils/formatters";

interface SessionBarChartProps {
  data: any[];
}

const SessionBarChart: React.FC<SessionBarChartProps> = ({ data }) => {
  const formattedData = data.map(item => ({
    ...item,
    date: formatDate(item.date),
  })).reverse();

  return (
    <div className="h-80 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formattedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="durationMinutes" name="Duration (min)" fill="#4F46E5" radius={[4, 4, 0, 0]} />
          <Bar dataKey="activitiesCompleted" name="Activities" fill="#10B981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="pronunciationScore" name="Pronunciation" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          <Bar dataKey="gamingScore" name="Gaming" fill="#EF4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SessionBarChart;
