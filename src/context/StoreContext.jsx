import { createContext, useContext } from 'react'
import { useStoreInfo } from '../hooks/useStoreInfo'

// Create context for store information
const StoreContext = createContext(null)

/**
 * Provider component that wraps the app and provides store information
 */
export function StoreProvider({ children }) {
  const storeData = useStoreInfo()

  return (
    <StoreContext.Provider value={storeData}>
      {children}
    </StoreContext.Provider>
  )
}

/**
 * Custom hook to access store context
 * @returns {Object} Store information, loading state, and error state
 */
export function useStoreContext() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStoreContext must be used within StoreProvider')
  }
  return context
}

