import React from 'react';

interface SavingsGoalProps {}

const SavingsGoal: React.FC<SavingsGoalProps> = () => {
  const current = 12450;
  const target = 20000;
  const percentage = (current / target) * 100;

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col min-h-[280px]">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Savings Goal</h3>
      
      <div className="text-2xl font-bold mb-4">
        <span className="text-primary-500">${current.toLocaleString()}</span>
        <span className="text-gray-400 text-lg"> / ${target.toLocaleString()}</span>
      </div>
      
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
        <div 
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <div className="text-sm text-gray-600 dark:text-gray-300 mb-6">{Math.round(percentage)}% Complete</div>
      
      <div className="space-y-4 pt-5 border-t border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600 dark:text-gray-300">Monthly Target</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">$1,500</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600 dark:text-gray-300">Time Remaining</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">5 months</span>
        </div>
      </div>
    </div>
  );
};

export default SavingsGoal;