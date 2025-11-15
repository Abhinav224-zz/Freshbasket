import React from 'react'

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'fruits', name: 'Fruits & Vegetables' },
    { id: 'dairy', name: 'Dairy Products' },
    { id: 'meat', name: 'Meat & Seafood' },
    { id: 'bakery', name: 'Bakery' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'snacks', name: 'Snacks' },
    { id: 'household', name: 'Household' }
  ]

  return (
    <div className="category-filter">
      <h4 style={{ marginBottom: '2rem', textAlign: 'center' }}>Shop by Category</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              border: selectedCategory === category.id ? 'none' : '1px solid #bdc3c7',
              background: selectedCategory === category.id ? '#27ae60' : 'white',
              color: selectedCategory === category.id ? 'white' : '#333',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter