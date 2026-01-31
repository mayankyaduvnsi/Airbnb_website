import { useContext, useEffect, useMemo, useState } from 'react'
import propertiesData from '../../../data/properties.json'
import SearchContext from '../../../state/search/SearchContext'
import { applyPropertyFilters } from '../utils/filterEngine'

export default function usePropertySearch() {
  const searchState = useContext(SearchContext)

  const [propertyList, setPropertyList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [activePropertyId, setActivePropertyId] = useState(null)

  useEffect(() => {
    const timerId = setTimeout(() => {
      setPropertyList(propertiesData)
      setIsLoading(false)
    }, 650)

    return () => clearTimeout(timerId)
  }, [])

  const filteredProperties = useMemo(() => {
    if (!searchState) return propertyList
    return applyPropertyFilters(propertyList, searchState.filters)
  }, [propertyList, searchState])

  return {
    propertyList,
    filteredProperties,
    isLoading,
    activePropertyId,
    setActivePropertyId,
  }
}
