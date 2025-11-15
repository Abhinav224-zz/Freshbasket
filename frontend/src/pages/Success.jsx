import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Success = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { orderId, total } = location.state || {}

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem', textAlign: 'center' }}>
      <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>✅</span>
      <h1 style={{ marginBottom: '1rem' }}>Order Placed Successfully!</h1>
      <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '1.5rem' }}>
        Thank you for your order. We've received your payment and will prepare your items.
      </p>
      
      {orderId && (
        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'inline-block' }}>
          <p style={{ margin: '0.5rem 0' }}><strong>Order ID:</strong> {orderId}</p>
          <p style={{ margin: '0.5rem 0' }}><strong>Total Amount:</strong> ₹{total?.toFixed(2)}</p>
        </div>
      )}

      <p style={{ color: '#666', marginBottom: '2rem' }}>
        You will receive an email confirmation with your order details and tracking information.
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={() => navigate('/')} style={{ padding: '0.75rem 1.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>Continue Shopping</button>
        <button onClick={() => navigate('/cart')} style={{ padding: '0.75rem 1.5rem', background: 'white', color: '#667eea', border: '1px solid #667eea', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>View Cart</button>
      </div>
    </div>
  )
}

export default Success