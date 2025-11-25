import React from 'react'
import { DarkModeProvider } from './contexts/DarkModeContext'
import Header from './components/Header'
import BalanceCard from './components/BalanceCard'
import StatCard from './components/StatCard'
import SavingsGoal from './components/SavingsGoal'
import TransactionsList from './components/TransactionsList'
import QuickActions from './components/QuickActions'
import CategoriesBreakdown from './components/CategoriesBreakdown'

function App() {
  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-5 py-5">
        <Header />
        
        <main className="grid grid-cols-12 gap-5">
          {/* Row 1: Balance Card + Income/Expense + Savings Goal */}
          <BalanceCard />
          
          <div className="col-span-3 grid grid-rows-2 gap-5">
            <StatCard
              title="Income"
              amount="$8,420.00"
              percentage="+8.2%"
              isPositive={true}
              icon="income"
            />
            
            <StatCard
              title="Expenses"
              amount="$4,280.00"
              percentage="+3.5%"
              isPositive={false}
              icon="expense"
            />
          </div>
          
          <SavingsGoal />
          
          {/* Row 2: Transactions + Quick Actions */}
          <TransactionsList />
          
          <QuickActions />
          
          {/* Row 3: Categories spanning full width */}
          <CategoriesBreakdown />
        </main>
        </div>
      </div>
    </DarkModeProvider>
  )
}

export default App