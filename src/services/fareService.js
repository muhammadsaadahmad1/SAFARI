import { readDemoData } from './demoDataService.js'

export async function getFareEstimate({ pickup, dropoff } = {}) {
  const data = await readDemoData()
  const minimum = Math.min(...data.fare_rules.map((rule) => rule.base_fare))
  const maximum = Math.max(...data.fare_rules.map((rule) => rule.base_fare + rule.per_km_rate * 5 + rule.per_min_rate * 15))

  return {
    minimum,
    maximum,
    currency: 'PKR',
    hasLocations: Boolean(pickup?.trim() && dropoff?.trim()),
  }
}