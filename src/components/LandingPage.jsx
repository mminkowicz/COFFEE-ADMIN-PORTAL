import { Link } from 'react-router-dom'
import { useStoreContext } from '../context/StoreContext'
import '../styles/LandingPage.css'

/**
 * Landing page component
 * Displays store information and welcome message
 */
export default function LandingPage() {
  const { storeInfo, loading, error } = useStoreContext()

  if (loading) {
    return <div className="loading">Loading store information...</div>
  }

  if (error) {
    return <div className="error">Error: {error}</div>
  }

  return (
    <div className="landing-page">
      <div className="landing-container">
        <h1 className="landing-title">Welcome to {storeInfo?.name || 'Coffee Admin Portal'}</h1>
        <div className="landing-content">
          <div className="store-info-card">
            <h2>About Our Store</h2>
            <p className="store-description">
              {storeInfo?.description || 'Your go-to destination for premium coffee products'}
            </p>
            <div className="store-details">
              <p>
                <strong>Phone:</strong> {storeInfo?.phone_number || 'N/A'}
              </p>
            </div>
          </div>
          
          <div className="landing-actions">
            <h2>Get Started</h2>
            <div className="action-buttons">
              <Link to="/products" className="action-btn primary">
                View Products
              </Link>
              <Link to="/add-product" className="action-btn secondary">
                Add New Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

