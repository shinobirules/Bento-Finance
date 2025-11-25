import React from 'react';
import { TrendingUp } from 'lucide-react';

interface BalanceCardProps {}

const BalanceCard: React.FC<BalanceCardProps> = () => {
  return (
    <div className="col-span-12 lg:col-span-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col min-h-[280px]">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Total Balance</h3>
        <select className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>
      
      <div className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
        $24,582.50
      </div>
      
      <div className="flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400 mb-5">
        <TrendingUp className="w-4 h-4" />
        <span>+12.5% from last month</span>
      </div>
      
      <div className="mt-auto pt-4">
        <svg width="100%" height="80" className="overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 80">
          <defs>
            <linearGradient id="balanceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polyline
            fill="none"
            stroke="#6366f1"
            strokeWidth="2"
            points="0,60 50,45 100,50 150,30 200,35 250,20 300,25 350,15 400,10"
          />
          <polygon
            fill="url(#balanceGradient)"
            points="0,60 50,45 100,50 150,30 200,35 250,20 300,25 350,15 400,10 400,80 0,80"
          />
        </svg>
      </div>
    </div>
  );
};

export default BalanceCard;