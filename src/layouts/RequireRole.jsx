import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { getRoleHomePath } from '../utils/roleHomePath.js'

function RequireRole({ allowedRoles }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p className="p-8 text-center text-sm text-[#718078]" role="status">Checking your session...</p>
  }
  if (!user) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />
  }
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getRoleHomePath(user.role)} replace />
  }

  return <Outlet />
}

export default RequireRole