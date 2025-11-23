import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import ProductsList from '../ProductsList'
import { useProducts } from '../../hooks/useProducts'

// Mock the useProducts hook
vi.mock('../../hooks/useProducts')

/**
 * Test suite for ProductsList component
 */
describe('ProductsList', () => {
  const mockProducts = [
    {
      id: 1,
      name: 'Vanilla Bean',
      description: 'Medium Roast, nutty flavor',
      origin: 'Columbia',
      price: 10.0,
    },
    {
      id: 2,
      name: 'House Blend',
      description: 'Dark Roast, Rich flavor',
      origin: 'Vietnam',
      price: 12.0,
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>)
  }

  it('displays loading state', () => {
    useProducts.mockReturnValue({
      products: [],
      loading: true,
      error: null,
    })

    renderWithRouter(<ProductsList />)
    expect(screen.getByText('Loading products...')).toBeInTheDocument()
  })

  it('displays products when loaded', () => {
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductsList />)
    
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('House Blend')).toBeInTheDocument()
    expect(screen.getByText('Medium Roast, nutty flavor')).toBeInTheDocument()
  })

  it('displays error message when there is an error', () => {
    useProducts.mockReturnValue({
      products: [],
      loading: false,
      error: 'Failed to fetch',
    })

    renderWithRouter(<ProductsList />)
    expect(screen.getByText(/Error: Failed to fetch/)).toBeInTheDocument()
  })

  it('filters products based on search term', async () => {
    const user = userEvent.setup()
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductsList />)
    
    const searchInput = screen.getByPlaceholderText(/Search products/i)
    await user.type(searchInput, 'Vanilla')
    
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.queryByText('House Blend')).not.toBeInTheDocument()
  })

  it('displays message when no products match search', async () => {
    const user = userEvent.setup()
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductsList />)
    
    const searchInput = screen.getByPlaceholderText(/Search products/i)
    await user.type(searchInput, 'NonExistent')
    
    expect(screen.getByText(/No products found matching/i)).toBeInTheDocument()
  })

  it('renders add product button', () => {
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductsList />)
    expect(screen.getByText('+ Add New Product')).toBeInTheDocument()
  })
})

