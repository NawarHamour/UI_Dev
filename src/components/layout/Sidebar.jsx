import { LayoutDashboard, ShoppingCart, Settings, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Übersicht', icon: LayoutDashboard },
  { id: 'orders', label: 'Bestellungen', icon: ShoppingCart },
  { id: 'settings', label: 'Einstellungen', icon: Settings },
]

export default function Sidebar({ currentView, onNavigate, open, onClose }) {
  return (
    <>
      {/* Backdrop for mobile: clicking it closes the drawer */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 transform flex-col border-r border-slate-200 bg-white transition-transform duration-200 md:static md:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Hauptnavigation"
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-4 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
            <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
              <rect x="7" y="16" width="4" height="9" rx="1.5" fill="#c7d2fe" />
              <rect x="14" y="8" width="4" height="17" rx="1.5" fill="#ffffff" />
              <rect x="21" y="12" width="4" height="13" rx="1.5" fill="#a5b4fc" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-slate-900 dark:text-white">
              MetricHub
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              Analytics-Dashboard
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Seitenleiste schließen"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = currentView === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'text-indigo-600 dark:text-indigo-300' : ''}`} />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* User card */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              NH
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                Nawar Hamour
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                Demo-Konto (Admin)
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
