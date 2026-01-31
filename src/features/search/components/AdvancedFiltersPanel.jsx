import { useContext, useEffect } from 'react'
import SearchContext from '../../../state/search/SearchContext'
import UserPreferencesContext from '../../../state/preferences/UserPreferencesContext'
import Chip from '../../../components/ui/Chip'

const amenityOptions = [
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'workspace', label: 'Workspace' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'washer', label: 'Washer' },
  { key: 'aircon', label: 'Air conditioning' },
  { key: 'pool', label: 'Pool' },
  { key: 'elevator', label: 'Elevator' },
  { key: 'gym', label: 'Gym' },
  { key: 'balcony', label: 'Balcony' },
]

const stayTypeOptions = [
  { value: 'any', label: 'Any' },
  { value: 'entire_place', label: 'Entire place' },
  { value: 'private_room', label: 'Private room' },
  { value: 'shared_room', label: 'Shared room' },
]

const defaultFilters = {
  mood: null,
  priceMin: 0,
  priceMax: 1000,
  ratingMin: 0,
  stayType: 'any',
  amenities: [],
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export default function AdvancedFiltersPanel() {
  const searchState = useContext(SearchContext)
  const prefsState = useContext(UserPreferencesContext)

  const filters = searchState?.filters

  const selectedAmenities = filters?.amenities || []

  const priceMin = filters?.priceMin ?? 0
  const priceMax = filters?.priceMax ?? 1000

  const ratingMin = filters?.ratingMin ?? 0

  const stayTypeValue = filters?.stayType || 'any'

  useEffect(() => {
    if (!searchState || !prefsState) return

    const isAtDefaults = Object.entries(defaultFilters).every(
      ([key, defaultValue]) => searchState.filters[key] === defaultValue
    )
    if (!isAtDefaults) return

    const prefs = prefsState.preferences
    const updates = {}

    if (prefs.defaultPriceMin !== undefined && prefs.defaultPriceMin !== 0) {
      updates.priceMin = prefs.defaultPriceMin
    }
    if (prefs.defaultPriceMax !== undefined && prefs.defaultPriceMax !== 1000) {
      updates.priceMax = prefs.defaultPriceMax
    }
    if (prefs.preferredAmenities?.length) {
      updates.amenities = [...prefs.preferredAmenities]
    }

    if (Object.keys(updates).length > 0) {
      searchState.setFilters(updates)
    }
  }, [searchState, prefsState])

  const summaryLabel = (() => {
    const parts = []
    if (ratingMin > 0) parts.push(`${ratingMin}+ rating`)
    if (selectedAmenities.length > 0) parts.push(`${selectedAmenities.length} amenities`)
    if (stayTypeValue !== 'any') parts.push(stayTypeOptions.find((option) => option.value === stayTypeValue)?.label)
    return parts.length > 0 ? parts.join(' • ') : 'Refine results with advanced filters.'
  })()

  if (!searchState) return null

  function handleAmenityToggle(amenityKey) {
    const isSelected = selectedAmenities.includes(amenityKey)
    const nextAmenities = isSelected
      ? selectedAmenities.filter((amenity) => amenity !== amenityKey)
      : [...selectedAmenities, amenityKey]

    searchState.setFilters({ amenities: nextAmenities })
  }

  function handleStayTypeChange(event) {
    searchState.setFilters({ stayType: event.target.value })
  }

  function handleRatingChange(event) {
    const nextValue = clampNumber(Number(event.target.value), 0, 5)
    searchState.setFilters({ ratingMin: nextValue })
  }

  function handlePriceMinChange(event) {
    const nextValue = clampNumber(Number(event.target.value), 0, priceMax)
    searchState.setFilters({ priceMin: nextValue })
  }

  function handlePriceMaxChange(event) {
    const nextValue = clampNumber(Number(event.target.value), priceMin, 100000)
    searchState.setFilters({ priceMax: nextValue })
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Filters</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{summaryLabel}</p>
        </div>
        <button
          type="button"
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          onClick={searchState.resetFilters}
        >
          Reset
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-900 dark:bg-slate-900/40">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Price range</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300">
              Min
              <input
                type="number"
                value={priceMin}
                onChange={handlePriceMinChange}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300">
              Max
              <input
                type="number"
                value={priceMax}
                onChange={handlePriceMaxChange}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-900 dark:bg-slate-900/40">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Stay type</p>
          <select
            value={stayTypeValue}
            onChange={handleStayTypeChange}
            className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          >
            {stayTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-900 dark:bg-slate-900/40">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Minimum rating</p>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={ratingMin}
            onChange={handleRatingChange}
            className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none focus:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Amenities</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {amenityOptions.map((amenity) => (
            <Chip
              key={amenity.key}
              label={amenity.label}
              isSelected={selectedAmenities.includes(amenity.key)}
              onClick={() => handleAmenityToggle(amenity.key)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
