import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart()
  const navigate = useNavigate()

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) removeFromCart(productId)
    else updateQuantity(productId, newQuantity)
  }

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem', textAlign: 'center' }}>
        <div style={{ padding: '2rem' }}>
          <span style={{ fontSize: '4rem', color: '#ccc' }}>🛒</span>
          <h3 style={{ marginTop: '1rem' }}>Your cart is empty</h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Add items to your cart to get started</p>
          <button onClick={() => navigate('/')} style={{ padding: '0.75rem 1.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>Continue Shopping</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Shopping Cart</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', marginBottom: '1rem', alignItems: 'center' }}>
              <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
              <div style={{ flex: 1 }}>
                <h5 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h5>
                <p style={{ color: '#666', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>{item.description}</p>
                <p style={{ fontWeight: 'bold', margin: 0 }}>₹{item.price}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} style={{ padding: '0.5rem 0.75rem', border: '1px solid #ddd', background: 'white', cursor: 'pointer', borderRadius: '4px' }}>−</button>
                <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} style={{ padding: '0.5rem 0.75rem', border: '1px solid #ddd', background: 'white', cursor: 'pointer', borderRadius: '4px' }}>+</button>
              </div>
              <div style={{ textAlign: 'right', minWidth: '100px' }}>
                <h5 style={{ margin: '0 0 0.5rem 0' }}>₹{(item.price * item.quantity).toFixed(2)}</h5>
                <button onClick={() => removeFromCart(item.id)} style={{ padding: '0.5rem 0.75rem', border: '1px solid #ddd', background: '#ffe6e6', color: '#d32f2f', cursor: 'pointer', borderRadius: '4px' }}>🗑️</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
          <h4 style={{ marginBottom: '1rem' }}>Order Summary</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Subtotal ({items.length} items):</span>
            <span>₹{getTotalPrice().toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Delivery:</span>
            <span>Free</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Tax:</span>
            <span>₹0.00</span>
          </div>
          <hr style={{ margin: '1rem 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
            <span>Total:</span>
            <span>₹{getTotalPrice().toFixed(2)}</span>
          </div>
          <button onClick={() => navigate('/checkout')} style={{ width: '100%', padding: '0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', marginBottom: '0.5rem' }}>Checkout</button>
          <button onClick={() => navigate('/')} style={{ width: '100%', padding: '0.75rem', background: 'white', color: '#667eea', border: '1px solid #667eea', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>Continue Shopping</button>
        </div>
      </div>
    </div>
  )
}

export default Cart