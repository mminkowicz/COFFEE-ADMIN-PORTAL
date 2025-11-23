import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Navigation from './components/Navigation'
import LandingPage from './components/LandingPage'
import ProductsList from './components/ProductsList'
import ProductForm from './components/ProductForm'
import ProductDetail from './components/ProductDetail'
import './App.css'

/**
 * Main App component
 * Sets up routing and provides store context to all child components
 */
function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/products" element={<ProductsList />} />
              <Route path="/add-product" element={<ProductForm />} />
              <Route path="/products/:id" element={<ProductDetail />} />
            </Routes>
          </main>
        </div>
      </Router>
    </StoreProvider>
  )
}

export default App
