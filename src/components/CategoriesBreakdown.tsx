import React from 'react';

interface Category {
  name: string;
  amount: number;
  percentage: number;
  color: string;
}

interface CategoriesBreakdownProps {}

const CategoriesBreakdown: React.FC<CategoriesBreakdownProps> = () => {
  const categories: Category[] = [
    { name: 'Housing', amount: 1200, percentage: 35, color: 'bg-primary-500' },
    { name: 'Food & Dining', amount: 890, percentage: 26, color: 'bg-pink-500' },
    { name: 'Transportation', amount: 520, percentage: 15, color: 'bg-green-500' },
    { name: 'Entertainment', amount: 340, percentage: 10, color: 'bg-yellow-500' },
    { name: 'Others', amount: 480, percentage: 14, color: 'bg-purple-500' },
  ];

  return (
    <div className="col-span-12 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 min-h-[200px]">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Spending by Category</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{category.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  ${category.amount.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{category.percentage}%</span>
              </div>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${category.color}`}
                style={{ width: `${category.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesBreakdown;