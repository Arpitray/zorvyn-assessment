import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, List, PieChart, Moon, Sun } from 'lucide-react';
import useFinanceStore from '../../store/useFinanceStore';
import { RoleSelector } from './RoleSelector';

export default function Layout({ children }) {
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'OVERVIEW', icon: Home },
    { path: '/transactions', label: 'LEDGER', icon: List },
    { path: '/insights', label: 'ANALYSIS', icon: PieChart },
  ];

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-300 relative select-none`}>
      <div className="bg-noise" />
      {/* Brutalist Sidebar */}
      <aside className="w-full md:w-80 md:m-6 brutal-card brutal-shadow md:h-[calc(100vh-48px)] shrink-0 flex flex-col pt-10 pb-8 px-8 z-10">
        <div className="flex items-center space-x-3 mb-16 border-b-2 border-zinc-950 dark:border-zinc-800 pb-6">
          <div className="bg-[#00ffff] p-2 border-2 border-zinc-950 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)]">
            <PieChart className="w-6 h-6 text-zinc-950" strokeWidth={2.5} />
          </div>
          <span className="display-font text-3xl uppercase tracking-tighter text-zinc-950 dark:text-zinc-50">FinDash_</span>
        </div>

        <nav className="flex-1 space-y-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-4 px-5 py-4 border-2 transition-all duration-200 ${
                  isActive
                    ? 'border-zinc-950 dark:border-[#00ffff] bg-zinc-950 text-[#00ffff] dark:bg-[#00ffff] dark:text-zinc-950 font-bold shadow-[4px_4px_0px_0px_rgba(0,255,255,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,255,255,0.4)]'
                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:border-zinc-950 dark:hover:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-medium'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="tracking-widest text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Controls */}
        <div className="mt-auto space-y-4 pt-8">
          <button
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-between px-5 py-4 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 font-bold uppercase tracking-widest text-xs hover:bg-[#00ffff] dark:hover:bg-[#00ffff] dark:hover:text-zinc-950 dark:hover:border-[#00ffff] transition-colors"
          >
            <span>Toggle Theme</span>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <RoleSelector role={role} setRole={setRole} />
        </div>
        </aside>
      

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto w-full z-10 relative">
        <div className="absolute inset-0 pointer-events-none grid-bg opacity-40 dark:opacity-10" />
        <div className="max-w-7xl mx-auto py-4 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
