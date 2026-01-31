import { useMemo, useState } from 'react'
import { formatCurrency } from '../../../lib/format'

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <span className="font-semibold text-slate-900 dark:text-white">{value}</span>
    </div>
  )
}

export default function PriceBreakdown({ breakdown }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const formatted = useMemo(() => {
    if (!breakdown) return null

    return {
      basePrice: formatCurrency(breakdown.basePrice, breakdown.currency),
      cleaningFee: formatCurrency(breakdown.cleaningFee, breakdown.currency),
      serviceFee: formatCurrency(breakdown.serviceFee, breakdown.currency),
      taxes: formatCurrency(breakdown.taxes, breakdown.currency),
      total: formatCurrency(breakdown.total, breakdown.currency),
    }
  }, [breakdown])

  if (!formatted) return null

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Transparent pricing</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">See how the total is calculated.</p>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded((value) => !value)}
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
        >
          {isExpanded ? 'Hide' : 'Breakdown'}
        </button>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">Total</p>
          <p className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{formatted.total}</p>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Based on {breakdown.nights} nights at {formatCurrency(breakdown.nightly, breakdown.currency)}.
        </p>
      </div>

      <div
        className={[
          'grid overflow-hidden transition-all duration-300',
          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        ].join(' ')}
      >
        <div className="min-h-0">
          <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-slate-50 p-3 dark:bg-slate-900/40">
            <Row label="Nightly" value={formatted.basePrice} />
            <Row label="Cleaning fee" value={formatted.cleaningFee} />
            <Row label="Service fee" value={formatted.serviceFee} />
            <Row label="Taxes" value={formatted.taxes} />
          </div>
        </div>
      </div>
    </div>
  )
}
