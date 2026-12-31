import { CarFront, LogOut, MapPin, RotateCcw } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useDemoData } from '../context/useDemoData.js'
import { useAuth } from '../context/useAuth.js'

const roleNavigation = {
  passenger: [{ to: '/', label: 'Passenger', icon: MapPin, end: true }],
  driver: [{ to: '/driver', label: 'Driver', icon: CarFront }],
  admin: [{ to: '/admin', label: 'Admin', icon: CarFront }],
}

function AppHeader() {
  const { user, signOut } = useAuth()
  const { resetDemoData, resetting, resetError } = useDemoData()
  const navigate = useNavigate()
  const navigation = user ? roleNavigation[user.role] ?? [] : []

  async function handleSignOut() {
    await signOut()
    navigate('/sign-in', { replace: true })
  }

  return (
    <header className="flex min-h-18 flex-wrap items-center justify-between gap-4 border-b border-[#e2e9e5] bg-white px-5 py-3 sm:px-8">
      <NavLink to="/" className="flex items-center gap-3" aria-label="SAFARI home">
        <span className="grid size-10 place-items-center rounded-xl bg-[#183c32] text-[#f4c96b]">
          <CarFront size={22} strokeWidth={2.2} />
        </span>
        <span className="text-lg font-extrabold tracking-[0.08em] text-[#183c32]">SAFARI</span>
      </NavLink>

      <nav aria-label="Role navigation" className="flex items-center gap-1 rounded-xl bg-[#f3f6f4] p-1">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors ${
                isActive ? 'bg-white text-[#183c32] shadow-sm' : 'text-[#718078] hover:text-[#183c32]'
              }`
            }
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="hidden items-center gap-2 text-sm font-semibold text-[#465b52] sm:flex">
        <MapPin size={16} className="text-[#c66345]" aria-hidden="true" />
        <span>{user?.full_name ?? 'Guest passenger'}</span>
        <span className="text-[#b8c4bd]" aria-hidden="true">·</span>
        Peshawar, Pakistan
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleSignOut}
          className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold text-[#52645b] hover:bg-[#f3f6f4]"
        >
          <LogOut size={15} aria-hidden="true" />
          Sign out
        </button>
        <button
          type="button"
          onClick={resetDemoData}
          disabled={resetting}
          className="flex min-h-10 items-center gap-2 rounded-lg border border-[#dfe8e2] bg-white px-3 text-xs font-bold text-[#52645b] transition-colors hover:border-[#9eb5a8] hover:text-[#183c32] disabled:cursor-wait disabled:opacity-60"
        >
          <RotateCcw size={15} aria-hidden="true" />
          {resetting ? 'Resetting...' : 'Reset demo data'}
        </button>
        {resetError && <span className="text-xs text-[#9b4d36]" role="alert">{resetError}</span>}
      </div>
    </header>
  )
}

export default AppHeader