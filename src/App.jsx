import { useState } from 'react'
import useStore, { useRole, useTheme, useStats, useSpendingData } from './store/useStore'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import PortfolioCards from './components/PortfolioCards'
import BalanceTrendChart from './components/BalanceTrendChart'
import SpendingBreakdown from './components/SpendingBreakdown'
import TransactionModal from './components/TransactionModal'
import TransactionsPage from './components/TransactionsPage'
import InsightsPage from './components/InsightsPage'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTxn, setEditingTxn] = useState(null)

  const theme = useTheme()
  const role = useRole()
  const stats = useStats()
  const spendingData = useSpendingData()
  const addTransaction = useStore((s) => s.addTransaction)
  const editTransaction = useStore((s) => s.editTransaction)

  function handleAddTransaction(txn) {
    addTransaction(txn)
  }

  function handleEditTransaction(txn) {
    editTransaction(editingTxn.id, txn)
    setEditingTxn(null)
  }

  function openEditModal(txn) {
    setEditingTxn(txn)
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
    setEditingTxn(null)
  }

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <div className="flex flex-col h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
        <Header />
        <div className="flex flex-1 min-h-0">
          <Sidebar
            onNewTransaction={() => setIsModalOpen(true)}
            activePage={activePage}
            onNavigate={setActivePage}
          />

          {/* Page Content with transition */}
          <div className="flex-1 min-w-0 animate-fade-in" key={activePage}>
            {activePage === 'Dashboard' && (
              <main className="flex-1 p-3 md:p-4 pb-20 md:pb-4 flex flex-col overflow-y-auto overflow-x-hidden h-full">
                <div>
                  <h1 className="text-xl font-bold text-slate-800 dark:text-white">Portfolio Overview</h1>
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-0.5">
                    Welcome back, your finance tracker is updated as of today.
                  </p>
                </div>
                <div className="mt-3 mb-3">
                  <PortfolioCards stats={stats} />
                </div>
                <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <BalanceTrendChart />
                  <SpendingBreakdown data={spendingData} />
                </div>
              </main>
            )}

            {activePage === 'Transactions' && (
              <TransactionsPage
                onNewTransaction={() => setIsModalOpen(true)}
                onEditTransaction={openEditModal}
              />
            )}

            {activePage === 'Insights' && <InsightsPage />}
          </div>
        </div>

        {/* Mobile Bottom Nav */}
        <MobileNav
          activePage={activePage}
          onNavigate={setActivePage}
          onNewTransaction={() => setIsModalOpen(true)}
        />

        <TransactionModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSubmit={editingTxn ? handleEditTransaction : handleAddTransaction}
          editingTransaction={editingTxn}
        />
      </div>
    </div>
  )
}

export default App
