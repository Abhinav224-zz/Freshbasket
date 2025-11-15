import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/api'

const Products = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 })
  const searchQuery = searchParams.get('search') || ''

  const categories = [
    { id: 'all', name: 'All', icon: '🛒' },
    { id: 'fruits', name: 'Fruits', icon: '🍎' },
    { id: 'vegetables', name: 'Vegetables', icon: '🥕' },
    { id: 'dairy', name: 'Dairy', icon: '🥛' },
    { id: 'bakery', name: 'Bakery', icon: '🍞' },
    { id: 'meat', name: 'Meat', icon: '🥩' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' }
  ]

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    let filtered = products
    if (selectedCategory !== 'all') filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
    if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max)
    
    if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price)
    else filtered.sort((a, b) => a.name.localeCompare(b.name))
    
    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchQuery, sortBy, priceRange])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      setError('Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>⏳ Loading...</div>
  if (error) return <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', margin: '1rem' }}>{error}</div>

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', paddingTop: '80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
        <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Browse Products</h2>
          <p style={{ color: '#666', margin: 0 }}>Showing {filteredProducts.length} of {products.length} products {searchQuery && `for "${searchQuery}"`}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
          <div>
            <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h5 style={{ margin: 0 }}>🔍 Filters</h5>
                <button onClick={() => { setSelectedCategory('all'); setPriceRange({ min: 0, max: 1000 }); setSortBy('name') }} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', fontSize: '0.9rem' }}>Clear</button>
              </div>
              <div>
                <h6 style={{ marginBottom: '0.75rem' }}>Categories</h6>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {categories.map(cat => (
                    <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} style={{ padding: '0.5rem', textAlign: 'left', background: selectedCategory === cat.id ? '#667eea' : '#f0f0f0', color: selectedCategory === cat.id ? 'white' : 'black', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h6 style={{ marginBottom: '0.75rem' }}>📄 Sort By</h6>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.9rem' }}>
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div>
            {filteredProducts.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
              </div>
            ) : (
              <div style={{ background: 'white', borderRadius: '8px', padding: '3rem', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h4>No products found</h4>
                <p style={{ color: '#666' }}>{searchQuery ? `No results for "${searchQuery}"` : 'Try adjusting your filters'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
