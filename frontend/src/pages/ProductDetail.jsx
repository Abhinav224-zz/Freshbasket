import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductById } from '../services/api'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const data = await getProductById(id)
        setProduct(data)
      } catch (err) {
        setError('Product not found')
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  const addItems = (qty, action) => {
    for (let i = 0; i < qty; i++) addToCart(product)
    navigate(action)
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>⏳ Loading...</div>
  if (error || !product) return <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}><div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>{error}</div><button onClick={() => navigate('/')} style={{ padding: '0.75rem 1.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>← Back</button></div>

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <button onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', background: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', marginBottom: '2rem' }}>← Back</button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '8px' }} />
          {product.discount && <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#27ae60', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', fontWeight: 'bold' }}>{product.discount}% OFF</div>}
        </div>

        <div>
          <h1 style={{ marginBottom: '1rem' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
            <span>⭐ 4.5 (123 reviews)</span>
            <span style={{ background: '#f0f0f0', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.9rem' }}>{product.category}</span>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ color: '#d32f2f', marginBottom: '0.5rem' }}>₹{product.price.toLocaleString('en-IN')}</h2>
            {product.originalPrice && (
              <div>
                <span style={{ textDecoration: 'line-through', color: '#999', marginRight: '1rem' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
                <span style={{ color: '#27ae60', fontWeight: 'bold' }}>Save ₹{(product.originalPrice - product.price).toFixed(2)}</span>
              </div>
            )}
          </div>

          <p style={{ color: '#666', marginBottom: '1.5rem' }}>{product.description}</p>

          <div style={{ marginBottom: '1.5rem' }}>
            <div>✓ Fresh and high quality</div>
            <div>✓ Fast delivery available</div>
            <div>✓ Money-back guarantee</div>
            <div>✓ 24/7 customer support</div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'block' }}>Quantity:</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'fit-content', border: '1px solid #ddd', borderRadius: '4px' }}>
              <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} style={{ padding: '0.5rem 0.75rem', border: 'none', background: 'none', cursor: 'pointer' }}>−</button>
              <span style={{ padding: '0.5rem 1rem', borderLeft: '1px solid #ddd', borderRight: '1px solid #ddd' }}>{quantity}</span>
              <button onClick={() => quantity < 10 && setQuantity(quantity + 1)} style={{ padding: '0.5rem 0.75rem', border: 'none', background: 'none', cursor: 'pointer' }}>+</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => addItems(quantity, '/cart')} style={{ flex: 1, padding: '0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>🛒 Add to Cart</button>
            <button onClick={() => addItems(quantity, '/checkout')} style={{ flex: 1, padding: '0.75rem', background: 'white', color: '#667eea', border: '1px solid #667eea', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail