export function formatCompactNumber(value) {
  try {
    return new Intl.NumberFormat(undefined, { notation: 'compact' }).format(value)
  } catch {
    return String(value)
  }
}

export function formatCurrency(amount, currency) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${amount} ${currency}`
  }
}
