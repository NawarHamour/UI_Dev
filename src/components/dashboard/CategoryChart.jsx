import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { salesByCategory } from '../../data/metrics.js'
import { formatNumber } from '../../utils/format.js'

function CategoryTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card dark:border-slate-700 dark:bg-slate-800 dark:shadow-card-dark">
      <p className="font-medium text-slate-900 dark:text-white">{label}</p>
      <p className="text-indigo-600 dark:text-indigo-300">
        {formatNumber(payload[0].value)} Einheiten
      </p>
    </div>
  )
}

export default function CategoryChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={salesByCategory} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12 }}
            interval={0}
            className="text-slate-500"
          />
          <YAxis tickLine={false} axisLine={false} width={40} tick={{ fontSize: 12 }} className="text-slate-500" />
          <Tooltip content={<CategoryTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }} />
          <Bar dataKey="value" name="Verkäufe" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
