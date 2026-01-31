export function getJson(storageKey, fallbackValue) {
  try {
    const rawValue = localStorage.getItem(storageKey)
    if (!rawValue) return fallbackValue
    return JSON.parse(rawValue)
  } catch {
    return fallbackValue
  }
}

export function setJson(storageKey, value) {
  localStorage.setItem(storageKey, JSON.stringify(value))
}

export function removeItem(storageKey) {
  localStorage.removeItem(storageKey)
}
