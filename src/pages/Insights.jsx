import React from 'react';
import useFinanceStore from '../store/useFinanceStore';
import { AlertCircle, Download, Sparkles } from 'lucide-react';

export default function Insights() {
  const { transactions } = useFinanceStore();

  const exportToJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transactions, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "transactions.json");
    dlAnchorElem.click();
  };

  const getInsights = () => {
    if (transactions.length === 0) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    
    const catMap = {};
    expenses.forEach(t => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    
    const highestCategory = Object.keys(catMap).reduce((a, b) => catMap[a] > catMap[b] ? a : b, '');
    const highestAmount = catMap[highestCategory] || 0;

    const totalSpent = expenses.reduce((acc, t) => acc + t.amount, 0);
    const avgSpent = expenses.length > 0 ? (totalSpent / expenses.length).toFixed(0) : 0;

    return { highestCategory, highestAmount, avgSpent, totalSpent, count: expenses.length };
  };

  const insights = getInsights();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="display-font text-4xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">AI ANALYSIS</h1>
          <p className="text-zinc-600 dark:text-zinc-400 font-medium tracking-wide">Automated breakdown of your spending patterns.</p>
        </div>
        <button 
          onClick={exportToJson}
          className="brutal-card brutal-shadow px-6 py-3 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 font-bold uppercase text-xs tracking-widest hover:bg-[#00ffff] dark:hover:bg-[#00ffff] dark:hover:text-zinc-950 transition-colors"
        >
          <Download className="w-4 h-4 inline mr-2" />
          Export Data
        </button>
      </header>

      {insights ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="brutal-card brutal-shadow p-8 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 relative overflow-hidden group hover:translate-x-1 hover:translate-y-1 transition-transform duration-200">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-rose-400 border-2 border-zinc-950 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)]">
                <AlertCircle className="w-6 h-6 text-zinc-950 font-bold" strokeWidth={3} />
              </div>
              <h3 className="display-font text-2xl font-black tracking-tighter text-zinc-950 dark:text-zinc-50 uppercase">Top Expense</h3>
            </div>
            
            <div className="space-y-2">
              <p className="text-zinc-600 dark:text-zinc-400 text-xs font-black uppercase tracking-widest">{insights.highestCategory || 'N/A'}</p>
              <p className="display-font text-5xl font-black text-zinc-950 dark:text-zinc-50 tracking-tighter">₹{insights.highestAmount.toLocaleString()}</p>
              <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 mt-3 uppercase tracking-wider">⚠ Needs attention</p>
            </div>
          </div>

          <div className="brutal-card brutal-shadow p-8 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 relative overflow-hidden group hover:translate-x-1 hover:translate-y-1 transition-transform duration-200">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-emerald-400 border-2 border-zinc-950 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)]">
                <Sparkles className="w-6 h-6 text-zinc-950 font-bold" strokeWidth={3} />
              </div>
              <h3 className="display-font text-2xl font-black tracking-tighter text-zinc-950 dark:text-zinc-50 uppercase">Avg Burn</h3>
            </div>
            
            <div className="space-y-2">
              <p className="text-zinc-600 dark:text-zinc-400 text-xs font-black uppercase tracking-widest">Per Transaction</p>
              <p className="display-font text-5xl font-black text-zinc-950 dark:text-zinc-50 tracking-tighter">₹{Number(insights.avgSpent).toLocaleString()}</p>
              <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 mt-3 uppercase tracking-wider">({insights.count} total)</p>
            </div>
          </div>

        </div>
      ) : (
        <div className="brutal-card brutal-shadow p-16 border-2 border-zinc-950 dark:border-zinc-800 text-center bg-white dark:bg-zinc-950 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-20 h-20 bg-zinc-950 dark:bg-[#00ffff] border-2 border-zinc-950 flex items-center justify-center mb-8 shadow-[4px_4px_0px_0px_rgba(9,9,11,1)]">
            <Sparkles className="w-8 h-8 text-zinc-50 dark:text-zinc-950 font-bold" strokeWidth={2.5} />
          </div>
          <h3 className="display-font text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50 mb-2 uppercase">No Data</h3>
          <p className="text-zinc-600 dark:text-zinc-400 font-medium tracking-wide max-w-xs">Add transactions to unlock intelligent insights analysis.</p>
        </div>
      )}
    </div>
  );
}
