import { useEffect, useState } from 'react'
import RoleWorkspace from '../../components/RoleWorkspace.jsx'
import { useDemoData } from '../../context/useDemoData.js'
import { useAuth } from '../../context/useAuth.js'
import { getDriverDashboard, updateDriverOnlineStatus } from '../../services/driverService.js'

function DriverPage() {
  const { revision } = useDemoData()
  const { user } = useAuth()
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [onlineError, setOnlineError] = useState('')
  const [updatingOnline, setUpdatingOnline] = useState(false)

  useEffect(() => {
    let isActive = true

    getDriverDashboard(user.id)
      .then((driverDashboard) => {
        if (isActive) setDashboard(driverDashboard)
      })
      .catch(() => {
        if (isActive) setError('Driver workspace data is currently unavailable.')
      })
      .finally(() => {
        if (isActive) setLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [revision, user.id])

  async function handleOnlineToggle() {
    if (!dashboard?.driver || dashboard.driver.approval_status !== 'approved') return

    setUpdatingOnline(true)
    setOnlineError('')

    try {
      const driver = await updateDriverOnlineStatus(user.id, !dashboard.driver.is_online)
      setDashboard((currentDashboard) => ({ ...currentDashboard, driver }))
    } catch {
      setOnlineError('Driver availability could not be updated.')
    } finally {
      setUpdatingOnline(false)
    }
  }

  return (
    <>
      {!loading && !error && dashboard?.driver && (
        <section className="mx-auto mt-8 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e2e9e5] bg-white px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#839188]">Driver approval</p>
            <p className="mt-1 text-lg font-bold capitalize text-[#183c32]">{dashboard.driver.approval_status}</p>
            {dashboard.driver.approval_status !== 'approved' && (
              <p className="mt-1 text-sm text-[#718078]">You cannot go online until your account is approved.</p>
            )}
            {onlineError && <p className="mt-1 text-sm text-[#9b4d36]" role="alert">{onlineError}</p>}
          </div>
          {dashboard.driver.approval_status === 'approved' && (
            <button
              type="button"
              onClick={handleOnlineToggle}
              disabled={updatingOnline}
              className="min-h-11 rounded-lg bg-[#183c32] px-4 text-sm font-bold text-white hover:bg-[#245647] disabled:cursor-wait disabled:opacity-60"
            >
              {updatingOnline ? 'Updating...' : dashboard.driver.is_online ? 'Go offline' : 'Go online'}
            </button>
          )}
        </section>
      )}
      <RoleWorkspace
        title="Driver workspace"
        subtitle="Your driving tools, in one place."
        items={dashboard?.items ?? []}
        loading={loading}
        error={error}
      />
    </>
  )
}

export default DriverPage