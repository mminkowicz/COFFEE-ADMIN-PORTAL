import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import ProductDetail from '../ProductDetail'
import { useProducts } from '../../hooks/useProducts'

// Mock the useProducts hook
vi.mock('../../hooks/useProducts')
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
    useNavigate: () => vi.fn(),
  }
})

/**
 * Test suite for ProductDetail component
 */
describe('ProductDetail', () => {
  const mockProduct = {
    id: 1,
    name: 'Vanilla Bean',
    description: 'Medium Roast, nutty flavor',
    origin: 'Columbia',
    price: 10.0,
  }

  const mockUpdateProduct = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>)
  }

  it('displays loading state', () => {
    useProducts.mockReturnValue({
      products: [],
      updateProduct: mockUpdateProduct,
      loading: true,
      error: null,
    })

    renderWithRouter(<ProductDetail />)
    expect(screen.getByText('Loading product...')).toBeInTheDocument()
  })

  it('displays product details', () => {
    useProducts.mockReturnValue({
      products: [mockProduct],
      updateProduct: mockUpdateProduct,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductDetail />)
    
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('Medium Roast, nutty flavor')).toBeInTheDocument()
    expect(screen.getByText('Columbia')).toBeInTheDocument()
    expect(screen.getByText('$10.00')).toBeInTheDocument()
  })

  it('displays error when product not found', () => {
    useProducts.mockReturnValue({
      products: [],
      updateProduct: mockUpdateProduct,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductDetail />)
    expect(screen.getByText('Product not found')).toBeInTheDocument()
  })

  it('switches to edit mode when edit button is clicked', async () => {
    const user = userEvent.setup()
    useProducts.mockReturnValue({
      products: [mockProduct],
      updateProduct: mockUpdateProduct,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductDetail />)
    
    const editButton = screen.getByText('Edit Product')
    await user.click(editButton)
    
    expect(screen.getByText('Edit Product')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Vanilla Bean')).toBeInTheDocument()
  })

  it('updates product when form is submitted', async () => {
    const user = userEvent.setup()
    mockUpdateProduct.mockResolvedValue({
      ...mockProduct,
      name: 'Updated Name',
    })

    useProducts.mockReturnValue({
      products: [mockProduct],
      updateProduct: mockUpdateProduct,
      loading: false,
      error: null,
    })

    renderWithRouter(<ProductDetail />)
    
    // Enter edit mode
    const editButton = screen.getByText('Edit Product')
    await user.click(editButton)
    
    // Update the name
    const nameInput = screen.getByLabelText(/Product Name/i)
    await user.clear(nameInput)
    await user.type(nameInput, 'Updated Name')
    
    // Submit the form
    const saveButton = screen.getByRole('button', { name: /Save Changes/i })
    await user.click(saveButton)
    
    await waitFor(() => {
      expect(mockUpdateProduct).toHaveBeenCalledWith(1, expect.objectContaining({
        name: 'Updated Name',
      }))
    })
  })
})

