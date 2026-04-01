import React, { useState } from 'react';
import { ChevronDown, Shield } from 'lucide-react';

export function RoleSelector({ role, setRole }) {
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    { value: 'viewer', label: 'VIEWER', desc: 'Read-only access' },
    { value: 'admin', label: 'ADMIN', desc: 'Full control' }
  ];

  const currentRole = roles.find(r => r.value === role);

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 font-bold uppercase tracking-widest text-xs hover:shadow-[4px_4px_0px_0px_rgba(0,255,255,0.6)] transition-all duration-200"
      >
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4" />
          <span className="text-zinc-950 dark:text-zinc-50">{currentRole?.label}</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-[#00ffff] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 border-2 border-zinc-950 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-[4px_4px_0px_0px_rgba(9,9,11,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,255,255,0.6)] z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
          {roles.map((r) => (
            <button
              key={r.value}
              onClick={() => {
                setRole(r.value);
                setIsOpen(false);
              }}
              className={`w-full px-5 py-4 text-left border-b border-zinc-200 dark:border-zinc-800 last:border-b-0 transition-all duration-150 ${
                role === r.value
                  ? 'bg-[#00ffff] text-zinc-950 font-black'
                  : 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold uppercase tracking-widest text-xs text-zinc-950 dark:text-zinc-50">{r.label}</p>
                  <p className={`text-xs mt-1 ${role === r.value ? 'text-zinc-950/70 font-semibold' : 'text-zinc-600 dark:text-zinc-300'}`}>{r.desc}</p>
                </div>
                {role === r.value && (
                  <div className="w-2 h-2 bg-zinc-950 border border-zinc-950 shadow-[1px_1px_0px_0px_rgba(9,9,11,1)]" />
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
