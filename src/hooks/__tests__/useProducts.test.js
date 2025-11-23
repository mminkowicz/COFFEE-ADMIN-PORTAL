import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useProducts } from '../useProducts'

// Mock fetch globally
global.fetch = vi.fn()

/**
 * Test suite for useProducts custom hook
 */
describe('useProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches products on mount', async () => {
    const mockProducts = [
      { id: 1, name: 'Coffee 1', price: 10 },
      { id: 2, name: 'Coffee 2', price: 12 },
    ]

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    })

    const { result } = renderHook(() => useProducts())

    expect(result.current.loading).toBe(true)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.products).toEqual(mockProducts)
    expect(fetch).toHaveBeenCalledWith('http://localhost:3000/coffee', expect.any(Object))
  })

  it('creates a new product', async () => {
    const newProduct = {
      name: 'New Coffee',
      description: 'New Description',
      origin: 'New Origin',
      price: 15.0,
    }

    const createdProduct = { id: 3, ...newProduct }

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => createdProduct,
      })

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await result.current.createProduct(newProduct)

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3000/coffee',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      })
    )

    expect(result.current.products).toContainEqual(createdProduct)
  })

  it('updates an existing product', async () => {
    const existingProduct = { id: 1, name: 'Coffee 1', price: 10 }
    const updatedData = { name: 'Updated Coffee' }
    const updatedProduct = { ...existingProduct, ...updatedData }

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [existingProduct],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => updatedProduct,
      })

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await result.current.updateProduct(1, updatedData)

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3000/coffee/1',
      expect.objectContaining({
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      })
    )

    expect(result.current.products[0]).toEqual(updatedProduct)
  })

  it('handles fetch errors', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.error).toBe('Network error')
  })
})

