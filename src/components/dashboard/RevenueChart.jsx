import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { monthlyRevenue } from '../../data/metrics.js'
import { formatCurrency } from '../../utils/format.js'

function RevenueTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-card dark:border-slate-700 dark:bg-slate-800 dark:shadow-card-dark">
      <p className="font-medium text-slate-900 dark:text-white">{label}</p>
      <p className="text-indigo-600 dark:text-indigo-300">
        {formatCurrency(payload[0].value)} Umsatz
      </p>
    </div>
  )
}

export default function RevenueChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={monthlyRevenue} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12 }}
            className="text-slate-500"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={64}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => formatCurrency(value, { compact: true })}
            className="text-slate-500"
          />
          <Tooltip content={<RevenueTooltip />} cursor={{ stroke: '#6366f1', strokeDasharray: '4 4' }} />
          <Area
            type="monotone"
            dataKey="umsatz"
            name="Umsatz"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#revenueFill)"
            activeDot={{ r: 5, strokeWidth: 2, stroke: '#ffffff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
