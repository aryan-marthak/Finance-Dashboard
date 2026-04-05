import { Cell, Label, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useTheme } from "../store/useStore";

function fmt(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function fmtK(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}

export default function SpendingBreakdown({ data: spendingData }) {
  const theme = useTheme();
  const isDark = theme === "dark";
  const total = spendingData.reduce((s, c) => s + c.value, 0);

  if (total === 0)
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center h-full transition-colors">
        <div className="text-center">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No spending data yet</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Add expense transactions to see your breakdown</p>
        </div>
      </div>
    );

  const palette = ["#2563eb", "#0ea5e9", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#6366f1", "#84cc16", "#f97316"];

  const chartData = spendingData.map((cat, i) => ({
    name: cat.label,
    value: cat.value,
    fill: palette[i % palette.length],
  }));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-full transition-colors duration-300">
      <div className="px-4 pt-4 pb-1 text-center">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Spending Breakdown</h2>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Category split for selected period</p>
      </div>

      <div className="px-3 pt-1 pb-1">
        <div className="mx-auto h-[200px] max-w-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                formatter={(value, name) => [fmt(value), name]}
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  color: isDark ? "#e2e8f0" : "#0f172a",
                  boxShadow: "0 8px 24px -12px rgba(15, 23, 42, 0.35)",
                }}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                cx="50%"
                cy="50%"
                stroke="none"
                paddingAngle={2}
                animationDuration={800}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
                <Label
                  content={({ viewBox }) => {
                    const { cx, cy } = viewBox;
                    return (
                      <g>
                        <text x={cx} y={cy - 4} textAnchor="middle" fill={isDark ? "#e2e8f0" : "#0f172a"} className="text-sm font-bold">
                          {fmtK(total)}
                        </text>
                        <text x={cx} y={cy + 14} textAnchor="middle" fill={isDark ? "#64748b" : "#94a3b8"} className="text-[10px] uppercase tracking-wider">
                          Total Spent
                        </text>
                      </g>
                    );
                  }}
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 grid grid-cols-2 gap-2.5 text-sm max-h-[120px] overflow-y-auto">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 rounded-lg px-3 py-2 transition-colors">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.fill }} />
              <span className="text-slate-600 dark:text-slate-300 truncate text-xs">{item.name}</span>
            </div>
            <span className="text-slate-800 dark:text-white font-semibold ml-2 whitespace-nowrap text-xs">{fmt(item.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
