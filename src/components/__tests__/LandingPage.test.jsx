import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import LandingPage from '../LandingPage'
import { StoreProvider } from '../../context/StoreContext'

// Mock the useStoreInfo hook
vi.mock('../../hooks/useStoreInfo', () => ({
  useStoreInfo: vi.fn(),
}))

import { useStoreInfo } from '../../hooks/useStoreInfo'

/**
 * Test suite for LandingPage component
 */
describe('LandingPage', () => {
  const renderWithProviders = (component, mockValue) => {
    useStoreInfo.mockReturnValue(mockValue)
    return render(
      <BrowserRouter>
        <StoreProvider>{component}</StoreProvider>
      </BrowserRouter>
    )
  }

  it('displays loading state', () => {
    renderWithProviders(<LandingPage />, {
      storeInfo: null,
      loading: true,
      error: null,
    })
    expect(screen.getByText('Loading store information...')).toBeInTheDocument()
  })

  it('displays store information when loaded', () => {
    const mockStoreInfo = {
      id: 1,
      name: 'Coffee R Us',
      description: 'The go to store for coffee',
      phone_number: '555-5555',
    }

    renderWithProviders(<LandingPage />, {
      storeInfo: mockStoreInfo,
      loading: false,
      error: null,
    })
    
    expect(screen.getByText(/Welcome to Coffee R Us/)).toBeInTheDocument()
    expect(screen.getByText('The go to store for coffee')).toBeInTheDocument()
    expect(screen.getByText(/555-5555/)).toBeInTheDocument()
  })

  it('displays error message when there is an error', () => {
    renderWithProviders(<LandingPage />, {
      storeInfo: null,
      loading: false,
      error: 'Failed to fetch',
    })
    expect(screen.getByText(/Error: Failed to fetch/)).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    const mockStoreInfo = {
      id: 1,
      name: 'Coffee R Us',
      description: 'The go to store for coffee',
      phone_number: '555-5555',
    }

    renderWithProviders(<LandingPage />, {
      storeInfo: mockStoreInfo,
      loading: false,
      error: null,
    })
    
    expect(screen.getByText('View Products')).toBeInTheDocument()
    expect(screen.getByText('Add New Product')).toBeInTheDocument()
  })
})

