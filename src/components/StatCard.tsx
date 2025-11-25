import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  amount: string;
  percentage: string;
  isPositive: boolean;
  icon: 'income' | 'expense';
}

const StatCard: React.FC<StatCardProps> = ({ title, amount, percentage, isPositive, icon }) => {
  const IconComponent = icon === 'income' ? TrendingUp : TrendingDown;
  const iconBgColor = icon === 'income' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20';
  const iconColor = icon === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const percentageColor = isPositive ? 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20' : 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBgColor}`}>
        <IconComponent className={`w-6 h-6 ${iconColor}`} />
      </div>
      
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-300">{title}</h4>
        <div className="text-3xl font-bold text-gray-900 dark:text-white">{amount}</div>
        <div className={`inline-flex px-2 py-1 text-xs font-semibold rounded-md ${percentageColor}`}>
          {percentage}
        </div>
      </div>
    </div>
  );
};

export default StatCard;