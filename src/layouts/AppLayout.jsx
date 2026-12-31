import { Outlet } from 'react-router-dom'
import AppHeader from '../components/AppHeader.jsx'

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f6f8f6] text-[#183c32]">
      <AppHeader />
      <Outlet />
    </div>
  )
}

export default AppLayout