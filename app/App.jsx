'use client';

import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Cart from './components/Cart'
import './globals-ecommerce.css'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')

  // Sample product data
  const sampleProducts = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      price: 299,
      oldPrice: 399,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      rating: 4.5,
      reviews: 128,
      inStock: true,
      isNew: true,
      description: 'High-quality sound with noise cancellation'
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      price: 199,
      oldPrice: 249,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      rating: 4.8,
      reviews: 256,
      inStock: true,
      isNew: true,
      description: 'Advanced health monitoring features'
    },
    {
      id: 3,
      name: 'Designer Sunglasses',
      price: 149,
      oldPrice: 199,
      category: 'fashion',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
      rating: 4.2,
      reviews: 89,
      inStock: true,
      isNew: false,
      description: 'UV protection and stylish design'
    },
    {
      id: 4,
      name: 'Premium Leather Bag',
      price: 249,
      oldPrice: 349,
      category: 'fashion',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
      rating: 4.6,
      reviews: 145,
      inStock: true,
      isNew: false,
      description: 'Genuine leather with elegant styling'
    },
    {
      id: 5,
      name: 'Wireless Mouse',
      price: 49,
      oldPrice: 69,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
      rating: 4.3,
      reviews: 201,
      inStock: true,
      isNew: true,
      description: 'Precision tracking with long battery life'
    },
    {
      id: 6,
      name: 'Mechanical Keyboard',
      price: 129,
      oldPrice: 179,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1587829191301-4cc6000b6bcd?w=500&h=500&fit=crop',
      rating: 4.7,
      reviews: 178,
      inStock: true,
      isNew: true,
      description: 'RGB lighting with mechanical switches'
    },
    {
      id: 7,
      name: 'Casual Running Shoes',
      price: 119,
      oldPrice: 159,
      category: 'fashion',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      rating: 4.4,
      reviews: 312,
      inStock: true,
      isNew: false,
      description: 'Comfortable and durable for everyday use'
    },
    {
      id: 8,
      name: 'Portable Speaker',
      price: 99,
      oldPrice: 129,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500&h=500&fit=crop',
      rating: 4.5,
      reviews: 234,
      inStock: true,
      isNew: false,
      description: 'Waterproof with 360-degree sound'
    }
  ]

  // Simulate loading
  useEffect(() => {
    setTimeout(() => {
      setProducts(sampleProducts)
      setFilteredProducts(sampleProducts)
      setLoading(false)
    }, 800)
  }, [])

  // Filter products
  useEffect(() => {
    let filtered = products

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Price range filter
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }, [selectedCategory, priceRange, searchTerm, products])

  // Add to cart - check if product already exists
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      // If product exists, increase quantity
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      ))
    } else {
      // Add new product with quantity 1
      setCart([...cart, { ...product, quantity: 1 }])
    }
    
    setNotificationMessage(`${product.name} added to cart!`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  // Update cart item quantity
  const handleUpdateQuantity = (index, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(index)
    } else {
      const updatedCart = [...cart]
      updatedCart[index].quantity = newQuantity
      setCart(updatedCart)
    }
  }

  // Remove item from cart
  const handleRemoveFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  // Toggle cart modal
  const handleToggleCart = () => {
    setShowCart(!showCart)
  }

  return (
    <div className="app">
      <Header cartCount={cart.length} onSearchChange={setSearchTerm} onCartClick={handleToggleCart} />
      
      <Cart
        show={showCart}
        cartItems={cart}
        onClose={handleToggleCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
      />

      {showNotification && (
        <div className="container mt-3">
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {notificationMessage}
            <button type="button" className="btn-close" onClick={() => setShowNotification(false)}></button>
          </div>
        </div>
      )}

      <div className="container-fluid py-5">
        <div className="row">
          <div className="col-lg-3 mb-4">
            <Sidebar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
            />
          </div>

          <div className="col-lg-9">
            {loading ? (
              <ProductGrid.Skeleton />
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-5">
                <h4>No products found</h4>
                <p className="text-muted">Try adjusting your filters</p>
              </div>
            ) : (
              <ProductGrid
                products={filteredProducts}
                onAddToCart={handleAddToCart}
              />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
