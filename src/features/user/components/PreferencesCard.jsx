import { useContext } from 'react'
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

const moodOptions = [
  { key: 'work', label: 'Work' },
  { key: 'family', label: 'Family' },
  { key: 'couple', label: 'Couple' },
  { key: 'solo', label: 'Solo' },
]

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export default function PreferencesCard() {
  const prefsState = useContext(UserPreferencesContext)

  if (!prefsState) return null

  const { preferences, updatePreference } = prefsState

  const selectedAmenities = preferences.preferredAmenities || []
  const defaultMood = preferences.defaultMood || null
  const priceMin = preferences.defaultPriceMin ?? 0
  const priceMax = preferences.defaultPriceMax ?? 1000

  function handleAmenityToggle(amenityKey) {
    const isSelected = selectedAmenities.includes(amenityKey)
    const nextAmenities = isSelected
      ? selectedAmenities.filter((amenity) => amenity !== amenityKey)
      : [...selectedAmenities, amenityKey]

    updatePreference('preferredAmenities', nextAmenities)
  }

  function handleMoodSelect(moodKey) {
    updatePreference('defaultMood', moodKey === defaultMood ? null : moodKey)
  }

  function handlePriceMinChange(event) {
    const nextValue = clampNumber(Number(event.target.value), 0, priceMax)
    updatePreference('defaultPriceMin', nextValue)
  }

  function handlePriceMaxChange(event) {
    const nextValue = clampNumber(Number(event.target.value), priceMin, 100000)
    updatePreference('defaultPriceMax', nextValue)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Search preferences</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            These defaults apply when you open Search.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-900 dark:bg-slate-900/40">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Default price range</p>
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
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Default mood</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {moodOptions.map((mood) => (
              <Chip
                key={mood.key}
                label={mood.label}
                isSelected={defaultMood === mood.key}
                onClick={() => handleMoodSelect(mood.key)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Preferred amenities</p>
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
