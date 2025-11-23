import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook for managing coffee products data
 * Handles fetching, creating, and updating products
 * @returns {Object} Object containing products, loading state, error state, and CRUD functions
 */
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const abortControllerRef = useRef(null)

  // Fetch all products from the API
  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Cancel any ongoing requests
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      
      abortControllerRef.current = new AbortController()
      
      const response = await fetch('http://localhost:3000/coffee', {
        signal: abortControllerRef.current.signal,
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      
      const data = await response.json()
      setProducts(data)
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message)
        console.error('Error fetching products:', err)
      }
    } finally {
      setLoading(false)
    }
  }

  // Create a new product
  const createProduct = async (productData) => {
    try {
      setError(null)
      const response = await fetch('http://localhost:3000/coffee', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      })
      
      if (!response.ok) {
        throw new Error('Failed to create product')
      }
      
      const newProduct = await response.json()
      setProducts((prev) => [...prev, newProduct])
      return newProduct
    } catch (err) {
      setError(err.message)
      console.error('Error creating product:', err)
      throw err
    }
  }

  // Update an existing product
  const updateProduct = async (id, productData) => {
    try {
      setError(null)
      const response = await fetch(`http://localhost:3000/coffee/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      })
      
      if (!response.ok) {
        throw new Error('Failed to update product')
      }
      
      const updatedProduct = await response.json()
      setProducts((prev) =>
        prev.map((product) => (product.id === id ? updatedProduct : product))
      )
      return updatedProduct
    } catch (err) {
      setError(err.message)
      console.error('Error updating product:', err)
      throw err
    }
  }

  // Delete a product
  const deleteProduct = async (id) => {
    try {
      setError(null)
      const response = await fetch(`http://localhost:3000/coffee/${id}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete product')
      }
      
      setProducts((prev) => prev.filter((product) => product.id !== id))
    } catch (err) {
      setError(err.message)
      console.error('Error deleting product:', err)
      throw err
    }
  }

  // Fetch products on mount
  useEffect(() => {
    fetchProducts()

    // Cleanup: abort request on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  }
}

