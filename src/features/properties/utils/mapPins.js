function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function buildMapPins(propertyList) {
  if (!propertyList || propertyList.length === 0) return []

  const latitudes = propertyList.map((property) => property.location.lat)
  const longitudes = propertyList.map((property) => property.location.lng)

  const minLat = Math.min(...latitudes)
  const maxLat = Math.max(...latitudes)
  const minLng = Math.min(...longitudes)
  const maxLng = Math.max(...longitudes)

  const latRange = maxLat - minLat || 1
  const lngRange = maxLng - minLng || 1

  return propertyList.map((property) => {
    const normalizedX = (property.location.lng - minLng) / lngRange
    const normalizedY = (maxLat - property.location.lat) / latRange

    const xPercent = clamp(10 + normalizedX * 80, 10, 90)
    const yPercent = clamp(10 + normalizedY * 80, 10, 90)

    return {
      propertyId: property.id,
      xPercent,
      yPercent,
      priceLabel: property.pricing?.nightly,
      currency: property.pricing?.currency,
    }
  })
}
