import { Link, useLocation } from 'react-router-dom'
import '../styles/Navigation.css'

/**
 * Navigation component for the admin portal
 * Provides links to all main pages
 */
export default function Navigation() {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Coffee Admin
        </Link>
        <ul className="nav-links">
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className={location.pathname === '/products' ? 'active' : ''}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/add-product"
              className={location.pathname === '/add-product' ? 'active' : ''}
            >
              Add Product
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

