import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import '../styles/ProductsList.css'

/**
 * ProductsList component
 * Displays all products with search functionality
 */
export default function ProductsList() {
  const { products, loading, error } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')

  // Filter products based on search term using useMemo for performance
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return products
    }
    
    const term = searchTerm.toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.origin.toLowerCase().includes(term)
    )
  }, [products, searchTerm])

  if (loading) {
    return <div className="loading">Loading products...</div>
  }

  if (error) {
    return <div className="error">Error: {error}</div>
  }

  return (
    <div className="products-list-page">
      <div className="products-container">
        <div className="products-header">
          <h1>Products</h1>
          <Link to="/add-product" className="add-product-btn">
            + Add New Product
          </Link>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search products by name, description, or origin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            {searchTerm ? (
              <p>No products found matching "{searchTerm}"</p>
            ) : (
              <p>No products available. Add your first product!</p>
            )}
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="product-card"
              >
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-details">
                  <span className="product-origin">Origin: {product.origin}</span>
                  <span className="product-price">${product.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

