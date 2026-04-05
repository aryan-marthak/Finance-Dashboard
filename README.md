# FinTrack — Personal Finance Dashboard

A clean, interactive finance dashboard interface built with **React 19**, **Vite**, **Tailwind CSS 4**, and **Zustand**. Designed for users to track income, expenses, and spending patterns through real-time visualizations and smart insights.

---

## ✨ Features

### Core
- **Dashboard Overview** — Summary cards (Total Balance, Income, Expenses, Net Savings) with trend indicators
- **Balance Trend Chart** — Interactive bar chart with 6-month / 1-year toggle
- **Spending Breakdown** — Donut chart with color-coded category legend
- **Transactions** — Full CRUD (Create, Read, Update, Delete) with rich filtering
- **Insights Engine** — Data-driven analysis with 6 insight panels

### Role-Based UI (RBAC)
- **Admin** — Full access: add, edit, delete transactions
- **Viewer** — Read-only: all mutation controls hidden, "View Only" badge displayed
- Switch roles instantly via the dropdown in the header

### Filtering & Sorting
- 🔍 Real-time text search
- 📂 Type filter (All / Income / Expense)
- 🏷️ Category filter dropdown
- 📅 Date range picker (shadcn/ui calendar)
- ↕️ Sortable columns (Date, Amount, Description)
- 🧹 One-click "Clear all" to reset filters

### Insights
- **Quick Stats** — Average monthly spend, best saving month, top merchant, savings rate
- **Monthly Income vs Expenses** — Grouped bar chart comparison
- **Savings Trend** — Area chart with net savings over time
- **Top Spending Category** — Highlighted category card with percentage
- **Category Distribution** — Interactive pie chart
- **Category Breakdown** — Progress bars with percentage labels

### Optional Enhancements (Implemented)
- 🌙 **Dark Mode** — Full dark theme with smooth transition, persisted preference
- 💾 **Data Persistence** — All state saved to localStorage via Zustand persist middleware
- 📤 **Export** — Download filtered transactions as CSV or JSON
- 🎭 **Animations** — Card entrance stagger, modal transitions, hover micro-interactions
- 📱 **Mobile Navigation** — Bottom tab bar with floating action button
- 🔄 **State Reset** — Reset to default mock data

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev) | UI library |
| [Vite 8](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Zustand](https://zustand.docs.pmnd.rs) | State management (with `persist` middleware) |
| [Recharts](https://recharts.org) | Charts (Bar, Pie, Area) |
| [shadcn/ui](https://ui.shadcn.com) | Calendar & Popover components |
| [Lucide React](https://lucide.dev) | Icon library |
| [date-fns](https://date-fns.org) | Date formatting |
| [Geist Font](https://vercel.com/font) | Typography |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── BalanceTrendChart.jsx    # Time-series bar chart
│   ├── ExportButton.jsx         # CSV/JSON export dropdown
│   ├── Header.jsx               # Top bar: search, role switch, dark mode
│   ├── InsightsPage.jsx         # Full insights with 6 analysis panels
│   ├── MobileNav.jsx            # Bottom tab bar for mobile
│   ├── PortfolioCards.jsx       # Summary stat cards
│   ├── Sidebar.jsx              # Desktop navigation sidebar
│   ├── SpendingBreakdown.jsx    # Donut chart + legend
│   ├── TransactionModal.jsx     # Add/Edit transaction form
│   ├── TransactionsPage.jsx     # Transaction list + filters + RBAC
│   └── ui/                      # shadcn/ui primitives
│       ├── button.jsx
│       ├── calendar.jsx
│       └── popover.jsx
├── data/
│   └── mockData.js              # 30+ realistic transactions + chart data
├── store/
│   └── useStore.js              # Zustand store (state, actions, selectors)
├── lib/
│   └── utils.js                 # Utility functions
├── App.jsx                      # Root layout + page routing
├── main.jsx                     # Entry point
└── index.css                    # Global styles, animations, dark mode vars
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Setup

```bash
# Clone the repository
git clone https://github.com/aryan-marthak/Finance-Dashboard.git
cd Finance-Dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Architecture

### State Management (Zustand)

All application state is centralized in a single Zustand store (`src/store/useStore.js`):

```
┌──────────────────────────────────┐
│         Zustand Store            │
├──────────────────────────────────┤
│  State:                          │
│  ├── transactions[]              │
│  ├── categories[]                │
│  ├── role: "admin" | "viewer"    │
│  └── theme: "light" | "dark"    │
├──────────────────────────────────┤
│  Actions:                        │
│  ├── addTransaction()            │
│  ├── editTransaction()           │
│  ├── deleteTransaction()         │
│  ├── setRole()                   │
│  ├── toggleTheme()               │
│  └── resetData()                 │
├──────────────────────────────────┤
│  Selectors (derived):            │
│  ├── useStats()                  │
│  ├── useSpendingData()           │
│  ├── useRole()                   │
│  └── useTheme()                  │
├──────────────────────────────────┤
│  Middleware:                     │
│  └── persist → localStorage     │
└──────────────────────────────────┘
```

### Role-Based Access Control

| Capability | Admin | Viewer |
|---|:---:|:---:|
| View dashboard & charts | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| View insights | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Edit transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Export data | ✅ | ✅ |
| Toggle dark mode | ✅ | ✅ |

---

## 🎨 Design Decisions

1. **Zustand over Context**: Chosen for minimal boilerplate, built-in `persist` middleware, and selector-based re-render optimization
2. **Mobile-first responsive**: Bottom tab navigation on mobile, sidebar on desktop, card layout vs table for transactions
3. **Dark mode via CSS class**: `dark` class on root element toggles all CSS variables, persisted in store
4. **Derived state via selectors**: Stats and spending data are computed on-the-fly using Zustand selectors, avoiding stale state
5. **Client-side export**: Blob + createObjectURL approach for zero-dependency CSV/JSON downloads

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| Mobile (< 768px) | Bottom tab nav, card-based transactions, stacked grids |
| Tablet (768–1024px) | Sidebar + adjusted grid columns |
| Desktop (> 1024px) | Full sidebar, table view, 4-column stat cards |

---

## 🧪 Edge Cases Handled

- Empty transaction list → friendly illustration + CTA
- No matching filters → "No results found" with suggestion
- Zero spending data → dedicated empty state in donut chart
- Date parsing for various formats
- Custom categories persist across sessions
- Safe area insets for mobile devices (notched phones)
