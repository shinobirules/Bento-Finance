import React from 'react';
import { ShoppingBag, Building2, Zap, Utensils } from 'lucide-react';

interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: number;
  type: 'shopping' | 'salary' | 'utilities' | 'food';
}

interface TransactionsListProps {}

const TransactionsList: React.FC<TransactionsListProps> = () => {
  const transactions: Transaction[] = [
    { id: '1', name: 'Amazon Purchase', date: 'Nov 24, 2025', amount: -156.32, type: 'shopping' },
    { id: '2', name: 'Salary Deposit', date: 'Nov 20, 2025', amount: 5200.00, type: 'salary' },
    { id: '3', name: 'Electric Bill', date: 'Nov 18, 2025', amount: -127.50, type: 'utilities' },
    { id: '4', name: 'Restaurant', date: 'Nov 17, 2025', amount: -68.90, type: 'food' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'shopping': return <ShoppingBag className="w-5 h-5" />;
      case 'salary': return <Building2 className="w-5 h-5" />;
      case 'utilities': return <Zap className="w-5 h-5" />;
      case 'food': return <Utensils className="w-5 h-5" />;
      default: return <ShoppingBag className="w-5 h-5" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'shopping': return 'bg-pink-100 text-pink-600';
      case 'salary': return 'bg-green-100 text-green-600';
      case 'utilities': return 'bg-yellow-100 text-yellow-600';
      case 'food': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="col-span-12 lg:col-span-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 hover:-translate-y-1 min-h-[200px]">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
        <a href="#" className="text-sm font-medium text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300">
          View All
        </a>
      </div>
      
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${getIconBg(transaction.type)}`}>
              {getIcon(transaction.type)}
            </div>
            
            <div className="flex-1">
              <div className="font-medium text-gray-900 dark:text-white text-sm">{transaction.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{transaction.date}</div>
            </div>
            
            <div className={`font-semibold text-right ${transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
              {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionsList;