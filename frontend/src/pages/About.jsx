import React from 'react'

const About = () => {
  const features = [
    { icon: '🌿', title: 'Fresh & Organic', desc: 'Freshest products from local farms' },
    { icon: '🚚', title: 'Fast Delivery', desc: 'Same-day delivery available' },
    { icon: '⭐', title: 'Quality Guarantee', desc: '100% satisfaction guaranteed' },
    { icon: '📞', title: '24/7 Support', desc: 'Always here to help' }
  ]

  const values = [
    { title: 'Quality First', desc: 'Never compromise on product quality' },
    { title: 'Customer Focus', desc: 'Your satisfaction is our priority' },
    { title: 'Sustainability', desc: 'Eco-friendly practices' },
    { title: 'Community', desc: 'Support local businesses' },
    { title: 'Innovation', desc: 'Continuously improve service' }
  ]

  const stats = [
    { num: '10,000+', label: 'Happy Customers' },
    { num: '500+', label: 'Products' },
    { num: '50+', label: 'Local Partners' },
    { num: '99%', label: 'Satisfaction' }
  ]

  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '4rem 1rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>About FreshBasket</h1>
          <p style={{ fontSize: '1.1rem' }}>Your trusted partner for fresh groceries</p>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Our Mission</h2>
          <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            We believe everyone deserves fresh, high-quality groceries delivered to their doorstep. Our mission is to make grocery shopping convenient, reliable, and enjoyable.
          </p>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Why Choose FreshBasket?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: '#f9f9f9', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{f.icon}</div>
                <h5 style={{ marginBottom: '0.5rem' }}>{f.title}</h5>
                <p style={{ color: '#666', margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Our Story</h3>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              FreshBasket was founded in 2024 to revolutionize grocery shopping. We noticed busy families struggling to find time for shopping while maintaining healthy lifestyles.
            </p>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              Our founders created a solution to bring the grocery store experience directly to your home. Today, we serve thousands of satisfied customers.
            </p>
            <p style={{ color: '#666' }}>
              We're committed to supporting local farmers and suppliers, ensuring quality products and excellent service.
            </p>
          </div>
          <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px' }}>
            <h4 style={{ marginBottom: '1rem' }}>Our Values</h4>
            {values.map((v, i) => (
              <div key={i} style={{ marginBottom: '1rem' }}>
                <strong>{v.title}:</strong> {v.desc}
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '2rem' }}>By The Numbers</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {stats.map((s, i) => (
              <div key={i}>
                <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>{s.num}</h3>
                <p style={{ color: '#666' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
