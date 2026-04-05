import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area, PieChart, Pie, Cell,
} from "recharts";
import { TrendingUp, Wallet, ShoppingBag, CalendarDays, PiggyBank, ArrowUpRight } from "lucide-react";
import { useTransactions, useTheme } from "../store/useStore";

function fmt(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function fmtK(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", notation: "compact", maximumFractionDigits: 1 }).format(n);
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function InsightsPage() {
  const transactions = useTransactions();
  const theme = useTheme();
  const isDark = theme === "dark";

  // ── Compute monthly data ──
  const monthlyData = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0, label: `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}` };
      if (t.type === "income") map[key].income += Math.abs(t.amount);
      else map[key].expense += Math.abs(t.amount);
    });
    return Object.values(map)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((m) => ({ ...m, savings: m.income - m.expense, savingsRate: m.income > 0 ? Math.round(((m.income - m.expense) / m.income) * 100) : 0 }));
  }, [transactions]);

  // ── Category totals ──
  const categoryData = useMemo(() => {
    const map = {};
    transactions.filter((t) => t.type === "expense").forEach((t) => {
      const cat = t.category || "Others";
      map[cat] = (map[cat] || 0) + Math.abs(t.amount);
    });
    const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
    const total = sorted.reduce((s, [, v]) => s + v, 0);
    return sorted.map(([label, value]) => ({
      label,
      value,
      pct: total > 0 ? ((value / total) * 100).toFixed(1) : 0,
    }));
  }, [transactions]);

  // ── Quick stats ──
  const quickStats = useMemo(() => {
    const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + Math.abs(t.amount), 0);
    const months = monthlyData.length || 1;
    const avgMonthlySpend = totalExpense / months;
    const bestSavingMonth = monthlyData.length > 0
      ? monthlyData.reduce((best, m) => (m.savings > best.savings ? m : best), monthlyData[0])
      : null;

    // Most frequent entity
    const entityCount = {};
    transactions.forEach((t) => { entityCount[t.entity] = (entityCount[t.entity] || 0) + 1; });
    const topEntity = Object.entries(entityCount).sort((a, b) => b[1] - a[1])[0];

    const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

    return { avgMonthlySpend, bestSavingMonth, topEntity, savingsRate, totalIncome, totalExpense };
  }, [transactions, monthlyData]);

  const topCategory = categoryData[0];

  const palette = ["#2563eb", "#0ea5e9", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#6366f1"];

  const tooltipStyle = {
    borderRadius: "0.75rem",
    border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    color: isDark ? "#e2e8f0" : "#0f172a",
    boxShadow: "0 8px 24px -12px rgba(15, 23, 42, 0.35)",
    fontSize: "12px",
  };

  if (transactions.length === 0) {
    return (
      <div className="flex-1 p-4 flex items-center justify-center min-w-0 h-full">
        <div className="text-center">
          <div className="text-5xl mb-4">📈</div>
          <p className="text-lg font-semibold text-slate-500 dark:text-slate-400">No insights yet</p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Add some transactions to see your financial insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-3 md:p-4 overflow-y-auto min-w-0 h-full">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-slate-800 dark:text-white">Financial Insights</h1>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
          Smart analysis of your spending and saving patterns
        </p>
      </div>

      {/* ── Quick Stats Strip ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {[
          {
            label: "Avg Monthly Spend",
            value: fmtK(quickStats.avgMonthlySpend),
            icon: <Wallet className="w-4 h-4" />,
            color: "text-blue-600 bg-blue-50 dark:bg-blue-900/30",
          },
          {
            label: "Best Saving Month",
            value: quickStats.bestSavingMonth?.label || "—",
            sub: quickStats.bestSavingMonth ? fmt(quickStats.bestSavingMonth.savings) : "",
            icon: <CalendarDays className="w-4 h-4" />,
            color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30",
          },
          {
            label: "Top Merchant",
            value: quickStats.topEntity ? quickStats.topEntity[0] : "—",
            sub: quickStats.topEntity ? `${quickStats.topEntity[1]} transactions` : "",
            icon: <ShoppingBag className="w-4 h-4" />,
            color: "text-violet-600 bg-violet-50 dark:bg-violet-900/30",
          },
          {
            label: "Savings Rate",
            value: `${quickStats.savingsRate}%`,
            sub: "of income saved overall",
            icon: <PiggyBank className="w-4 h-4" />,
            color: "text-amber-600 bg-amber-50 dark:bg-amber-900/30",
          },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="card-stagger bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 transition-colors hover:shadow-md hover:-translate-y-0.5 duration-300"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</p>
            </div>
            <p className="text-base font-bold text-slate-800 dark:text-white truncate">{stat.value}</p>
            {stat.sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{stat.sub}</p>}
          </div>
        ))}
      </div>

      {/* ── Main Charts Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">

        {/* Monthly Income vs Expenses */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Monthly Income vs Expenses</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">Side-by-side comparison per month</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: isDark ? "#64748b" : "#94a3b8", fontSize: 10 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: isDark ? "#64748b" : "#94a3b8", fontSize: 10 }} tickFormatter={(v) => fmtK(v)} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [fmt(v)]} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} barSize={20} animationDuration={800} />
                <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={20} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Trend */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Savings Trend</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">Net savings & savings rate per month</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: isDark ? "#64748b" : "#94a3b8", fontSize: 10 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: isDark ? "#64748b" : "#94a3b8", fontSize: 10 }} tickFormatter={(v) => fmtK(v)} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [name === "savings" ? fmt(v) : `${v}%`, name === "savings" ? "Net Savings" : "Savings Rate"]} />
                <Area type="monotone" dataKey="savings" stroke="#6366f1" fill="url(#savingsGrad)" strokeWidth={2} dot={{ r: 4, fill: "#6366f1" }} animationDuration={800} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Bottom Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-20 md:mb-4">

        {/* Highest Spending Category */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Top Spending Category</h3>
          {topCategory ? (
            <div className="text-center py-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-rose-500/20">
                <ArrowUpRight className="w-8 h-8 text-white" />
              </div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{topCategory.label}</p>
              <p className="text-lg font-semibold text-rose-600 mt-1">{fmt(topCategory.value)}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{topCategory.pct}% of total spending</p>
            </div>
          ) : (
            <p className="text-sm text-slate-400 dark:text-slate-500">No expense data</p>
          )}
        </div>

        {/* Spending by Category (mini pie) */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Category Distribution</h3>
          <div className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [fmt(v), "Amount"]} />
                <Pie
                  data={categoryData.map((c, i) => ({ name: c.label, value: c.value, fill: palette[i % palette.length] }))}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  stroke="none"
                  paddingAngle={2}
                  animationDuration={800}
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={palette[i % palette.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Comparison Table */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-4 pr-6 transition-colors">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Category Breakdown</h3>
          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {categoryData.map((cat, i) => {
              // Simple month-over-month trend
              const months = monthlyData.length;
              const recentHalf = monthlyData.slice(Math.floor(months / 2));
              const olderHalf = monthlyData.slice(0, Math.floor(months / 2));
              // can't easily get per-cat per-month, so just show spend ranking
              return (
                <div key={cat.label} className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: palette[i % palette.length] }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{cat.label}</span>
                      <span className="text-xs font-bold text-slate-800 dark:text-white ml-2">{fmtK(cat.value)}</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mt-1">
                      <div
                        className="h-1.5 rounded-full transition-all duration-500"
                        style={{
                          width: `${cat.pct}%`,
                          backgroundColor: palette[i % palette.length],
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 w-10 text-right">{cat.pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
