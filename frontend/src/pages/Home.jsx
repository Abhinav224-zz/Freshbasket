import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import { getProducts } from '../services/api'

const Home = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchParams] = useSearchParams()
  const [showSuccess, setShowSuccess] = useState(false)
  const searchQuery = searchParams.get('search') || ''
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    fetchProducts()
    if (location.state?.paymentSuccess) {
      setShowSuccess(true)
      setTimeout(() => { setShowSuccess(false); navigate('/', { replace: true, state: {} }) }, 5000)
    }
  }, [])

  useEffect(() => {
    let filtered = products
    if (selectedCategory !== 'all') filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
    if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchQuery])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      console.error('Error fetching products:', err)
      if (err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
        setError('Unable to connect to the server. The backend might be starting up (Render free tier takes ~30 seconds to wake up). Please wait a moment and refresh the page.')
      } else if (err.response?.status === 502) {
        setError('Backend server is currently unavailable. Please wait a moment for it to wake up (Render free tier) and try again.')
      } else {
        setError(`Failed to fetch products: ${err.message || 'Unknown error'}`)
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>⏳ Loading...</div>
  if (error) return <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', margin: '1rem' }}>{error}</div>

  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '4rem 1rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Fresh Groceries</h1>
          <button onClick={() => navigate('/products')} style={{ padding: '0.75rem 1.5rem', background: 'white', color: '#667eea', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>Shop Now</button>
        </div>
      </section>

      {showSuccess && (
        <div style={{ background: '#d4edda', color: '#155724', padding: '1.5rem', textAlign: 'center', maxWidth: '1200px', margin: '2rem auto', borderRadius: '4px' }}>
          <h4>🎉 Payment Successful!</h4>
          <p>Order ID: {location.state?.orderId}</p>
          <p>Total: ₹{location.state?.total?.toFixed(2)}</p>
        </div>
      )}

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
        <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

        {searchQuery && (
          <div style={{ marginBottom: '2rem' }}>
            <h4>Search Results for "{searchQuery}"</h4>
            <p style={{ color: '#666' }}>{filteredProducts.length} product(s) found</p>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <h4>No products found</h4>
            <p style={{ color: '#666' }}>{searchQuery ? `No results for "${searchQuery}"` : 'No products in this category'}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
