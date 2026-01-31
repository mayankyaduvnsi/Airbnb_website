import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { getJson, setJson } from '../../lib/storage'

const SearchContext = createContext(null)

const SEARCH_FILTERS_STORAGE_KEY = 'airbnb_clone_v1.search.filters'

const defaultFilters = {
  mood: null,
  priceMin: 0,
  priceMax: 1000,
  ratingMin: 0,
  stayType: 'any',
  amenities: [],
}

export function SearchProvider({ children }) {
  const [filters, setFiltersState] = useState(() =>
    getJson(SEARCH_FILTERS_STORAGE_KEY, defaultFilters)
  )

  useEffect(() => {
    setJson(SEARCH_FILTERS_STORAGE_KEY, filters)
  }, [filters])

  const setFilters = useCallback((partialFilters) => {
    setFiltersState((currentFilters) => ({ ...currentFilters, ...partialFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFiltersState(defaultFilters)
  }, [])

  const value = useMemo(
    () => ({
      filters,
      setFilters,
      resetFilters,
    }),
    [filters, setFilters, resetFilters]
  )

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export default SearchContext
