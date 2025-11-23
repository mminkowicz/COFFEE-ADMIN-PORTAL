import { useState, useEffect } from 'react'

/**
 * Custom hook for fetching store information
 * @returns {Object} Object containing store info, loading state, and error state
 */
export function useStoreInfo() {
  const [storeInfo, setStoreInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStoreInfo = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('http://localhost:3000/store_info')
        
        if (!response.ok) {
          throw new Error('Failed to fetch store information')
        }
        
        const data = await response.json()
        // Store info is an array, get the first item
        setStoreInfo(data[0] || null)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching store info:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStoreInfo()
  }, [])

  return { storeInfo, loading, error }
}

