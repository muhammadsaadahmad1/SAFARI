import { readDemoData, updateDemoData } from './demoDataService.js'

export async function getDriverDashboard(driverId) {
  const data = await readDemoData()
  const driver = data.drivers.find((item) => item.driver_id === driverId)
  if (!driver) throw new Error('Driver record not found.')

  const vehicle = data.vehicles.find((item) => item.driver_id === driverId) ?? null
  const rides = data.rides.filter((ride) => ride.driver_id === driverId)

  return {
    driver,
    vehicle,
    items: [
      { title: 'Vehicle', description: vehicle ? `${vehicle.model} · ${vehicle.plate_no}` : 'No vehicle registered' },
      { title: 'Ride history', description: `${rides.length} demo rides` },
      { title: 'Completed rides', description: `${rides.filter((ride) => ride.status === 'completed').length} completed` },
    ],
  }
}

export async function updateDriverOnlineStatus(driverId, isOnline) {
  const data = await updateDemoData((currentData) => {
    const driver = currentData.drivers.find((item) => item.driver_id === driverId)
    if (!driver) throw new Error('Driver not found.')
    if (isOnline && driver.approval_status !== 'approved') {
      throw new Error('Only approved drivers can go online.')
    }
    driver.is_online = Boolean(isOnline)
  })

  return data.drivers.find((item) => item.driver_id === driverId)
}