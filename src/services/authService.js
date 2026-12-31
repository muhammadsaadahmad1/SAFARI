import { readDemoData, updateDemoData } from './demoDataService.js'

const sessionKey = 'safari-session-user'
const credentialsKey = 'safari-demo-credentials-v1'
const maximumLicensePhotoSize = 2 * 1024 * 1024
const demoAdminPassword = 'SafariAdmin123!'
const allowedVehicleTypes = ['Bike', 'Rickshaw', 'Car']

function createUser(profile) {
  return {
    id: profile.id,
    full_name: profile.full_name,
    phone: profile.phone,
    role: profile.role,
  }
}

function getStoredCredentials() {
  const storedCredentials = window.localStorage.getItem(credentialsKey)
  if (!storedCredentials) return []

  try {
    const credentials = JSON.parse(storedCredentials)
    return Array.isArray(credentials) ? credentials : []
  } catch {
    return []
  }
}

function saveCredentials(credentials) {
  window.localStorage.setItem(credentialsKey, JSON.stringify(credentials))
}

async function hashPassword(password) {
  const passwordBytes = new TextEncoder().encode(password)
  const digest = await window.crypto.subtle.digest('SHA-256', passwordBytes)
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, '0')).join('')
}

function readLicensePhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Could not read the license image.'))
    reader.readAsDataURL(file)
  })
}

export async function getCurrentUser() {
  try {
    const session = window.sessionStorage.getItem(sessionKey)
    if (!session) return null

    const savedUser = JSON.parse(session)
    const data = await readDemoData()
    const profile = data.profiles.find((item) => item.id === savedUser.id)

    if (!profile) {
      window.sessionStorage.removeItem(sessionKey)
      return null
    }

    return createUser(profile)
  } catch {
    return null
  }
}

export async function signIn({ phone, password } = {}) {
  const normalizedPhone = phone?.trim()
  if (!normalizedPhone || !password) return { user: null, error: 'Enter your phone number and password.' }

  try {
    const data = await readDemoData()
    const profile = data.profiles.find((item) => item.phone === normalizedPhone)
    if (!profile) return { user: null, error: 'Phone number or password is incorrect.' }

    if (profile.role === 'admin') {
      if (password !== demoAdminPassword) return { user: null, error: 'Phone number or password is incorrect.' }
    } else {
      const passwordHash = await hashPassword(password)
      const credential = getStoredCredentials().find((item) => item.profile_id === profile.id)
      if (!credential || credential.password_hash !== passwordHash) {
        return { user: null, error: 'Phone number or password is incorrect.' }
      }
    }

    const user = createUser(profile)
    window.sessionStorage.setItem(sessionKey, JSON.stringify(user))
    return { user, error: '' }
  } catch {
    return { user: null, error: 'Sign-in is unavailable in this browser.' }
  }
}

export async function signUp({
  fullName,
  phone,
  password,
  role,
  licenseNo,
  licensePhotoFile,
  plateNo,
  vehicleModel,
  vehicleType,
} = {}) {
  const normalizedName = fullName?.trim()
  const normalizedPhone = phone?.trim()

  if (!normalizedName || !normalizedPhone || !password) {
    return { user: null, error: 'Complete all required fields.' }
  }
  if (!['passenger', 'driver'].includes(role)) {
    return { user: null, error: 'Choose Passenger or Driver to register.' }
  }
  if (password.length < 8) {
    return { user: null, error: 'Password must be at least 8 characters.' }
  }
  if (role === 'driver') {
    if (!licenseNo?.trim() || !plateNo?.trim() || !vehicleModel?.trim()) {
      return { user: null, error: 'Complete the driver and vehicle details.' }
    }
    if (!allowedVehicleTypes.includes(vehicleType)) {
      return { user: null, error: 'Choose a valid vehicle type.' }
    }
    if (!licensePhotoFile || !licensePhotoFile.type.startsWith('image/')) {
      return { user: null, error: 'Choose a license photo in an image format.' }
    }
    if (licensePhotoFile.size > maximumLicensePhotoSize) {
      return { user: null, error: 'License photo must be 2 MB or smaller.' }
    }
  }

  try {
    const previousCredentials = getStoredCredentials()
    const data = await readDemoData()
    if (data.profiles.some((profile) => profile.phone === normalizedPhone)) {
      return { user: null, error: 'An account with this phone number already exists.' }
    }

    const profile = {
      id: `profile-${window.crypto.randomUUID()}`,
      full_name: normalizedName,
      phone: normalizedPhone,
      role,
    }
    const passwordHash = await hashPassword(password)
    const licensePhotoPath = role === 'driver' ? await readLicensePhoto(licensePhotoFile) : null

    await updateDemoData((currentData) => {
      currentData.profiles.push(profile)

      if (role === 'driver') {
        currentData.drivers.push({
          driver_id: profile.id,
          license_no: licenseNo.trim(),
          license_photo_path: licensePhotoPath,
          approval_status: 'pending',
          is_online: false,
          current_location: { lat: 34.0151, lng: 71.5249 },
        })
        currentData.vehicles.push({
          vehicle_id: `vehicle-${window.crypto.randomUUID()}`,
          driver_id: profile.id,
          plate_no: plateNo.trim(),
          model: vehicleModel.trim(),
          vehicle_type: vehicleType,
        })
      }
    })

    saveCredentials([...previousCredentials, { profile_id: profile.id, password_hash: passwordHash }])
    const user = createUser(profile)
    window.sessionStorage.setItem(sessionKey, JSON.stringify(user))
    return { user, error: '' }
  } catch {
    return { user: null, error: 'Registration could not be saved. Check browser storage and try again.' }
  }
}

export async function signOut() {
  window.sessionStorage.removeItem(sessionKey)
  return { success: true }
}

export async function clearRegisteredAccounts() {
  window.localStorage.removeItem(credentialsKey)
}