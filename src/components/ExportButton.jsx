import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function ExportButton({ transactions }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function downloadCSV() {
    const headers = ["Description", "Amount", "Type", "Category", "Date", "Status"];
    const rows = transactions.map((t) => [
      `"${t.entity}"`,
      Math.abs(t.amount),
      t.type,
      t.category || "",
      t.date,
      t.status || "",
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    download(csv, "transactions.csv", "text/csv");
    setOpen(false);
  }

  function downloadJSON() {
    const data = transactions.map((t) => ({
      description: t.entity,
      amount: t.amount,
      type: t.type,
      category: t.category,
      date: t.date,
      status: t.status,
    }));
    download(JSON.stringify(data, null, 2), "transactions.json", "application/json");
    setOpen(false);
  }

  function download(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Export</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-20 overflow-hidden animate-fade-in">
          <button
            onClick={downloadCSV}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            Export CSV
          </button>
          <button
            onClick={downloadJSON}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-slate-100 dark:border-slate-800"
          >
            <FileJson className="w-4 h-4 text-blue-500" />
            Export JSON
          </button>
        </div>
      )}
    </div>
  );
}
