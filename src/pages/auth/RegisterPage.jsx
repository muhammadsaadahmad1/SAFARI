import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import { useAuth } from '../../context/useAuth.js'
import { getRoleHomePath } from '../../utils/roleHomePath.js'

const maximumLicensePhotoSize = 2 * 1024 * 1024

function RegisterPage() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('passenger')
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    password: '',
    confirmPassword: '',
    licenseNo: '',
    plateNo: '',
    vehicleModel: '',
    vehicleType: '',
  })
  const [licensePhotoFile, setLicensePhotoFile] = useState(null)
  const [licensePhotoPreview, setLicensePhotoPreview] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (licensePhotoPreview) URL.revokeObjectURL(licensePhotoPreview)
    }
  }, [licensePhotoPreview])

  if (user) return <Navigate to={getRoleHomePath(user.role)} replace />

  function updateForm(event) {
    setForm((currentForm) => ({ ...currentForm, [event.target.name]: event.target.value }))
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0] ?? null
    setPhotoError('')
    setLicensePhotoFile(null)
    setLicensePhotoPreview('')

    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file.')
      event.target.value = ''
      return
    }
    if (file.size > maximumLicensePhotoSize) {
      setPhotoError('License photo must be 2 MB or smaller.')
      event.target.value = ''
      return
    }

    setLicensePhotoFile(file)
    setLicensePhotoPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (role === 'driver' && !licensePhotoFile) {
      setError('Choose a license photo to continue.')
      return
    }

    setSubmitting(true)
    const result = await signUp({ ...form, role, licensePhotoFile })
    setSubmitting(false)

    if (result.user) {
      navigate(getRoleHomePath(result.user.role), { replace: true })
    } else {
      setError(result.error)
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Register as a passenger or driver."
      footer={(
        <p className="text-center text-sm text-[#718078]">
          Already registered? <Link to="/sign-in" className="font-bold text-[#315d4c] hover:underline">Sign in</Link>
        </p>
      )}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-[#40564b]">Account type</legend>
          <div className="grid grid-cols-2 rounded-lg bg-[#f3f6f4] p-1">
            {['passenger', 'driver'].map((accountRole) => (
              <label
                key={accountRole}
                className={`flex min-h-10 cursor-pointer items-center justify-center rounded-md text-sm font-bold capitalize ${role === accountRole ? 'bg-white text-[#183c32] shadow-sm' : 'text-[#718078]'}`}
              >
                <input
                  type="radio"
                  name="role"
                  value={accountRole}
                  checked={role === accountRole}
                  onChange={() => setRole(accountRole)}
                  className="sr-only"
                />
                {accountRole}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm font-semibold text-[#40564b]">
          Full name
          <input name="fullName" value={form.fullName} onChange={updateForm} required autoComplete="name" className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]" />
        </label>
        <label className="block text-sm font-semibold text-[#40564b]">
          Phone number
          <input name="phone" type="tel" value={form.phone} onChange={updateForm} required autoComplete="tel" placeholder="+92 3xx xxxxxxx" className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]" />
        </label>

        {role === 'driver' && (
          <div className="space-y-4 rounded-xl border border-[#e2e9e5] bg-[#fbfcfb] p-4">
            <label className="block text-sm font-semibold text-[#40564b]">
              License number
              <input name="licenseNo" value={form.licenseNo} onChange={updateForm} required className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] bg-white px-3 text-sm outline-none focus:border-[#6a9581]" />
            </label>
            <div>
              <label htmlFor="license-photo" className="block text-sm font-semibold text-[#40564b]">License photo</label>
              <input id="license-photo" type="file" accept="image/*" onChange={handlePhotoChange} className="mt-2 block w-full text-sm text-[#52645b] file:mr-3 file:min-h-10 file:rounded-lg file:border-0 file:bg-[#eaf0ec] file:px-3 file:text-xs file:font-bold file:text-[#315d4c]" />
              <p className="mt-1 text-xs text-[#87938c]">Image files only · maximum 2 MB</p>
              {photoError && <p className="mt-1 text-xs text-[#9b4d36]" role="alert">{photoError}</p>}
              {licensePhotoPreview && (
                <img src={licensePhotoPreview} alt="Selected license preview" className="mt-3 h-36 w-full rounded-lg border border-[#dfe8e2] object-cover" />
              )}
            </div>
            <label className="block text-sm font-semibold text-[#40564b]">
              Vehicle type
              <select name="vehicleType" value={form.vehicleType} onChange={updateForm} required className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] bg-white px-3 text-sm outline-none focus:border-[#6a9581]">
                <option value="">Choose a vehicle type</option>
                <option value="Bike">Bike</option>
                <option value="Rickshaw">Rickshaw</option>
                <option value="Car">Car</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-[#40564b]">
              Vehicle model
              <input name="vehicleModel" value={form.vehicleModel} onChange={updateForm} required className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] bg-white px-3 text-sm outline-none focus:border-[#6a9581]" />
            </label>
            <label className="block text-sm font-semibold text-[#40564b]">
              Plate number
              <input name="plateNo" value={form.plateNo} onChange={updateForm} required className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] bg-white px-3 text-sm outline-none focus:border-[#6a9581]" />
            </label>
          </div>
        )}

        <label className="block text-sm font-semibold text-[#40564b]">
          Password
          <input name="password" type="password" value={form.password} onChange={updateForm} required minLength={8} autoComplete="new-password" className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]" />
        </label>
        <label className="block text-sm font-semibold text-[#40564b]">
          Confirm password
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={updateForm} required minLength={8} autoComplete="new-password" className="mt-2 min-h-11 w-full rounded-lg border border-[#dfe8e2] px-3 text-sm outline-none focus:border-[#6a9581]" />
        </label>

        {role === 'driver' && <p className="text-xs leading-5 text-[#718078]">New driver accounts stay pending until approved and cannot go online.</p>}
        {error && <p className="text-sm text-[#9b4d36]" role="alert">{error}</p>}
        <button type="submit" disabled={submitting} className="min-h-12 w-full rounded-lg bg-[#183c32] px-4 text-sm font-bold text-white hover:bg-[#245647] disabled:cursor-wait disabled:opacity-60">
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  )
}

export default RegisterPage