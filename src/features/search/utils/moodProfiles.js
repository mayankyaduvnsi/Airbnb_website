function uniqueValues(values) {
  return Array.from(new Set(values))
}

export const moodProfiles = {
  work: {
    ratingMin: 4.5,
    requiredAmenities: ['wifi', 'workspace'],
  },
  family: {
    ratingMin: 4.4,
    requiredAmenities: ['kitchen'],
  },
  couple: {
    ratingMin: 4.5,
    requiredAmenities: ['wifi'],
  },
  solo: {
    ratingMin: 4.3,
    requiredAmenities: ['wifi'],
  },
}

export function applyMoodProfileToFilters(mood, currentFilters) {
  if (!mood) {
    return { ...currentFilters, mood: null }
  }

  const profile = moodProfiles[mood]
  if (!profile) {
    return { ...currentFilters, mood }
  }

  const existingAmenities = currentFilters.amenities || []
  const mergedAmenities = uniqueValues([...existingAmenities, ...profile.requiredAmenities])

  return {
    ...currentFilters,
    mood,
    ratingMin: Math.max(currentFilters.ratingMin ?? 0, profile.ratingMin),
    amenities: mergedAmenities,
  }
}
