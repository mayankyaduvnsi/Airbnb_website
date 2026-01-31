import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { getJson, setJson } from '../../lib/storage'

const UserPreferencesContext = createContext(null)

const PREFERENCES_STORAGE_KEY = 'airbnb_clone_v1.userPreferences'

const defaultPreferences = {
  defaultMood: null,
  preferredAmenities: [],
  defaultPriceMin: 0,
  defaultPriceMax: 1000,
}

export function UserPreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() =>
    getJson(PREFERENCES_STORAGE_KEY, defaultPreferences)
  )

  useEffect(() => {
    setJson(PREFERENCES_STORAGE_KEY, preferences)
  }, [preferences])

  const updatePreference = useCallback((key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }, [])

  const resetPreferences = useCallback(() => {
    setPreferences(defaultPreferences)
  }, [])

  const value = useMemo(
    () => ({
      preferences,
      updatePreference,
      resetPreferences,
    }),
    [preferences, updatePreference, resetPreferences]
  )

  return <UserPreferencesContext.Provider value={value}>{children}</UserPreferencesContext.Provider>
}

export default UserPreferencesContext
