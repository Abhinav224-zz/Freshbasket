import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/api'

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: '', paymentMethod: 'razorpay' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address || !formData.city) {
        throw new Error('Please fill in all required fields')
      }
      await new Promise(resolve => setTimeout(resolve, 2000))
      const orderId = `ORD${Date.now()}`
      const orderData = { ...formData, items, total: getTotalPrice(), orderId, status: 'confirmed', createdAt: new Date().toISOString() }
      try {
        await createOrder(orderData)
      } catch (err) {}
      clearCart()
      navigate('/', { state: { paymentSuccess: true, orderId, total: getTotalPrice() } })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem', textAlign: 'center' }}>
        <div style={{ background: '#e7f3ff', color: '#0066cc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
          Your cart is empty. Please add items before checkout.
        </div>
        <button onClick={() => navigate('/')} style={{ padding: '0.75rem 1.5rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Continue Shopping</button>
      </div>
    )
  }

  const inputStyle = { width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', marginBottom: '0.5rem' }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Checkout</h2>
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>{error}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eee' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Shipping Information</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>First Name *</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Last Name *</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required style={inputStyle} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Address *</label>
              <textarea name="address" rows="3" value={formData.address} onChange={handleInputChange} required style={inputStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>City *</label>
                <input type="text" name="city" value={formData.city} onChange={handleInputChange} required style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>State</label>
                <input type="text" name="state" value={formData.state} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>PIN Code</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} style={inputStyle} />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Payment Method</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleInputChange} style={inputStyle}>
                <option value="razorpay">Razorpay (Card, UPI, Net Banking)</option>
              </select>
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>
              {loading ? 'Processing...' : `Pay ₹${getTotalPrice().toFixed(2)}`}
            </button>
          </form>
        </div>

        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{item.name} x {item.quantity}</span>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr style={{ margin: '1rem 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem' }}>
            <span>Total:</span>
            <span>₹{getTotalPrice().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout