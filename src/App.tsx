import React, { useState } from 'react';
import { products } from './data/products';
import { CartItem, Product } from './types';
import './index.css';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app">
      <header>
        <div className="container nav-content">
          <div className="logo">
            <span>⚡</span> SWIFTSHOP
          </div>
          <div className="cart-icon">
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>Elevate Your Lifestyle</h1>
            <p>Experience the nexus of technology and design with our curated collection of premium essentials.</p>
            <div className="devops-banner">
              <div className="status-dot"></div>
              <span>System Status: Healthy (v1.0.4-stable)</span>
            </div>
          </div>
        </section>

        <section className="container">
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-price">${product.price}</p>
                  <button 
                    className="add-to-cart"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; 2026 SwiftShop Inc. Built with DevOps Principles.</p>
          <div className="devops-status">
            <div className="status-item">
              <span className="status-label">Pipeline</span>
              <span className="status-value" style={{ color: '#10b981' }}>PASSING</span>
            </div>
            <div className="status-item">
              <span className="status-label">Environment</span>
              <span className="status-value">PRODUCTION</span>
            </div>
            <div className="status-item">
              <span className="status-label">Uptime</span>
              <span className="status-value">99.9%</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
