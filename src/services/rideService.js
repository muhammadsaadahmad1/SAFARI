import { readDemoData, updateDemoData } from './demoDataService.js'

export async function getPassengerMapData() {
  const data = await readDemoData()
  return data.map_preview
}

export async function getRideHistory(passengerId) {
  const data = await readDemoData()
  return data.rides.filter((ride) => ride.passenger_id === passengerId)
}

export async function updateRideStatus(rideId, status) {
  const allowedStatuses = ['requested', 'accepted', 'arrived', 'in_progress', 'completed', 'cancelled']
  if (!allowedStatuses.includes(status)) throw new Error('Invalid ride status.')

  return updateDemoData((data) => {
    const ride = data.rides.find((item) => item.ride_id === rideId)
    if (!ride) throw new Error('Ride not found.')
    ride.status = status
  })
}