import useStore, { useRole, useTheme } from "../store/useStore";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  const role = useRole();
  const theme = useTheme();
  const setRole = useStore((s) => s.setRole);
  const toggleTheme = useStore((s) => s.toggleTheme);

  return (
    <header className="h-14 md:h-16 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center shrink-0 transition-colors duration-300">
      {/* Title area — matches sidebar width */}
      <div className="w-14 md:w-56 shrink-0 flex items-center justify-center border-r border-slate-100 dark:border-slate-800 h-full">
        <div className="text-center hidden md:block">
          <span className="text-slate-800 dark:text-white font-bold text-lg leading-tight block">Finance</span>
          <span className="text-slate-800 dark:text-white font-bold text-lg leading-tight block -mt-1">Tracker</span>
        </div>
        {/* Mobile logo */}
        <div className="md:hidden">
          <span className="text-slate-800 dark:text-white font-bold text-lg">FT</span>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 flex items-center px-3 md:px-6 gap-2 md:gap-4">
        <div className="flex-1 max-w-sm relative hidden sm:block">
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search insights..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 md:gap-3 ml-auto">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 active:scale-90"
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
          </button>

          {/* Role switcher */}
          <div className="relative">
            <label htmlFor="role-switcher" className="sr-only">Select role</label>
            <select
              id="role-switcher"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="appearance-none pl-3 pr-9 py-2 text-sm font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors cursor-pointer"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <svg className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Role badge */}
          {role === "viewer" && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
              👁 View Only
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
