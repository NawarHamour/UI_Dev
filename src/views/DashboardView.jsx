import { ArrowRight, Euro, MousePointerClick, ShoppingCart, UserPlus } from 'lucide-react'
import KpiCard from '../components/dashboard/KpiCard.jsx'
import ChartCard from '../components/dashboard/ChartCard.jsx'
import RevenueChart from '../components/dashboard/RevenueChart.jsx'
import CategoryChart from '../components/dashboard/CategoryChart.jsx'
import TrafficChart from '../components/dashboard/TrafficChart.jsx'
import StatusBadge from '../components/orders/StatusBadge.jsx'
import { kpis } from '../data/metrics.js'
import { orders } from '../data/orders.js'
import { formatCurrency, formatDate, formatNumber, formatPercent } from '../utils/format.js'

const KPI_ICONS = {
  revenue: Euro,
  orders: ShoppingCart,
  newCustomers: UserPlus,
  conversion: MousePointerClick,
}

function formatKpiValue(kpi) {
  if (kpi.format === 'currency') return formatCurrency(kpi.value, { compact: true })
  if (kpi.format === 'percent') return formatPercent(kpi.value)
  return formatNumber(kpi.value)
}

export default function DashboardView({ onNavigate }) {
  const latestOrders = orders.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Kennzahlen">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={formatKpiValue(kpi)}
            change={kpi.change}
            accent={kpi.accent}
            icon={KPI_ICONS[kpi.id]}
          />
        ))}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          className="lg:col-span-2"
          title="Umsatzverlauf"
          subtitle="Monatlicher Umsatz 2026 (Demo-Daten)"
        >
          <RevenueChart />
        </ChartCard>
        <ChartCard title="Verkäufe nach Kategorie" subtitle="Verkaufte Einheiten nach Produktkategorie">
          <CategoryChart />
        </ChartCard>
        <ChartCard title="Besucherquellen" subtitle="Anteil am Gesamtraffik">
          <TrafficChart />
        </ChartCard>
      </section>

      {/* Latest orders */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900 dark:shadow-card-dark">
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Neueste Bestellungen
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Die letzten fünf eingegangenen Bestellungen
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate?.('orders')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Alle ansehen
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th scope="col" className="px-5 py-3">Bestellnr.</th>
                <th scope="col" className="px-5 py-3">Kunde</th>
                <th scope="col" className="hidden px-5 py-3 sm:table-cell">Produkt</th>
                <th scope="col" className="hidden px-5 py-3 md:table-cell">Datum</th>
                <th scope="col" className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t border-slate-100 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  <td className="px-5 py-3 font-medium text-slate-900 dark:text-white">
                    #{order.id}
                  </td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{order.customer}</td>
                  <td className="hidden px-5 py-3 text-slate-600 sm:table-cell dark:text-slate-300">
                    {order.product}
                  </td>
                  <td className="hidden whitespace-nowrap px-5 py-3 text-slate-600 md:table-cell dark:text-slate-300">
                    {formatDate(order.date)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
