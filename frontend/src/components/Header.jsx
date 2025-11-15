import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const { getTotalItems } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMenuOpen(false)
  }

  return (
    <nav style={{ background: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '1rem 0', position: 'fixed', top: 0, width: '100%', zIndex: 1000 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea', textDecoration: 'none' }}>
          🛒 FreshBasket
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flex: 1, marginLeft: '2rem' }}>
          <Link to="/" style={{ fontWeight: '600', color: '#333', textDecoration: 'none' }}>HOME</Link>
          <Link to="/products" style={{ fontWeight: '600', color: '#333', textDecoration: 'none' }}>PRODUCTS</Link>
          <Link to="/about" style={{ fontWeight: '600', color: '#333', textDecoration: 'none' }}>ABOUT</Link>
          <Link to="/contact" style={{ fontWeight: '600', color: '#333', textDecoration: 'none' }}>CONTACT</Link>
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginRight: '1rem' }}>
          <input
            type="search"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '180px', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.9rem' }}
          />
          <button type="submit" style={{ padding: '0.5rem 0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>🔍</button>
        </form>

        <Link to="/cart" style={{ position: 'relative', marginRight: '1.5rem', fontSize: '1.5rem', textDecoration: 'none' }}>
          🛒
          {getTotalItems() > 0 && (
            <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#e74c3c', color: 'white', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>{getTotalItems()}</span>
          )}
        </Link>

        {isAuthenticated ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}
            >
              👤 {user?.name}
            </button>
            {showDropdown && (
              <div style={{ position: 'absolute', top: '100%', right: 0, background: 'white', border: '1px solid #ddd', borderRadius: '4px', minWidth: '150px', zIndex: 100, marginTop: '0.5rem' }}>
                <button
                  onClick={handleLogout}
                  style={{ width: '100%', padding: '0.75rem 1rem', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '0.95rem', color: '#333' }}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/login" style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Login</Link>
            <Link to="/register" style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Sign Up</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Header
