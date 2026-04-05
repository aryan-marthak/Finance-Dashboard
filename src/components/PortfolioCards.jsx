import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, PiggyBank } from "lucide-react";

function fmt(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export default function PortfolioCards({ stats }) {
  const { totalBalance, balanceChange, monthlyIncome, monthlyExpenses } = stats;
  const positive = Number(balanceChange) >= 0;
  const netSavings = monthlyIncome - monthlyExpenses;
  const savingsPositive = netSavings >= 0;

  const cards = [
    {
      title: "Total Balance",
      value: fmt(totalBalance),
      badge: `${positive ? "+" : ""}${balanceChange}%`,
      badgeIcon: positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />,
      badgeClass: positive ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400",
      gradient: "from-slate-900 via-slate-800 to-slate-900 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800",
      titleClass: "text-blue-400",
      valueClass: "text-white",
      glow: "bg-blue-500/10",
    },
    {
      title: "Monthly Income",
      value: fmt(monthlyIncome),
      icon: <ArrowUpRight className="w-5 h-5 text-emerald-900/60" />,
      gradient: "from-emerald-500 to-emerald-600",
      titleClass: "text-emerald-100",
      valueClass: "text-white",
      glow: "bg-white/10",
    },
    {
      title: "Monthly Expenses",
      value: fmt(monthlyExpenses),
      icon: <ArrowDownRight className="w-5 h-5 text-rose-900/60" />,
      gradient: "from-rose-500 to-red-600",
      titleClass: "text-red-100",
      valueClass: "text-white",
      glow: "bg-white/10",
    },
    {
      title: "Net Savings",
      value: fmt(netSavings),
      icon: <PiggyBank className="w-5 h-5 text-violet-900/60" />,
      gradient: "from-violet-500 to-indigo-600",
      titleClass: "text-violet-100",
      valueClass: "text-white",
      glow: "bg-white/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <div
          key={card.title}
          className={`card-stagger relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-4 flex flex-col justify-between min-h-[100px] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          {/* Dot pattern (first card only) */}
          {i === 0 && (
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: "20px 20px",
              }}
            />
          )}
          <div className={`absolute -right-6 -top-6 w-28 h-28 rounded-full ${card.glow} blur-2xl`} />

          <div className="relative flex flex-col justify-between h-full">
            <div className="flex items-center justify-between mb-2">
              <p className={`text-[10px] md:text-xs font-semibold ${card.titleClass} uppercase tracking-widest`}>{card.title}</p>
              {card.badge ? (
                <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${card.badgeClass}`}>
                  {card.badgeIcon}
                  {card.badge}
                </span>
              ) : (
                card.icon
              )}
            </div>
            <p className={`text-lg md:text-2xl font-bold ${card.valueClass} tracking-tight`}>{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
