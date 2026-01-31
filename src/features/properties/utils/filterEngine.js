export function applyPropertyFilters(propertyList, filters) {
  const normalizedFilters = filters || {}

  return propertyList.filter((property) => {
    if (normalizedFilters.mood) {
      const moodTags = property.moodTags || []
      if (!moodTags.includes(normalizedFilters.mood)) return false
    }

    if (typeof normalizedFilters.ratingMin === 'number' && normalizedFilters.ratingMin > 0) {
      if (property.rating < normalizedFilters.ratingMin) return false
    }

    if (typeof normalizedFilters.priceMin === 'number') {
      if (property.pricing?.nightly < normalizedFilters.priceMin) return false
    }

    if (typeof normalizedFilters.priceMax === 'number' && normalizedFilters.priceMax > 0) {
      if (property.pricing?.nightly > normalizedFilters.priceMax) return false
    }

    if (normalizedFilters.stayType && normalizedFilters.stayType !== 'any') {
      if (property.stayType !== normalizedFilters.stayType) return false
    }

    const selectedAmenities = normalizedFilters.amenities || []
    if (selectedAmenities.length > 0) {
      const propertyAmenities = property.amenities || []
      const hasAllAmenities = selectedAmenities.every((amenity) => propertyAmenities.includes(amenity))
      if (!hasAllAmenities) return false
    }

    return true
  })
}
