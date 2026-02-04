'use client';

import React from 'react'
import { FaTrash, FaMinus, FaPlus, FaTimes } from 'react-icons/fa'

function Cart({ show, cartItems, onClose, onUpdateQuantity, onRemoveItem }) {
  const getTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1))
    }, 0)
  }

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.price * (item.quantity || 1)
    }, 0)
  }

  const getTax = () => {
    return getSubtotal() * 0.1
  }

  const getGrandTotal = () => {
    return getSubtotal() + getTax()
  }

  if (!show) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay"
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 999,
          animation: 'fadeIn 0.3s ease'
        }}
      />

      {/* Cart Modal */}
      <div
        className="cart-modal"
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          width: '450px',
          height: '100vh',
          backgroundColor: 'white',
          zIndex: 1000,
          overflowY: 'auto',
          boxShadow: '-4px 0 15px rgba(0,0,0,0.2)',
          animation: 'slideInRight 0.3s ease'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#f8f9fa'
          }}
        >
          <h4 style={{ margin: 0, fontWeight: '600' }}>Shopping Cart</h4>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Cart Items */}
        <div style={{ padding: '20px' }}>
          {cartItems.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: '#999'
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div>
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '15px',
                    padding: '15px',
                    borderBottom: '1px solid #e0e0e0',
                    marginBottom: '10px',
                    animation: 'slideInLeft 0.3s ease'
                  }}
                >
                  {/* Product Image */}
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />

                  {/* Product Details */}
                  <div style={{ flex: 1 }}>
                    <h6 style={{ margin: '0 0 5px 0', fontWeight: '600' }}>
                      {item.name}
                    </h6>
                    <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '0.9rem' }}>
                      ${item.price.toFixed(2)} each
                    </p>

                    {/* Quantity Controls */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: 'fit-content',
                        border: '1px solid #e0e0e0',
                        borderRadius: '4px',
                        padding: '4px'
                      }}
                    >
                      <button
                        onClick={() => onUpdateQuantity(index, (item.quantity || 1) - 1)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px 8px',
                          color: '#666'
                        }}
                      >
                        <FaMinus size={12} />
                      </button>
                      <span style={{ minWidth: '20px', textAlign: 'center' }}>
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(index, (item.quantity || 1) + 1)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px 8px',
                          color: '#666'
                        }}
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(index)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ff6b6b',
                      cursor: 'pointer',
                      fontSize: '18px',
                      padding: 0
                    }}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: '20px',
              borderTop: '1px solid #e0e0e0',
              marginTop: '20px'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px'
              }}
            >
              <span>Subtotal:</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '15px',
                paddingBottom: '15px',
                borderBottom: '1px solid #e0e0e0'
              }}
            >
              <span>Tax (10%):</span>
              <span>${getTax().toFixed(2)}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '15px'
              }}
            >
              <span>Total:</span>
              <span style={{ color: '#667eea' }}>
                ${getGrandTotal().toFixed(2)}
              </span>
            </div>

            <button
              className="btn w-100"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                marginBottom: '10px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              Proceed to Checkout
            </button>

            <button
              className="btn btn-outline-secondary w-100"
              onClick={onClose}
              style={{
                borderRadius: '8px'
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </>
  )
}

export default Cart
