import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Navigation from '../Navigation'

/**
 * Test suite for Navigation component
 */
describe('Navigation', () => {
  const renderWithRouter = (component) => {
    return render(<BrowserRouter>{component}</BrowserRouter>)
  }

  it('renders navigation links', () => {
    renderWithRouter(<Navigation />)
    
    expect(screen.getByText('Coffee Admin')).toBeInTheDocument()
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(screen.getByText('Add Product')).toBeInTheDocument()
  })

  it('has correct href attributes for links', () => {
    renderWithRouter(<Navigation />)
    
    const homeLink = screen.getByText('Home').closest('a')
    const productsLink = screen.getByText('Products').closest('a')
    const addProductLink = screen.getByText('Add Product').closest('a')
    
    expect(homeLink).toHaveAttribute('href', '/')
    expect(productsLink).toHaveAttribute('href', '/products')
    expect(addProductLink).toHaveAttribute('href', '/add-product')
  })
})

