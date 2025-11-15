import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSubmitted(false)
    setError(false)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ access_key: '0db4cf01-bddb-4fc2-a847-a78684fb0841', ...formData })
      })
      const result = await response.json()
      if (result.success) {
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setError(true)
      }
    } catch (err) {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { icon: '📍', title: 'Address', text: '123 Fresh Street, Grocery City, GC 12345' },
    { icon: '📞', title: 'Phone', text: '+91 8113856108' },
    { icon: '📧', title: 'Email', text: 'support@freshbasket.com' },
    { icon: '⏰', title: 'Hours', text: 'Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-4PM' }
  ]

  const faqs = [
    { q: 'How fast is delivery?', a: 'Same-day delivery for orders before 2 PM' },
    { q: 'Not satisfied?', a: '100% satisfaction guarantee. Contact us for returns' },
    { q: 'Delivery area?', a: 'We deliver within 20 miles of our location' },
    { q: 'Track order?', a: 'SMS and email updates throughout delivery' }
  ]

  const inputStyle = { width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem', marginBottom: '0.5rem' }

  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '4rem 1rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Contact Us</h1>
          <p style={{ fontSize: '1.1rem' }}>We'd love to hear from you!</p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div style={{ background: 'white', borderRadius: '8px', padding: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Send us a Message</h3>
            
            {submitted && <div style={{ background: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>Thank you! We'll get back to you soon.</div>}
            {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>Something went wrong. Please try again.</div>}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Your name" style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Your email" style={inputStyle} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subject *</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required placeholder="Subject" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message *</label>
                <textarea name="message" rows="5" value={formData.message} onChange={handleInputChange} required placeholder="Your message" style={inputStyle} />
              </div>
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '0.75rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>
                {loading ? 'Sending...' : '📤 Send Message'}
              </button>
            </form>
          </div>

          <div>
            <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h4 style={{ marginBottom: '1rem' }}>Get in Touch</h4>
              {contactInfo.map((info, i) => (
                <div key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{info.icon}</span>
                  <div>
                    <h6 style={{ margin: '0 0 0.25rem 0' }}>{info.title}</h6>
                    <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>{info.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h5 style={{ marginBottom: '1rem' }}>FAQs</h5>
              {faqs.map((faq, i) => (
                <div key={i} style={{ marginBottom: '1rem' }}>
                  <h6 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>{faq.q}</h6>
                  <p style={{ color: '#666', margin: 0, fontSize: '0.85rem' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
