import { useEffect, useState } from 'react'
import RoleWorkspace from '../../components/RoleWorkspace.jsx'
import { useDemoData } from '../../context/useDemoData.js'
import { getAdminDashboard } from '../../services/adminService.js'

function AdminPage() {
  const { revision } = useDemoData()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    getAdminDashboard()
      .then((dashboardItems) => {
        if (isActive) setItems(dashboardItems)
      })
      .catch(() => {
        if (isActive) setError('Admin dashboard data is currently unavailable.')
      })
      .finally(() => {
        if (isActive) setLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [revision])

  return (
    <RoleWorkspace
      title="Admin console"
      subtitle="A clear view of SAFARI operations."
      items={items}
      loading={loading}
      error={error}
    />
  )
}

export default AdminPage