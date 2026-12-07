import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label={darkMode ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln'}
      title={darkMode ? 'Helles Design' : 'Dunkles Design'}
    >
      {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
