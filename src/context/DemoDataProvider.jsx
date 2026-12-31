import { useState } from 'react'
import DemoDataContext from './demoDataContext.js'
import { resetDemoDataStore } from '../services/demoDataService.js'
import { useAuth } from './useAuth.js'

export function DemoDataProvider({ children }) {
  const { resetAuthState } = useAuth()
  const [revision, setRevision] = useState(0)
  const [resetting, setResetting] = useState(false)
  const [resetError, setResetError] = useState('')

  async function resetDemoData() {
    setResetting(true)
    setResetError('')

    try {
      await resetDemoDataStore()
      await resetAuthState()
      setRevision((currentRevision) => currentRevision + 1)
    } catch {
      setResetError('Could not reset demo data.')
    } finally {
      setResetting(false)
    }
  }

  return (
    <DemoDataContext.Provider value={{ revision, resetting, resetError, resetDemoData }}>
      {children}
    </DemoDataContext.Provider>
  )
}