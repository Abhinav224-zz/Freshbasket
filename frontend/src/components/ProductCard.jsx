import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div style={{ position: 'relative' }}>
        <img src={product.image} alt={product.name} className="product-image" />
        <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem' }}>
          <span className="badge bg-success">{product.discount || 0}% OFF</span>
        </div>
      </div>
      
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column' }}>
        <h5 className="product-title">{product.name}</h5>
        <p className="product-description">{product.description}</p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <span className="product-price">₹{product.price}</span>
            {product.originalPrice && (
              <span style={{ textDecoration: 'line-through', marginLeft: '0.5rem', color: '#7f8c8d' }}>
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <div style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>
            ⭐ {product.rating || 4.5}
          </div>
        </div>
        
        <button className="btn btn-primary" onClick={handleAddToCart} style={{ marginTop: 'auto' }}>
          🛒 Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
