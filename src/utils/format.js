/**
 * Central number and date formatting helpers (German locale).
 * Using Intl avoids hand-rolled formatting logic and keeps output consistent.
 */

const currency = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
})

const currencyCompact = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const number = new Intl.NumberFormat('de-DE')

const dayMonthYear = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

export function formatCurrency(value, { compact = false } = {}) {
  return compact ? currencyCompact.format(value) : currency.format(value)
}

export function formatNumber(value) {
  return number.format(value)
}

export function formatDate(isoDate) {
  return dayMonthYear.format(new Date(isoDate))
}

/** Formats a change value like 12.4 as "+12,4 %" (sign included). */
export function formatChange(value) {
  const sign = value > 0 ? '+' : value < 0 ? '−' : ''
  return `${sign}${number.format(Math.abs(value))} %`
}

/** Formats a share value like 3.8 as "3,8 %". */
export function formatPercent(value) {
  return `${number.format(value)} %`
}
