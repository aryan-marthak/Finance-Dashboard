import { useRole } from "../store/useStore";
import { LayoutDashboard, ArrowLeftRight, BarChart3, Plus } from "lucide-react";

const tabs = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transactions", icon: ArrowLeftRight },
  { label: "Insights", icon: BarChart3 },
];

export default function MobileNav({ activePage, onNavigate, onNewTransaction }) {
  const role = useRole();
  const isAdmin = role === "admin";

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-2 pb-[env(safe-area-inset-bottom)] transition-colors">
      <div className="flex items-center justify-around h-16">
        {tabs.map(({ label, icon: Icon }) => {
          const isActive = activePage === label;
          return (
            <button
              key={label}
              onClick={() => onNavigate(label)}
              className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all ${
                isActive
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? "scale-110" : ""}`} />
              <span className={`text-[10px] font-semibold ${isActive ? "text-indigo-600 dark:text-indigo-400" : ""}`}>{label}</span>
            </button>
          );
        })}

        {/* Add button as inline tab (admin only) */}
        {isAdmin && (
          <button
            onClick={onNewTransaction}
            className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-slate-400 dark:text-slate-500 transition-all"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 active:scale-90 transition-transform">
              <Plus className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold">Add</span>
          </button>
        )}
      </div>
    </nav>
  );
}
