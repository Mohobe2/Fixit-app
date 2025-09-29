import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  change?: string;
  changeType?: 'increase' | 'decrease';
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, change, changeType }) => {
  const changeColor = changeType === 'increase' ? 'text-green-500' : changeType === 'decrease' ? 'text-red-500' : 'text-gray-500 dark:text-gray-400';
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold my-1">{value}</p>
        {change && (
          <p className={`text-xs ${changeColor}`}>{change}</p>
        )}
      </div>
      <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
        {icon}
      </div>
    </div>
  );
};

export default SummaryCard;