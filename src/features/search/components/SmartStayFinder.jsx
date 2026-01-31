import { useContext, useEffect } from 'react'
import SearchContext from '../../../state/search/SearchContext'
import UserPreferencesContext from '../../../state/preferences/UserPreferencesContext'
import Chip from '../../../components/ui/Chip'
import { applyMoodProfileToFilters } from '../utils/moodProfiles'

const moodOptions = [
  { key: 'work', label: 'Work' },
  { key: 'family', label: 'Family' },
  { key: 'couple', label: 'Couple' },
  { key: 'solo', label: 'Solo' },
]

const defaultFilters = {
  mood: null,
  priceMin: 0,
  priceMax: 1000,
  ratingMin: 0,
  stayType: 'any',
  amenities: [],
}

export default function SmartStayFinder() {
  const searchState = useContext(SearchContext)
  const prefsState = useContext(UserPreferencesContext)

  const selectedMood = searchState?.filters?.mood || null

  const helperText = selectedMood
    ? `Showing stays tagged for ${selectedMood}.`
    : 'Choose a vibe to auto-apply smart filters.'

  useEffect(() => {
    if (!searchState || !prefsState) return

    const isAtDefaults = Object.entries(defaultFilters).every(
      ([key, defaultValue]) => searchState.filters[key] === defaultValue
    )
    if (!isAtDefaults) return

    const defaultMood = prefsState.preferences.defaultMood
    if (!defaultMood) return

    const nextFilters = applyMoodProfileToFilters(defaultMood, searchState.filters)
    searchState.setFilters(nextFilters)
  }, [searchState, prefsState])

  if (!searchState) return null

  function handleMoodToggle(moodKey) {
    const nextMood = selectedMood === moodKey ? null : moodKey
    const nextFilters = applyMoodProfileToFilters(nextMood, searchState.filters)
    searchState.setFilters(nextFilters)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Smart Stay Finder</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{helperText}</p>
        </div>
        {selectedMood ? (
          <button
            type="button"
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            onClick={() => handleMoodToggle(selectedMood)}
          >
            Clear
          </button>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {moodOptions.map((mood) => (
          <Chip
            key={mood.key}
            label={mood.label}
            isSelected={selectedMood === mood.key}
            onClick={() => handleMoodToggle(mood.key)}
          />
        ))}
      </div>
    </div>
  )
}
