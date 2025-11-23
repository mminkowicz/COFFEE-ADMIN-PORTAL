import { useState, useId } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import '../styles/ProductForm.css'

/**
 * ProductForm component for adding new products
 * Uses useId hook for form accessibility
 */
export default function ProductForm() {
  const navigate = useNavigate()
  const { createProduct, loading, error } = useProducts()
  
  // Generate unique IDs for form inputs using useId hook
  const nameId = useId()
  const descriptionId = useId()
  const originId = useId()
  const priceId = useId()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
  })

  const [formError, setFormError] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setFormError('')
  }

  // Validate form data
  const validateForm = () => {
    if (!formData.name.trim()) {
      setFormError('Product name is required')
      return false
    }
    if (!formData.description.trim()) {
      setFormError('Description is required')
      return false
    }
    if (!formData.origin.trim()) {
      setFormError('Origin is required')
      return false
    }
    const price = parseFloat(formData.price)
    if (isNaN(price) || price <= 0) {
      setFormError('Price must be a positive number')
      return false
    }
    return true
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
      }
      
      await createProduct(productData)
      // Reset form and navigate to products page
      setFormData({
        name: '',
        description: '',
        origin: '',
        price: '',
      })
      navigate('/products')
    } catch (err) {
      setFormError(err.message || 'Failed to create product')
    }
  }

  return (
    <div className="product-form-page">
      <div className="form-container">
        <h1>Add New Product</h1>
        
        {(error || formError) && (
          <div className="error-message">{error || formError}</div>
        )}

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor={nameId}>Product Name</label>
            <input
              type="text"
              id={nameId}
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Vanilla Bean"
            />
          </div>

          <div className="form-group">
            <label htmlFor={descriptionId}>Description</label>
            <textarea
              id={descriptionId}
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="e.g., Medium Roast, nutty flavor"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label htmlFor={originId}>Origin</label>
            <input
              type="text"
              id={originId}
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              required
              placeholder="e.g., Columbia"
            />
          </div>

          <div className="form-group">
            <label htmlFor={priceId}>Price ($)</label>
            <input
              type="number"
              id={priceId}
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              placeholder="e.g., 10.00"
            />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Adding...' : 'Add Product'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

