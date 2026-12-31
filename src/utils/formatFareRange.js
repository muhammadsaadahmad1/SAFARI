const currencyFormatter = new Intl.NumberFormat('en-PK', {
  style: 'currency',
  currency: 'PKR',
  maximumFractionDigits: 0,
})

export function formatFareRange(estimate) {
  return `${currencyFormatter.format(estimate.minimum)}–${currencyFormatter.format(estimate.maximum)}`
}