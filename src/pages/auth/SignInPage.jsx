import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import { useAuth } from '../../context/useAuth.js'
import { getRoleHomePath } from '../../utils/roleHomePath.js'

function SignInPage() {
  const { user, signIn } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={getRoleHomePath(user.role)} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const result = await signIn({ phone, password })
    if (result.user) {
      const destination = location.state?.from?.pathname ?? getRoleHomePath(result.user.role)
      navigate(destination, { replace: true })
    } else {
      setError(result.error)
    }

    setSubmitting(false)
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your SAFARI account."
      footer={(
        <p className="text-center text-sm text-[#718078]">
          New to SAFARI? <Link to="/register" className="font-bold text-[#315d4c] hover:underline">Create an account</Link>
        </p>
      )}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-[#40564b]">
          Phone number
          <input
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+92 3xx xxxxxxx"
            className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]"
          />
        </label>
        <label className="block text-sm font-semibold text-[#40564b]">
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]"
          />
        </label>
        {error && <p className="text-sm text-[#9b4d36]" role="alert">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="min-h-12 w-full rounded-lg bg-[#183c32] px-4 text-sm font-bold text-white hover:bg-[#245647] disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="mt-5 rounded-lg bg-[#f5f7f5] p-3 text-xs leading-5 text-[#718078]">
        Seeded admin demo: +92-300-000-0001 · SafariAdmin123!
      </p>
    </AuthShell>
  )
}

export default SignInPage