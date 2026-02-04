import React from 'react'
import ProductCard from './ProductCard'
import { FaStar } from 'react-icons/fa'

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="row g-4 products-container">
      {products.map((product) => (
        <div key={product.id} className="col-md-6 col-lg-4">
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
          />
        </div>
      ))}
    </div>
  )
}

// Skeleton Loader Component
ProductGrid.Skeleton = function Skeleton() {
  return (
    <div className="row g-4">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="col-md-6 col-lg-4">
          <div className="card skeleton-card" style={{ border: 'none' }}>
            <div
              className="skeleton-loader"
              style={{
                height: '250px',
                borderRadius: '8px',
                marginBottom: '15px'
              }}
            ></div>
            <div
              className="skeleton-loader"
              style={{
                height: '20px',
                marginBottom: '10px',
                borderRadius: '4px'
              }}
            ></div>
            <div
              className="skeleton-loader"
              style={{
                height: '16px',
                marginBottom: '15px',
                borderRadius: '4px',
                width: '60%'
              }}
            ></div>
            <div
              className="skeleton-loader"
              style={{
                height: '40px',
                borderRadius: '4px'
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductGrid
