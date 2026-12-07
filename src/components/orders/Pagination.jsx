import { ChevronLeft, ChevronRight } from 'lucide-react'

/** Builds the visible page numbers, using ellipses for large ranges. */
function getPageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages = [1]
  if (current > 3) pages.push('…')
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p += 1) {
    pages.push(p)
  }
  if (current < total - 2) pages.push('…')
  pages.push(total)
  return pages
}

export default function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) return null

  const prev = () => onPageChange(Math.max(1, page - 1))
  const next = () => onPageChange(Math.min(pageCount, page + 1))

  return (
    <nav className="flex items-center gap-1" aria-label="Blättern">
      <button
        type="button"
        onClick={prev}
        disabled={page === 1}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Vorherige Seite"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {getPageList(page, pageCount).map((item, index) =>
        item === '…' ? (
          <span
            key={`ellipsis-${index}`}
            className="px-1.5 text-sm text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className={`min-w-8 rounded-lg px-2 py-1.5 text-sm font-medium ${
              item === page
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={next}
        disabled={page === pageCount}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Nächste Seite"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
