import { useState, useMemo } from "react";
import { format } from "date-fns";
import { ArrowUpRight, ArrowDownRight, Search, CalendarIcon, ChevronDown, Pencil, Trash2, Download, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import useStore, { useRole, useTransactions, useCategories } from "../store/useStore";
import ExportButton from "./ExportButton";

function fmt(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Math.abs(n));
}

function parseDate(dateStr) {
  return new Date(dateStr);
}

export default function TransactionsPage({ onNewTransaction, onEditTransaction }) {
  const transactions = useTransactions();
  const categories = useCategories();
  const role = useRole();
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [dateRange, setDateRange] = useState(undefined);
  const [sortField, setSortField] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [deletingId, setDeletingId] = useState(null);

  const filtered = useMemo(() => {
    let result = transactions.filter((txn) => {
      const matchesSearch = txn.entity
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesType =
        filterType === "all" || txn.type === filterType;
      const matchesCategory =
        filterCategory === "all" || txn.category === filterCategory;

      let matchesDate = true;
      if (dateRange?.from) {
        const txnDate = parseDate(txn.date);
        const from = new Date(dateRange.from);
        from.setHours(0, 0, 0, 0);
        if (txnDate < from) matchesDate = false;
      }
      if (dateRange?.to) {
        const txnDate = parseDate(txn.date);
        const to = new Date(dateRange.to);
        to.setHours(23, 59, 59, 999);
        if (txnDate > to) matchesDate = false;
      }

      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") {
        cmp = new Date(a.date) - new Date(b.date);
      } else if (sortField === "amount") {
        cmp = Math.abs(a.amount) - Math.abs(b.amount);
      } else if (sortField === "entity") {
        cmp = a.entity.localeCompare(b.entity);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [transactions, search, filterType, filterCategory, dateRange, sortField, sortDir]);

  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const usedCategories = [...new Set(transactions.map((t) => t.category).filter(Boolean))];

  function clearFilters() {
    setSearch("");
    setFilterType("all");
    setFilterCategory("all");
    setDateRange(undefined);
  }

  function toggleSort(field) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  }

  function handleDelete(id) {
    setDeletingId(id);
  }

  function confirmDelete() {
    if (deletingId) {
      deleteTransaction(deletingId);
      setDeletingId(null);
    }
  }

  const hasActiveFilters = search || filterType !== "all" || filterCategory !== "all" || dateRange;
  const isAdmin = role === "admin";

  return (
    <div className="flex-1 p-3 md:p-4 flex flex-col overflow-hidden min-w-0 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">Transactions</h1>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExportButton transactions={filtered} />
          {isAdmin && (
            <button
              onClick={onNewTransaction}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white text-sm font-medium px-3 md:px-4 py-2.5 rounded-xl transition-all active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-3 md:mb-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 px-3 md:px-4 py-3 transition-colors">
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Total Income
          </p>
          <p className="text-base md:text-lg font-bold text-emerald-600 mt-1">
            {fmt(totalIncome)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 px-3 md:px-4 py-3 transition-colors">
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Total Expenses
          </p>
          <p className="text-base md:text-lg font-bold text-rose-600 mt-1">
            {fmt(totalExpense)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 px-3 md:px-4 py-3 transition-colors">
          <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Net
          </p>
          <p className={`text-base md:text-lg font-bold mt-1 ${totalIncome - totalExpense >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
            {totalIncome - totalExpense >= 0 ? "+" : "-"}
            {fmt(totalIncome - totalExpense)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 md:gap-3 mb-3 flex-wrap">
        {/* Search */}
        <div className="flex-1 min-w-[140px] max-w-xs relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition-colors"
          />
        </div>

        {/* Type filter */}
        <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 text-xs font-medium">
          {[["all", "All"], ["income", "Income"], ["expense", "Expense"]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilterType(key)}
              className={`px-2.5 md:px-3 py-1.5 rounded-md transition-colors ${
                filterType === key
                  ? "bg-slate-800 dark:bg-indigo-600 text-white"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="relative hidden sm:block">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer transition-colors"
          >
            <option value="all">All Categories</option>
            {usedCategories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Date Range Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="justify-start px-2.5 font-normal text-xs h-auto py-2 hidden md:inline-flex dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200"
            >
              <CalendarIcon className="w-3.5 h-3.5 mr-1.5" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y")} –{" "}
                    {format(dateRange.to, "LLL dd, y")}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y")
                )
              ) : (
                <span className="text-slate-400 dark:text-slate-500">Pick dates</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              defaultMonth={dateRange?.from}
              captionLayout="dropdown"
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={1}
            />
          </PopoverContent>
        </Popover>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors px-2 py-1.5"
          >
            Clear all
          </button>
        )}
      </div>

      {/* ─── Desktop Table ─── */}
      <div className="flex-1 min-h-0 overflow-y-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors hidden md:block">
        {/* Table header */}
        <div className={`grid gap-4 px-4 py-3 border-b border-slate-100 dark:border-slate-800 text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider sticky top-0 bg-white dark:bg-slate-900 z-10 ${isAdmin ? "grid-cols-13" : "grid-cols-12"}`}>
          <div className="col-span-1"></div>
          <button onClick={() => toggleSort("entity")} className="col-span-4 flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Description
            <ArrowUpDown className="w-3 h-3" />
          </button>
          <div className="col-span-2">Category</div>
          <button onClick={() => toggleSort("date")} className="col-span-2 flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Date
            <ArrowUpDown className="w-3 h-3" />
          </button>
          <button onClick={() => toggleSort("amount")} className="col-span-2 flex items-center gap-1 justify-end hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            Amount
            <ArrowUpDown className="w-3 h-3" />
          </button>
          {isAdmin && <div className="col-span-1"></div>}
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="px-4 py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No transactions found</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          filtered.map((txn) => (
            <div
              key={txn.id}
              className={`grid gap-4 px-4 py-3 border-b border-slate-50 dark:border-slate-800/50 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors ${isAdmin ? "grid-cols-13" : "grid-cols-12"}`}
            >
              {/* Icon */}
              <div className="col-span-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${txn.type === "income" ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600"}`}>
                  {txn.type === "income" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                </div>
              </div>

              {/* Description */}
              <div className="col-span-4">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{txn.entity}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 capitalize">{txn.type}</p>
              </div>

              {/* Category */}
              <div className="col-span-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{txn.category || "—"}</span>
              </div>

              {/* Date */}
              <div className="col-span-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">{txn.date}</p>
              </div>

              {/* Amount */}
              <div className="col-span-2 text-right">
                <p className={`text-sm font-semibold ${txn.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                  {txn.type === "income" ? "+" : "-"}
                  {fmt(txn.amount)}
                </p>
              </div>

              {/* Admin actions */}
              {isAdmin && (
                <div className="col-span-1 flex items-center gap-1 justify-end">
                  <button
                    onClick={() => onEditTransaction(txn)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(txn.id)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* ─── Mobile Card View ─── */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-2 md:hidden">
        {filtered.length === 0 ? (
          <div className="px-4 py-16 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No transactions found</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filtered.map((txn) => (
            <div
              key={txn.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-3 flex items-center gap-3 transition-colors"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${txn.type === "income" ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600"}`}>
                {txn.type === "income" ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{txn.entity}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">{txn.date}</span>
                  {txn.category && (
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                      {txn.category}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-sm font-bold ${txn.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                  {txn.type === "income" ? "+" : "-"}{fmt(txn.amount)}
                </p>
              </div>
              {isAdmin && (
                <div className="flex flex-col gap-1 shrink-0">
                  <button onClick={() => onEditTransaction(txn)} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(txn.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={() => setDeletingId(null)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 animate-modal-in">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6 text-rose-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Delete Transaction</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Are you sure? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
