import React from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import useFinanceStore from '../../store/useFinanceStore';

export function TopCards() {
  const { getSummary } = useFinanceStore();
  const { income, expenses, balance } = getSummary();

  const cards = [
    {
      title: 'Current Balance',
      amount: balance,
      icon: Wallet,
      color: 'bg-[#00ffff] text-zinc-950',
      trend: '+12.5%',
    },
    {
      title: 'Total Income',
      amount: income,
      icon: ArrowUpRight,
      color: 'bg-emerald-400 text-zinc-950',
      trend: '+8.2%',
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: ArrowDownRight,
      color: 'bg-rose-400 text-zinc-950',
      trend: '-2.4%',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {cards.map((item, idx) => (
        <div key={idx} className="brutal-card brutal-shadow brutal-shadow-hover p-6 md:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-8">
            <h3 className="display-font text-zinc-950 dark:text-zinc-50 font-bold text-sm uppercase tracking-widest">{item.title}</h3>
            <div className={`p-2.5 border-2 border-zinc-950 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] ${item.color}`}>
              <item.icon className="w-6 h-6" strokeWidth={2.5} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-950 dark:text-zinc-50">₹{item.amount.toLocaleString()}</p>
            <span className={`text-xs font-bold px-2 py-1 border-2 border-zinc-950 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)]`}>
              {item.trend}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
