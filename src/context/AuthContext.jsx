import { useEffect, useState } from 'react'
import AuthContext from './authContext.js'
import {
  clearRegisteredAccounts,
  getCurrentUser,
  signIn as signInService,
  signOut as signOutService,
  signUp as signUpService,
} from '../services/authService.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    getCurrentUser()
      .then((currentUser) => {
        if (isActive) setUser(currentUser)
      })
      .finally(() => {
        if (isActive) setLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  async function signIn(credentials) {
    const result = await signInService(credentials)
    if (result.user) setUser(result.user)
    return result
  }

  async function signUp(details) {
    const result = await signUpService(details)
    if (result.user) setUser(result.user)
    return result
  }

  async function signOut() {
    await signOutService()
    setUser(null)
  }

  async function resetAuthState() {
    await clearRegisteredAccounts()
    await signOutService()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, resetAuthState }}>
      {children}
    </AuthContext.Provider>
  )
}