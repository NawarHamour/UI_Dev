import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { trafficSources } from '../../data/metrics.js'
import { formatPercent } from '../../utils/format.js'

const COLORS = ['#4f46e5', '#10b981', '#8b5cf6', '#f59e0b']

function TrafficTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const entry = payload[0]
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card dark:border-slate-700 dark:bg-slate-800 dark:shadow-card-dark">
      <p className="font-medium text-slate-900 dark:text-white">{entry.name}</p>
      <p className="text-slate-500 dark:text-slate-300">{formatPercent(entry.value)}</p>
    </div>
  )
}

export default function TrafficChart() {
  return (
    <div className="flex flex-col gap-3">
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<TrafficTooltip />} />
            <Pie
              data={trafficSources}
              dataKey="value"
              nameKey="name"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={3}
              strokeWidth={0}
            >
              {trafficSources.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom legend with percentages */}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
        {trafficSources.map((entry, index) => (
          <li key={entry.name} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate text-slate-600 dark:text-slate-300">
              {entry.name}
            </span>
            <span className="font-medium text-slate-900 dark:text-white">
              {formatPercent(entry.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
