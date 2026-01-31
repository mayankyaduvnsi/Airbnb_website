import { useMemo } from 'react'
import { buildMapPins } from '../utils/mapPins'
import { formatCurrency } from '../../../lib/format'

export default function MapPanel({ properties, isLoading, activePropertyId, setActivePropertyId }) {
  const pins = useMemo(() => buildMapPins(properties || []), [properties])

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Map</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Hover a card or a pin to preview.</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          Demo
        </span>
      </div>

      <div className="relative mt-4 h-[420px] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="absolute inset-0 opacity-50 mix-blend-multiply dark:mix-blend-screen">
          <div className="absolute left-8 top-10 h-24 w-24 rounded-full bg-rose-300 blur-3xl dark:bg-rose-700" />
          <div className="absolute right-10 top-24 h-24 w-24 rounded-full bg-indigo-300 blur-3xl dark:bg-indigo-700" />
          <div className="absolute bottom-10 left-1/3 h-24 w-24 rounded-full bg-emerald-300 blur-3xl dark:bg-emerald-700" />
        </div>

        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-600 dark:text-slate-300">
            Loading map…
          </div>
        ) : null}

        {pins.map((pin) => {
          const isActive = pin.propertyId === activePropertyId
          const priceLabel = pin.currency ? formatCurrency(pin.priceLabel, pin.currency) : pin.priceLabel

          return (
            <button
              key={pin.propertyId}
              type="button"
              className={[
                'absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition',
                'focus:outline-none focus:ring-2 focus:ring-rose-500/40',
                isActive
                  ? 'bg-rose-600 text-white shadow-soft'
                  : 'bg-white text-slate-900 hover:bg-slate-50 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900',
              ].join(' ')}
              style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
              onMouseEnter={() => setActivePropertyId(pin.propertyId)}
              onMouseLeave={() => setActivePropertyId(null)}
            >
              {priceLabel}
            </button>
          )
        })}
      </div>
    </div>
  )
}
