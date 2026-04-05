export const portfolioStats = {
  totalBalance: 2481092,
  balanceChange: 4.2,
  monthlyIncome: 48200.0,
  monthlyExpenses: 12450.0,
};

export const balanceTrend = {
  "6months": [
    { label: "JAN", bar: 42000, line: 40000 },
    { label: "FEB", bar: 48000, line: 46000 },
    { label: "MAR", bar: 55000, line: 52000 },
    { label: "APR", bar: 61000, line: 58000 },
    { label: "MAY", bar: 68000, line: 65000 },
    { label: "JUN", bar: 74000, line: 72000 },
  ],
  "1year": [
    { label: "JUL", bar: 15000, line: 13000 },
    { label: "AUG", bar: 18000, line: 16000 },
    { label: "SEP", bar: 22000, line: 20000 },
    { label: "OCT", bar: 27000, line: 25000 },
    { label: "NOV", bar: 31000, line: 29000 },
    { label: "DEC", bar: 36000, line: 34000 },
    { label: "JAN", bar: 42000, line: 40000 },
    { label: "FEB", bar: 48000, line: 46000 },
    { label: "MAR", bar: 55000, line: 52000 },
    { label: "APR", bar: 61000, line: 58000 },
    { label: "MAY", bar: 68000, line: 65000 },
    { label: "JUN", bar: 74000, line: 72000 },
  ],
};

export const spendingBreakdown = [
  { label: "Housing", value: 6200, color: "#3b82f6" },
  { label: "Food & Dining", value: 2850, color: "#10b981" },
  { label: "Transportation", value: 1400, color: "#ef4444" },
  { label: "Others", value: 1950, color: "#cbd5e1" },
];

export const INITIAL_CATEGORIES = [
  "Rent",
  "Food & Groceries",
  "Transportation",
  "Shopping",
  "Healthcare",
  "Subscriptions",
  "Salary",
  "Freelance",
  "Investments",
  "Utilities",
  "Entertainment",
  "Education",
];

export const initialTransactions = [
  // ── July 2025 ──
  { id: "t01", entity: "Rent — Koramangala 1BHK", date: "Jul 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t02", entity: "Salary — Infosys Ltd", date: "Jul 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t03", entity: "Groww — SIP Nifty 50", date: "Jul 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t04", entity: "Swiggy Instamart — Groceries", date: "Jul 9, 2025", amount: -1230, type: "expense", category: "Food & Groceries" },
  { id: "t05", entity: "Rapido Bike — Office", date: "Jul 7, 2025", amount: -180, type: "expense", category: "Transportation" },
  { id: "t06", entity: "Freelance — Logo Design", date: "Jul 5, 2025", amount: 5000, type: "income", category: "Freelance" },
  { id: "t07", entity: "Netflix", date: "Jul 3, 2025", amount: -199, type: "expense", category: "Subscriptions" },
  { id: "t08", entity: "Zomato — Biryani", date: "Jul 2, 2025", amount: -460, type: "expense", category: "Food & Groceries" },

  // ── June 2025 ──
  { id: "t09", entity: "Rent — Koramangala 1BHK", date: "Jun 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t10", entity: "Salary — Infosys Ltd", date: "Jun 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t11", entity: "Groww — SIP Nifty 50", date: "Jun 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t12", entity: "DMart — Monthly Groceries", date: "Jun 8, 2025", amount: -2180, type: "expense", category: "Food & Groceries" },
  { id: "t13", entity: "BESCOM — Electricity", date: "Jun 6, 2025", amount: -1340, type: "expense", category: "Utilities" },
  { id: "t14", entity: "Amazon — Phone Cover", date: "Jun 5, 2025", amount: -549, type: "expense", category: "Shopping" },
  { id: "t15", entity: "Uber Auto — HSR Layout", date: "Jun 4, 2025", amount: -240, type: "expense", category: "Transportation" },
  { id: "t16", entity: "Upwork — Freelance Payout", date: "Jun 2, 2025", amount: 3500, type: "income", category: "Freelance" },

  // ── May 2025 ──
  { id: "t17", entity: "Rent — Koramangala 1BHK", date: "May 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t18", entity: "Salary — Infosys Ltd", date: "May 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t19", entity: "Groww — SIP Nifty 50", date: "May 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t20", entity: "BigBasket — Veggies & Fruits", date: "May 8, 2025", amount: -1560, type: "expense", category: "Food & Groceries" },
  { id: "t21", entity: "Apollo 24|7 — Consultation", date: "May 6, 2025", amount: -700, type: "expense", category: "Healthcare" },
  { id: "t22", entity: "Spotify Premium", date: "May 5, 2025", amount: -119, type: "expense", category: "Subscriptions" },
  { id: "t23", entity: "BMTC Bus Pass", date: "May 3, 2025", amount: -600, type: "expense", category: "Transportation" },
  { id: "t24", entity: "PVR INOX — Movie Night", date: "May 1, 2025", amount: -450, type: "expense", category: "Entertainment" },

  // ── April 2025 ──
  { id: "t25", entity: "Rent — Koramangala 1BHK", date: "Apr 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t26", entity: "Salary — Infosys Ltd", date: "Apr 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t27", entity: "Groww — SIP Nifty 50", date: "Apr 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t28", entity: "Flipkart — Laptop Stand", date: "Apr 8, 2025", amount: -899, type: "expense", category: "Shopping" },
  { id: "t29", entity: "Freelance — Landing Page", date: "Apr 6, 2025", amount: 8000, type: "income", category: "Freelance" },
  { id: "t30", entity: "Jio Fiber — Broadband", date: "Apr 5, 2025", amount: -699, type: "expense", category: "Utilities" },
  { id: "t31", entity: "Ola Auto — Indiranagar", date: "Apr 3, 2025", amount: -190, type: "expense", category: "Transportation" },
  { id: "t32", entity: "Udemy — React Course", date: "Apr 2, 2025", amount: -449, type: "expense", category: "Education" },

  // ── March 2025 ──
  { id: "t33", entity: "Rent — Koramangala 1BHK", date: "Mar 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t34", entity: "Salary — Infosys Ltd", date: "Mar 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t35", entity: "Groww — SIP Nifty 50", date: "Mar 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t36", entity: "Reliance Fresh — Groceries", date: "Mar 8, 2025", amount: -1780, type: "expense", category: "Food & Groceries" },
  { id: "t37", entity: "Myntra — T-shirts", date: "Mar 5, 2025", amount: -1299, type: "expense", category: "Shopping" },
  { id: "t38", entity: "Namma Metro — Recharge", date: "Mar 4, 2025", amount: -300, type: "expense", category: "Transportation" },
  { id: "t39", entity: "Swiggy — Food Orders", date: "Mar 3, 2025", amount: -1850, type: "expense", category: "Food & Groceries" },

  // ── February 2025 ──
  { id: "t40", entity: "Rent — Koramangala 1BHK", date: "Feb 12, 2025", amount: -13000, type: "expense", category: "Rent" },
  { id: "t41", entity: "Salary — Infosys Ltd", date: "Feb 10, 2025", amount: 45200, type: "income", category: "Salary" },
  { id: "t42", entity: "Groww — SIP Nifty 50", date: "Feb 10, 2025", amount: -2000, type: "expense", category: "Investments" },
  { id: "t43", entity: "Practo — Doctor Visit", date: "Feb 7, 2025", amount: -500, type: "expense", category: "Healthcare" },
  { id: "t44", entity: "Namma Metro — Recharge", date: "Feb 5, 2025", amount: -300, type: "expense", category: "Transportation" },
  { id: "t45", entity: "Zepto — Quick Groceries", date: "Feb 4, 2025", amount: -870, type: "expense", category: "Food & Groceries" },
  { id: "t46", entity: "Dividend — HDFC Bank", date: "Feb 2, 2025", amount: 1200, type: "income", category: "Investments" },
  { id: "t47", entity: "BESCOM — Electricity", date: "Feb 1, 2025", amount: -1180, type: "expense", category: "Utilities" },
];
