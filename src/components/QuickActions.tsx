import React from 'react';
import { Plus, Minus, Upload, CreditCard } from 'lucide-react';

interface QuickActionsProps {}

const QuickActions: React.FC<QuickActionsProps> = () => {
  const actions = [
    { icon: Plus, label: 'Add Income', color: 'text-green-600' },
    { icon: Minus, label: 'Add Expense', color: 'text-red-600' },
    { icon: Upload, label: 'Transfer', color: 'text-blue-600' },
    { icon: CreditCard, label: 'Pay Bills', color: 'text-purple-600' },
  ];

  return (
    <div className="col-span-12 lg:col-span-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col min-h-[200px]">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-4 flex-1">
        {actions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <button
              key={index}
              className="flex flex-col items-center justify-center gap-3 p-5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-white dark:hover:bg-gray-600 hover:border-primary-500 hover:text-primary-600 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
            >
              <IconComponent className={`w-6 h-6 ${action.color} group-hover:text-primary-600`} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 text-center">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;