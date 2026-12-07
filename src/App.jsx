import { useEffect, useState } from 'react'
import Sidebar from './components/layout/Sidebar.jsx'
import Header from './components/layout/Header.jsx'
import DashboardView from './views/DashboardView.jsx'
import OrdersView from './views/OrdersView.jsx'
import SettingsView from './views/SettingsView.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'

const VIEW_TITLES = {
  dashboard: { title: 'Übersicht', subtitle: 'Kennzahlen und Trends auf einen Blick' },
  orders: { title: 'Bestellungen', subtitle: 'Alle Bestellungen durchsuchen und verwalten' },
  settings: { title: 'Einstellungen', subtitle: 'Darstellung und Projektinformationen' },
}

export default function App() {
  const [view, setView] = useState('dashboard')
  const [darkMode, setDarkMode] = useLocalStorage('metrichub:dark-mode', false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Toggle the Tailwind "dark" class on the root element (class strategy).
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const handleNavigate = (nextView) => {
    setView(nextView)
    setSidebarOpen(false) // Close the mobile drawer after navigation
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        currentView={view}
        onNavigate={handleNavigate}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={VIEW_TITLES[view].title}
          subtitle={VIEW_TITLES[view].subtitle}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {view === 'dashboard' && <DashboardView onNavigate={handleNavigate} />}
          {view === 'orders' && <OrdersView />}
          {view === 'settings' && (
            <SettingsView darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />
          )}
        </main>
      </div>
    </div>
  )
}
