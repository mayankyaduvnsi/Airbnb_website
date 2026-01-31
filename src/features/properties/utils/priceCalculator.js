function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function calculatePriceBreakdown({ nightly, nights, currency, cleaningFee, serviceFeeRate, taxRate }) {
  const safeNightly = nightly ?? 0
  const safeNights = nights ?? 0

  const basePrice = safeNightly * safeNights
  const safeCleaningFee = cleaningFee ?? Math.max(20, Math.round(safeNightly * 0.15))
  const safeServiceFeeRate = serviceFeeRate ?? 0.12
  const safeTaxRate = taxRate ?? 0.07

  const serviceFee = basePrice * safeServiceFeeRate
  const taxes = (basePrice + safeCleaningFee + serviceFee) * safeTaxRate
  const total = basePrice + safeCleaningFee + serviceFee + taxes

  return {
    currency,
    nightly: safeNightly,
    nights: safeNights,
    basePrice: roundMoney(basePrice),
    cleaningFee: roundMoney(safeCleaningFee),
    serviceFee: roundMoney(serviceFee),
    taxes: roundMoney(taxes),
    total: roundMoney(total),
  }
}
