export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseISODate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(date, daysToAdd) {
  const nextDate = new Date(date)
  nextDate.setDate(nextDate.getDate() + daysToAdd)
  return nextDate
}

export function diffInNights(startISODate, endISODate) {
  if (!startISODate || !endISODate) return 0
  const start = parseISODate(startISODate)
  const end = parseISODate(endISODate)
  const milliseconds = end.getTime() - start.getTime()
  const nights = Math.round(milliseconds / (1000 * 60 * 60 * 24))
  return Math.max(0, nights)
}

export function formatShortDate(isoDate) {
  try {
    return new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(
      parseISODate(isoDate)
    )
  } catch {
    return isoDate
  }
}
