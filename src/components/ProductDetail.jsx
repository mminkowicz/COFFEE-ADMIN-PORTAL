import { useState, useEffect, useId } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import '../styles/ProductDetail.css'

/**
 * ProductDetail component
 * Displays product details and allows editing
 */
export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, updateProduct, loading, error } = useProducts()
  
  // Generate unique IDs for form inputs using useId hook
  const nameId = useId()
  const descriptionId = useId()
  const originId = useId()
  const priceId = useId()

  const product = products.find((p) => p.id === parseInt(id))

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
  })
  const [formError, setFormError] = useState('')

  // Initialize form data when product is found
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        origin: product.origin,
        price: product.price.toString(),
      })
    }
  }, [product])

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
      
      await updateProduct(parseInt(id), productData)
      setIsEditing(false)
      setFormError('')
    } catch (err) {
      setFormError(err.message || 'Failed to update product')
    }
  }

  // Handle cancel edit
  const handleCancel = () => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        origin: product.origin,
        price: product.price.toString(),
      })
    }
    setIsEditing(false)
    setFormError('')
  }

  if (loading) {
    return <div className="loading">Loading product...</div>
  }

  if (error && !product) {
    return <div className="error">Error: {error}</div>
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="error">Product not found</div>
        <button onClick={() => navigate('/products')} className="back-btn">
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="product-detail-page">
      <div className="detail-container">
        <button onClick={() => navigate('/products')} className="back-btn">
          ← Back to Products
        </button>

        {isEditing ? (
          <div className="edit-form-container">
            <h1>Edit Product</h1>
            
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
                />
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading} className="submit-btn">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="product-detail">
            <div className="detail-header">
              <h1>{product.name}</h1>
              <button
                onClick={() => setIsEditing(true)}
                className="edit-btn"
              >
                Edit Product
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-section">
                <h2>Description</h2>
                <p>{product.description}</p>
              </div>

              <div className="detail-section">
                <h2>Origin</h2>
                <p>{product.origin}</p>
              </div>

              <div className="detail-section">
                <h2>Price</h2>
                <p className="price">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

