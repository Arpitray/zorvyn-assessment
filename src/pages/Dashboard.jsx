import React from 'react';
import useFinanceStore from '../store/useFinanceStore';
import { TopCards } from '../components/cards/TopCards';
import { BalanceChart } from '../components/charts/BalanceChart';
import { CategoryPie } from '../components/charts/CategoryPie';

export default function Dashboard() {
  const { transactions } = useFinanceStore();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-zinc-600 dark:text-zinc-400 font-medium">Welcome back, here's what's happening today.</p>
      </header>
      
      <TopCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 brutal-card brutal-shadow p-8 min-h-[400px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold tracking-tight">Balance Trend</h2>
            <span className="px-3 py-1 bg-[#00ffff] text-zinc-950 text-xs font-bold uppercase tracking-widest border-2 border-zinc-950 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)]">Last 30 Days</span>
          </div>
          <BalanceChart data={transactions} />
        </div>
        
        <div className="brutal-card brutal-shadow p-8 min-h-[400px]">
          <h2 className="text-lg font-semibold tracking-tight mb-8 text-center">Spending Breakdown</h2>
          <CategoryPie data={transactions} />
        </div>
      </div>
    </div>
  );
}
