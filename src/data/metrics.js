/**
 * Demo metrics for the dashboard.
 * KPI totals are derived from the monthly data so all numbers stay consistent.
 */

export const monthlyRevenue = [
  { month: 'Jan', umsatz: 8900, bestellungen: 118 },
  { month: 'Feb', umsatz: 9300, bestellungen: 124 },
  { month: 'Mär', umsatz: 10400, bestellungen: 136 },
  { month: 'Apr', umsatz: 9800, bestellungen: 129 },
  { month: 'Mai', umsatz: 11200, bestellungen: 145 },
  { month: 'Jun', umsatz: 10600, bestellungen: 139 },
  { month: 'Jul', umsatz: 11800, bestellungen: 152 },
  { month: 'Aug', umsatz: 12400, bestellungen: 161 },
  { month: 'Sep', umsatz: 11900, bestellungen: 155 },
  { month: 'Okt', umsatz: 13100, bestellungen: 168 },
  { month: 'Nov', umsatz: 14200, bestellungen: 181 },
  { month: 'Dez', umsatz: 15700, bestellungen: 194 },
]

export const salesByCategory = [
  { name: 'Elektronik', value: 412 },
  { name: 'Haushalt', value: 286 },
  { name: 'Mode', value: 348 },
  { name: 'Sport', value: 195 },
  { name: 'Bücher', value: 161 },
]

export const trafficSources = [
  { name: 'Suchmaschine', value: 46 },
  { name: 'Direkt', value: 28 },
  { name: 'Social Media', value: 16 },
  { name: 'E-Mail', value: 10 },
]

// Aggregated KPI data – calculated from the monthly series above.
export const kpis = [
  {
    id: 'revenue',
    label: 'Gesamtumsatz',
    value: monthlyRevenue.reduce((sum, m) => sum + m.umsatz, 0),
    format: 'currency',
    change: 12.4,
    accent: 'indigo',
  },
  {
    id: 'orders',
    label: 'Bestellungen',
    value: monthlyRevenue.reduce((sum, m) => sum + m.bestellungen, 0),
    format: 'number',
    change: 8.1,
    accent: 'emerald',
  },
  {
    id: 'newCustomers',
    label: 'Neukunden',
    value: 346,
    format: 'number',
    change: 23.7,
    accent: 'violet',
  },
  {
    id: 'conversion',
    label: 'Conversion-Rate',
    value: 3.8,
    format: 'percent',
    change: -0.4,
    accent: 'amber',
  },
]
