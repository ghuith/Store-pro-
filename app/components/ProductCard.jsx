'use client';

import React, { useState } from 'react'
import { FaStar, FaHeart } from 'react-icons/fa'

function ProductCard({ product, onAddToCart }) {
  const [isFavorite, setIsFavorite] = useState(false)

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)

  return (
    <div className="card product-card h-100">
      {/* Product Image Container */}
      <div className="product-image-container position-relative">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="product-image"
        />

        {/* New Badge */}
        {product.isNew && (
          <span className="badge bg-danger badge-new">NEW</span>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <span
            className="badge"
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              zIndex: 10
            }}
          >
            -{discount}%
          </span>
        )}

        {/* Favorite Button */}
        <button
          className="btn btn-sm position-absolute bottom-0 end-0 m-2"
          style={{
            background: 'rgba(255,255,255,0.9)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            zIndex: 5
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'white'
            e.currentTarget.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.9)'
            e.currentTarget.style.transform = 'scale(1)'
          }}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <FaHeart
            color={isFavorite ? '#ff6b6b' : '#ddd'}
            size={16}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="card-body product-info">
        {/* Stock Status */}
        <div className="mb-2">
          <span className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
        </div>

        {/* Product Name */}
        <h5 className="card-title" style={{ fontWeight: '600', color: '#333' }}>
          {product.name}
        </h5>

        {/* Rating and Reviews */}
        <div className="stars d-flex align-items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              size={14}
              color={i < Math.floor(product.rating) ? '#ffc107' : '#e0e0e0'}
              style={{ marginRight: '3px' }}
            />
          ))}
          <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: '5px' }}>
            ({product.reviews})
          </span>
        </div>

        {/* Description */}
        <p className="card-text text-muted" style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
          {product.description}
        </p>

        {/* Price */}
        <div className="d-flex align-items-center mb-3">
          <span className="product-price">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="old-price">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          className="btn btn-add-cart w-100"
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          style={{
            opacity: product.inStock ? 1 : 0.5,
            cursor: product.inStock ? 'pointer' : 'not-allowed'
          }}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
