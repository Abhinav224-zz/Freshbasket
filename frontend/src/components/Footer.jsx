import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <h5>🛒 FreshBasket</h5>
            <p>Your one-stop destination for fresh groceries delivered right to your doorstep.</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://www.instagram.com/ab.hinavk01" target="_blank" rel="noopener noreferrer">📷</a>
              <a href="https://www.linkedin.com/in/abhinav-purushothaman-k-76aa06269" target="_blank" rel="noopener noreferrer">💼</a>
            </div>
          </div>
          
          <div>
            <h5>Quick Links</h5>
            <ul style={{ listStyle: 'none' }}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h5>Categories</h5>
            <ul style={{ listStyle: 'none' }}>
              <li><Link to="/products?category=fruits">Fruits</Link></li>
              <li><Link to="/products?category=dairy">Dairy</Link></li>
              <li><Link to="/products?category=meat">Meat & Seafood</Link></li>
              <li><Link to="/products?category=bakery">Bakery</Link></li>
            </ul>
          </div>
          
          <div>
            <h5>Contact Info</h5>
            <div style={{ marginBottom: '0.5rem' }}>📍 123 Fresh Street, Grocery City</div>
            <div style={{ marginBottom: '0.5rem' }}>📞 +91 8113856108</div>
            <div>📧 abhinavpurushothaman994@gmail.com</div>
          </div>
        </div>
        
        <hr style={{ borderColor: '#34495e', margin: '2rem 0' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p>&copy; 2025 FreshBasket. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ color: '#ecf0f1' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#ecf0f1' }}>Terms of Service</a>
            <a href="#" style={{ color: '#ecf0f1' }}>Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
