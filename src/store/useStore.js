import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/shallow";
import { useMemo } from "react";
import {
  initialTransactions,
  INITIAL_CATEGORIES,
} from "../data/mockData";

const useStore = create(
  persist(
    (set) => ({
      // ── State ──
      transactions: initialTransactions,
      categories: INITIAL_CATEGORIES,
      role: "admin", // "admin" | "viewer"
      theme: "light", // "light" | "dark"

      // ── Actions ──
      setRole: (role) => set({ role }),

      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),

      addTransaction: (txn) =>
        set((state) => {
          const id = "t" + Date.now().toString(36);
          const newTxn = { ...txn, id };
          const newCategories =
            txn.category && !state.categories.includes(txn.category)
              ? [...state.categories, txn.category]
              : state.categories;
          return {
            transactions: [newTxn, ...state.transactions],
            categories: newCategories,
          };
        }),

      editTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      resetData: () =>
        set({
          transactions: initialTransactions,
          categories: INITIAL_CATEGORIES,
        }),
    }),
    {
      name: "finance-dashboard-storage",
      version: 3,
      partialize: (state) => ({
        transactions: state.transactions,
        categories: state.categories,
        role: state.role,
        theme: state.theme,
      }),
    }
  )
);

// ── Selectors (primitive values — safe) ──
export const useRole = () => useStore((state) => state.role);
export const useTheme = () => useStore((state) => state.theme);
export const useTransactions = () => useStore((state) => state.transactions);
export const useCategories = () => useStore((state) => state.categories);

// ── Derived data hooks (use useMemo to avoid infinite loops) ──
export function useStats() {
  const transactions = useTransactions();
  return useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + Math.abs(t.amount), 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + Math.abs(t.amount), 0);

    return {
      totalBalance: income - expenses,
      balanceChange: income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0,
      monthlyIncome: income,
      monthlyExpenses: expenses,
    };
  }, [transactions]);
}

export function useSpendingData() {
  const transactions = useTransactions();
  return useMemo(() => {
    const palette = ["#2563eb", "#0ea5e9", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#6366f1", "#84cc16", "#f97316", "#06b6d4"];
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const cat = t.category || "Others";
        map[cat] = (map[cat] || 0) + Math.abs(t.amount);
      });

    return Object.entries(map).map(([label, value], i) => ({
      label,
      value,
      color: palette[i % palette.length],
    }));
  }, [transactions]);
}

export default useStore;
