import { Moon, Sun } from 'lucide-react'

const TECH_STACK = ['React 18', 'Vite 5', 'Tailwind CSS 3', 'Recharts', 'lucide-react']

function AppearanceCard({ darkMode, onToggleDarkMode }) {
  const optionClass = (selected) =>
    `flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
      selected
        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/30 dark:border-indigo-400 dark:bg-indigo-500/15 dark:text-indigo-300'
        : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
    }`

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:shadow-card-dark">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Erscheinungsbild</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Wählen Sie das Design der Oberfläche. Die Einstellung wird im Browser gespeichert.
      </p>
      <div className="mt-4 grid max-w-sm grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => darkMode && onToggleDarkMode()}
          aria-pressed={!darkMode}
          className={optionClass(!darkMode)}
        >
          <Sun className="h-4 w-4" aria-hidden="true" />
          Hell
        </button>
        <button
          type="button"
          onClick={() => !darkMode && onToggleDarkMode()}
          aria-pressed={darkMode}
          className={optionClass(darkMode)}
        >
          <Moon className="h-4 w-4" aria-hidden="true" />
          Dunkel
        </button>
      </div>
    </section>
  )
}

function AboutCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:shadow-card-dark">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Über das Projekt</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        MetricHub ist ein Analytics-Dashboard mit KPI-Karten, Diagrammen und einer filterbaren
        Bestelltabelle. Es demonstriert eine modulare Komponentenarchitektur, Custom Hooks,
        responsives Design sowie ein umschaltbares Hell-/Dunkel-Design.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Verwendete Technologien">
        {TECH_STACK.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
          >
            {tech}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Hinweis: Alle angezeigten Daten sind lokal erzeugte Demo-Daten. Es wird keine Verbindung zu
        einem Backend benötigt.
      </p>
    </section>
  )
}

function AccountCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 dark:shadow-card-dark">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Konto</h2>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
          NH
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">Nawar Hamour</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Demo-Konto (Administratorin)</p>
        </div>
      </div>
    </section>
  )
}

export default function SettingsView({ darkMode, onToggleDarkMode }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <AppearanceCard darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} />
      <AboutCard />
      <AccountCard />
    </div>
  )
}
