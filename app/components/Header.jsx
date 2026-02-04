'use client';

import React, { useState } from 'react'
import { FaShoppingCart, FaSearch } from 'react-icons/fa'

function Header({ cartCount, onSearchChange, onCartClick }) {
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchValue(value)
    onSearchChange(value)
  }

  return (
    <header className="header sticky-top" style={{ zIndex: 999 }}>
      <div className="container-fluid py-3">
        <div className="row align-items-center">
          <div className="col-md-4">
            <h1 className="mb-0" style={{ fontSize: '2rem', fontWeight: '800' }}>
              Store Pro
            </h1>
          </div>

          <div className="col-md-4">
            <div className="search-bar d-flex align-items-center">
              <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={searchValue}
                onChange={handleSearch}
                style={{
                  borderRadius: '8px',
                  borderColor: 'rgba(255,255,255,0.3)',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  paddingLeft: '40px'
                }}
              />
              <FaSearch
                style={{
                  position: 'absolute',
                  marginLeft: '12px',
                  color: 'rgba(255,255,255,0.7)'
                }}
              />
            </div>
          </div>

          <div className="col-md-4 text-end">
            <div className="position-relative d-inline-block">
              <button
                className="btn btn-light rounded-circle position-relative"
                style={{ 
                  width: '45px', 
                  height: '45px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={onCartClick}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <FaShoppingCart size={20} />
                {cartCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                    style={{
                      backgroundColor: '#ff6b6b',
                      transform: 'translate(-50%, -50%)',
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

// Add pulse animation style
const style = document.createElement('style')
style.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.15); }
  }
`
if (typeof document !== 'undefined' && !document.head.querySelector('style[data-pulse]')) {
  style.setAttribute('data-pulse', 'true')
  document.head.appendChild(style)
}

export default Header
