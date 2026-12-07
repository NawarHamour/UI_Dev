import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, ChevronsUpDown, Search } from 'lucide-react'
import { orderStatuses, orders } from '../data/orders.js'
import StatusBadge from '../components/orders/StatusBadge.jsx'
import Pagination from '../components/orders/Pagination.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import { formatCurrency, formatDate, formatNumber } from '../utils/format.js'

const PAGE_SIZE = 8

const COLUMNS = [
  { key: 'id', label: 'Bestellnr.', numeric: true },
  { key: 'date', label: 'Datum' },
  { key: 'customer', label: 'Kunde' },
  { key: 'product', label: 'Produkt' },
  { key: 'category', label: 'Kategorie' },
  { key: 'amount', label: 'Betrag', numeric: true },
  { key: 'status', label: 'Status' },
]

// Sensible default direction per column (numbers newest/highest first, text A-Z).
const DEFAULT_DIRECTIONS = {
  id: 'asc',
  date: 'desc',
  customer: 'asc',
  product: 'asc',
  category: 'asc',
  amount: 'desc',
  status: 'asc',
}

function compareOrders(a, b, key) {
  const va = a[key]
  const vb = b[key]
  if (typeof va === 'number' && typeof vb === 'number') return va - vb
  return String(va).localeCompare(String(vb), 'de')
}

export default function OrdersView() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('Alle')
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' })
  const [page, setPage] = useState(1)

  // Back to page 1 whenever the filters change.
  useEffect(() => {
    setPage(1)
  }, [query, statusFilter])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let result = orders

    if (q) {
      result = result.filter(
        (order) =>
          String(order.id).includes(q) ||
          order.customer.toLowerCase().includes(q) ||
          order.product.toLowerCase().includes(q),
      )
    }
    if (statusFilter !== 'Alle') {
      result = result.filter((order) => order.status === statusFilter)
    }

    const sorted = [...result].sort((a, b) => {
      const cmp = compareOrders(a, b, sort.key)
      return sort.direction === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [query, statusFilter, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE)

  const handleSort = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: DEFAULT_DIRECTIONS[key] ?? 'asc' },
    )
  }

  const resetFilters = () => {
    setQuery('')
    setStatusFilter('Alle')
  }

  const rangeText =
    filtered.length === 0
      ? '0'
      : `${formatNumber(startIndex + 1)}–${formatNumber(startIndex + visible.length)}`

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900 dark:shadow-card-dark">
      {/* Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Kunde, Produkt oder Bestellnr. suchen"
            aria-label="Bestellungen durchsuchen"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="status-filter" className="text-sm text-slate-500 dark:text-slate-400">
            Status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="Alle">Alle Status</option>
            {orderStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left dark:border-slate-800">
              {COLUMNS.map((column) => {
                const active = sort.key === column.key
                const SortIcon = !active
                  ? ChevronsUpDown
                  : sort.direction === 'asc'
                    ? ChevronUp
                    : ChevronDown
                return (
                  <th
                    key={column.key}
                    scope="col"
                    className={`px-4 py-3 ${column.numeric ? 'text-right' : 'text-left'}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(column.key)}
                      className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
                        active
                          ? 'text-indigo-600 dark:text-indigo-300'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      } ${column.numeric ? 'flex-row-reverse' : ''}`}
                      aria-label={`Nach ${column.label} sortieren`}
                    >
                      {column.label}
                      <SortIcon
                        className={`h-3.5 w-3.5 ${active ? '' : 'opacity-40'}`}
                        aria-hidden="true"
                      />
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((order) => (
              <tr
                key={order.id}
                className="border-t border-slate-100 first:border-t-0 hover:bg-slate-50 dark:border-slate-800 dark:first:border-t-0 dark:hover:bg-slate-800/50"
              >
                <td className="px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                  #{order.id}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                  {formatDate(order.date)}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{order.customer}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{order.product}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{order.category}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-slate-900 dark:text-white">
                  {formatCurrency(order.amount)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visible.length === 0 && (
          <EmptyState
            title="Keine Bestellungen gefunden"
            description="Passen Sie die Suche oder den Statusfilter an."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Filter zurücksetzen
              </button>
            }
          />
        )}
      </div>

      {/* Footer: result count + pagination */}
      <div className="flex flex-col gap-3 border-t border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Zeige <span className="font-medium text-slate-700 dark:text-slate-200">{rangeText}</span>{' '}
          von {formatNumber(filtered.length)} Bestellungen
        </p>
        <Pagination page={safePage} pageCount={pageCount} onPageChange={setPage} />
      </div>
    </div>
  )
}
