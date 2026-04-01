import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';

export function BalanceChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
        No transaction data available
      </div>
    );
  }

  // Sort by date and calculate running balance
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  let runBal = 0;
  
  // Aggregate daily balance
  const aggregated = sortedData.reduce((acc, curr) => {
    const existingDate = acc.find((d) => d.rawDate === curr.date);
    if (!existingDate) {
      acc.push({ rawDate: curr.date, income: 0, expense: 0 });
    }
    const target = acc.find(d => d.rawDate === curr.date);
    if (curr.type === 'income') target.income += curr.amount;
    else target.expense += curr.amount;

    return acc;
  }, []);

  const chartData = aggregated.map(item => {
    runBal += (item.income - item.expense);
    return {
      date: format(parseISO(item.rawDate), 'MMM dd'),
      balance: runBal,
    };
  });

  return (
    <div className="h-[250px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} width={48} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ color: '#4f46e5', fontWeight: 600 }}
          />
          <Area type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
