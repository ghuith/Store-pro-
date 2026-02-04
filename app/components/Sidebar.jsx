'use client';

import React from 'react'

function Sidebar({ selectedCategory, onCategoryChange, priceRange, onPriceRangeChange }) {
  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'fashion', label: 'Fashion' }
  ]

  return (
    <div className="filter-section">
      {/* Category Filter */}
      <div className="mb-4">
        <h5>Categories</h5>
        {categories.map((cat) => (
          <div key={cat.id} className="form-check filter-option">
            <input
              className="form-check-input"
              type="radio"
              name="category"
              id={`category-${cat.id}`}
              value={cat.id}
              checked={selectedCategory === cat.id}
              onChange={(e) => onCategoryChange(e.target.value)}
              style={{ cursor: 'pointer' }}
            />
            <label
              className="form-check-label"
              htmlFor={`category-${cat.id}`}
              style={{ cursor: 'pointer', fontWeight: '500' }}
            >
              {cat.label}
            </label>
          </div>
        ))}
      </div>

      {/* Price Range Filter */}
      <div className="mb-4">
        <h5>Price Range</h5>
        <div className="d-flex gap-2 align-items-center mb-3">
          <input
            type="number"
            className="form-control form-control-sm"
            placeholder="Min"
            value={priceRange[0]}
            onChange={(e) => onPriceRangeChange([parseInt(e.target.value), priceRange[1]])}
            style={{ borderRadius: '6px' }}
          />
          <span>-</span>
          <input
            type="number"
            className="form-control form-control-sm"
            placeholder="Max"
            value={priceRange[1]}
            onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
            style={{ borderRadius: '6px' }}
          />
        </div>

        {/* Price Slider */}
        <input
          type="range"
          className="form-range"
          min="0"
          max="500"
          value={priceRange[1]}
          onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
          style={{
            accentColor: '#667eea',
            height: '6px'
          }}
        />
        <div className="text-muted" style={{ fontSize: '0.9rem', marginTop: '10px' }}>
          ${priceRange[0]} - ${priceRange[1]}
        </div>
      </div>

      {/* Popular Brands */}
      <div>
        <h5>Brands</h5>
        {['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony'].map((brand) => (
          <div key={brand} className="form-check filter-option">
            <input
              className="form-check-input"
              type="checkbox"
              id={`brand-${brand}`}
              style={{ cursor: 'pointer' }}
            />
            <label
              className="form-check-label"
              htmlFor={`brand-${brand}`}
              style={{ cursor: 'pointer', fontWeight: '500' }}
            >
              {brand}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sidebar
