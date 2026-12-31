import { useContext } from 'react'
import DemoDataContext from './demoDataContext.js'

export function useDemoData() {
  return useContext(DemoDataContext)
}