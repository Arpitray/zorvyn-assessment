import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockData';

const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: initialTransactions,
      role: 'viewer', // 'viewer' or 'admin'
      darkMode: false,
      filters: { search: '', category: '', type: '' },

      addTransaction: (tx) => set((state) => ({ 
        transactions: [{ id: Date.now().toString(), ...tx }, ...state.transactions] 
      })),
      
      deleteTransaction: (id) => set((state) => ({ 
        transactions: state.transactions.filter(t => t.id !== id) 
      })),
      
      setRole: (role) => set({ role }),
      
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      
      setFilters: (newFilters) => set((state) => ({ 
        filters: { ...state.filters, ...newFilters } 
      })),
      
      getSummary: () => {
        const { transactions } = get();
        const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
        const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
        return { income, expenses, balance: income - expenses };
      }
    }),
    {
      name: 'finance-storage',
    }
  )
);

export default useFinanceStore;
