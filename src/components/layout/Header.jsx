import { Menu } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'

export default function Header({ title, subtitle, darkMode, onToggleDarkMode, onOpenSidebar }) {
  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3.5 md:px-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Mobile: open sidebar drawer */}
      <button
        type="button"
        onClick={onOpenSidebar}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Seitenleiste öffnen"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-slate-900 dark:text-white">{title}</h1>
        <p className="hidden truncate text-sm text-slate-500 sm:block dark:text-slate-400">
          {subtitle}
        </p>
      </div>

      <ThemeToggle darkMode={darkMode} onToggle={onToggleDarkMode} />
    </header>
  )
}
