import { useState } from "react";
import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { balanceTrend } from "../data/mockData";
import { useTheme } from "../store/useStore";

function fmtINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function BalanceTrendChart() {
  const [range, setRange] = useState("6months");
  const theme = useTheme();
  const isDark = theme === "dark";
  const data = balanceTrend[range];
  const trend = data.length > 1
    ? (((data[data.length - 1].bar - data[0].bar) / data[0].bar) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-full transition-colors duration-300">
      <div className="px-3 pt-3">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h2 className="text-base font-semibold text-slate-800 dark:text-white">Balance Trend</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Portfolio value over time</p>
          </div>
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 text-xs font-medium">
            {[["6months", "6 Months"], ["1year", "1 Year"]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setRange(key)}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  range === key
                    ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-3 pb-1 flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            accessibilityLayer
            data={data}
            barSize={44}
            margin={{ top: 8, left: 8, right: 8, bottom: 2 }}
          >
            <CartesianGrid vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={6}
              tick={{ fill: isDark ? "#64748b" : "#94a3b8", fontSize: 10, fontWeight: 500 }}
            />
            <Tooltip
              cursor={false}
              contentStyle={{
                borderRadius: "0.75rem",
                border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                backgroundColor: isDark ? "#1e293b" : "#ffffff",
                color: isDark ? "#e2e8f0" : "#0f172a",
                boxShadow: "0 8px 24px -12px rgba(15, 23, 42, 0.35)",
              }}
              formatter={(value) => [fmtINR(value), "Balance"]}
              labelFormatter={(label) => `${label}`}
            />
            <Bar dataKey="bar" fill={isDark ? "#6366f1" : "#1e293b"} radius={8} animationDuration={800} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="px-3 pb-3 pt-2 flex flex-col items-start gap-1 text-xs border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-1.5 leading-none font-medium text-slate-700 dark:text-slate-300">
          Trending {Number(trend) >= 0 ? "up" : "down"} by {Math.abs(Number(trend))}%
          <TrendingUp className={`h-4 w-4 ${Number(trend) >= 0 ? "text-emerald-500" : "text-red-500 rotate-180"}`} />
        </div>
        <div className="leading-normal text-slate-400 dark:text-slate-500">
          Showing balance for the selected period
        </div>
      </div>
    </div>
  );
}
