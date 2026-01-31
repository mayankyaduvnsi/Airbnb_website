import { useEffect, useMemo, useState } from 'react'
import propertiesData from '../../../data/properties.json'

export default function usePropertyDetails(propertyId) {
  const [loadedPropertyId, setLoadedPropertyId] = useState(null)

  const property = useMemo(() => {
    if (!propertyId) return null
    return propertiesData.find((item) => item.id === propertyId) || null
  }, [propertyId])

  useEffect(() => {
    const timerId = setTimeout(() => setLoadedPropertyId(propertyId ?? null), 450)
    return () => clearTimeout(timerId)
  }, [propertyId])

  const isLoading = loadedPropertyId !== (propertyId ?? null)

  return {
    property,
    isLoading,
  }
}
