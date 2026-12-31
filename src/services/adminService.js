import { readDemoData, updateDemoData } from './demoDataService.js'

export async function getAdminDashboard() {
  const data = await readDemoData()
  const pendingDrivers = data.drivers.filter((driver) => driver.approval_status === 'pending').length
  const openComplaints = data.complaints.filter((complaint) => complaint.status === 'open').length

  return [
    { title: 'Profiles', description: `${data.profiles.length} demo records` },
    { title: 'Driver verification', description: `${pendingDrivers} pending reviews` },
    { title: 'Open complaints', description: `${openComplaints} need review` },
  ]
}

export async function updateDriverApprovalStatus(driverId, approvalStatus) {
  const allowedStatuses = ['pending', 'approved', 'rejected']
  if (!allowedStatuses.includes(approvalStatus)) throw new Error('Invalid approval status.')

  return updateDemoData((data) => {
    const driver = data.drivers.find((item) => item.driver_id === driverId)
    if (!driver) throw new Error('Driver not found.')
    driver.approval_status = approvalStatus
    if (approvalStatus !== 'approved') driver.is_online = false
  })
}