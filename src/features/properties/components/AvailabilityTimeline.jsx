import { useMemo } from 'react'
import { addDays, formatShortDate, toISODate } from '../../../lib/dates'

function hashString(value) {
  let hash = 0
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index)
    hash |= 0
  }
  return Math.abs(hash)
}

function buildAvailability({ propertyId, daysCount }) {
  const seed = hashString(propertyId)
  const today = new Date()

  return Array.from({ length: daysCount }).map((_, index) => {
    const isoDate = toISODate(addDays(today, index))

    const isBlocked = (seed + index * 13) % 11 === 0 || (seed + index * 7) % 17 === 0

    return {
      isoDate,
      isAvailable: !isBlocked,
    }
  })
}

function DayButton({ label, isAvailable, isSelected, isInRange, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isAvailable}
      className={[
        'flex h-12 w-[78px] flex-col items-start justify-center rounded-2xl border px-2 text-left text-xs transition',
        isAvailable
          ? 'border-slate-200 bg-white hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900'
          : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-900 dark:bg-slate-900/40 dark:text-slate-500',
        isInRange ? 'border-rose-200 bg-rose-50 dark:border-rose-900/50 dark:bg-rose-950/30' : '',
        isSelected ? 'border-rose-300 bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60' : '',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function AvailabilityTimeline({ propertyId, selectedStart, selectedEnd, onChange }) {
  const days = useMemo(() => buildAvailability({ propertyId, daysCount: 30 }), [propertyId])

  function handleSelect(isoDate) {
    if (!selectedStart || (selectedStart && selectedEnd)) {
      onChange?.({ start: isoDate, end: null })
      return
    }

    if (isoDate <= selectedStart) {
      onChange?.({ start: isoDate, end: null })
      return
    }

    const rangeDates = days.filter((day) => day.isoDate >= selectedStart && day.isoDate < isoDate)
    const isRangeAvailable = rangeDates.every((day) => day.isAvailable)

    if (!isRangeAvailable) {
      onChange?.({ start: isoDate, end: null })
      return
    }

    onChange?.({ start: selectedStart, end: isoDate })
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <p className="text-sm font-semibold text-slate-900 dark:text-white">Availability timeline</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Select check-in and check-out from the next 30 days.</p>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
        {days.map((day) => {
          const isSelected = day.isoDate === selectedStart || day.isoDate === selectedEnd
          const isInRange = selectedStart && selectedEnd && day.isoDate > selectedStart && day.isoDate < selectedEnd

          return (
            <DayButton
              key={day.isoDate}
              label={formatShortDate(day.isoDate)}
              isAvailable={day.isAvailable}
              isSelected={Boolean(isSelected)}
              isInRange={Boolean(isInRange)}
              onClick={() => handleSelect(day.isoDate)}
            />
          )
        })}
      </div>

      <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-900/40 dark:text-slate-300">
        <p>
          Check-in: <span className="font-semibold text-slate-900 dark:text-white">{selectedStart || '—'}</span>
        </p>
        <p className="mt-1">
          Check-out: <span className="font-semibold text-slate-900 dark:text-white">{selectedEnd || '—'}</span>
        </p>
      </div>
    </div>
  )
}
