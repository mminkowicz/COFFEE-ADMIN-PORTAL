import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import ProductForm from '../ProductForm'
import { useProducts } from '../../hooks/useProducts'

// Mock the useProducts hook
vi.mock('../../hooks/useProducts')
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  }
})

/**
 * Test suite for ProductForm component
 */
describe('ProductForm', () => {
  const mockCreateProduct = vi.fn()
  const mockNavigate = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    useProducts.mockReturnValue({
      createProduct: mockCreateProduct,
      loading: false,
      error: null,
    })
  })

  const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>)
  }

  it('renders form fields', () => {
    renderWithRouter(<ProductForm />)
    
    expect(screen.getByLabelText(/Product Name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Origin/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Price/i)).toBeInTheDocument()
  })

  it('allows user to input product data', async () => {
    const user = userEvent.setup()
    renderWithRouter(<ProductForm />)
    
    const nameInput = screen.getByLabelText(/Product Name/i)
    const descriptionInput = screen.getByLabelText(/Description/i)
    const originInput = screen.getByLabelText(/Origin/i)
    const priceInput = screen.getByLabelText(/Price/i)
    
    await user.type(nameInput, 'Test Coffee')
    await user.type(descriptionInput, 'Test Description')
    await user.type(originInput, 'Test Origin')
    await user.type(priceInput, '15.00')
    
    expect(nameInput).toHaveValue('Test Coffee')
    expect(descriptionInput).toHaveValue('Test Description')
    expect(originInput).toHaveValue('Test Origin')
    expect(priceInput).toHaveValue('15.00')
  })

  it('shows validation error for empty fields', async () => {
    const user = userEvent.setup()
    renderWithRouter(<ProductForm />)
    
    const submitButton = screen.getByRole('button', { name: /Add Product/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/Product name is required/i)).toBeInTheDocument()
    })
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    mockCreateProduct.mockResolvedValue({
      id: 1,
      name: 'Test Coffee',
      description: 'Test Description',
      origin: 'Test Origin',
      price: 15.0,
    })

    renderWithRouter(<ProductForm />)
    
    await user.type(screen.getByLabelText(/Product Name/i), 'Test Coffee')
    await user.type(screen.getByLabelText(/Description/i), 'Test Description')
    await user.type(screen.getByLabelText(/Origin/i), 'Test Origin')
    await user.type(screen.getByLabelText(/Price/i), '15.00')
    
    const submitButton = screen.getByRole('button', { name: /Add Product/i })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(mockCreateProduct).toHaveBeenCalledWith({
        name: 'Test Coffee',
        description: 'Test Description',
        origin: 'Test Origin',
        price: 15.0,
      })
    })
  })
})

