import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const applyPromoCode = () => {
    // Simulación de códigos promocionales
    const promoCodes = {
      'ALKOSTO10': { discount: 0.10, description: '10% de descuento' },
      'BIENVENIDO': { discount: 0.05, description: '5% de descuento' },
      'ENVIOGRATIS': { discount: 0, description: 'Envío gratis', freeShipping: true }
    };

    if (promoCodes[promoCode.toUpperCase()]) {
      setAppliedPromo({
        code: promoCode.toUpperCase(),
        ...promoCodes[promoCode.toUpperCase()]
      });
      setPromoCode('');
    } else {
      alert('Código promocional no válido');
    }
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    return getCartTotal() * appliedPromo.discount;
  };

  const calculateShipping = () => {
    if (appliedPromo?.freeShipping) return 0;
    if (getCartTotal() > 200000) return 0; // Envío gratis por compras mayores a $200,000
    return 15000; // Costo de envío estándar
  };

  const getFinalTotal = () => {
    return getCartTotal() - calculateDiscount() + calculateShipping();
  };

  if (cartItems.length === 0) {
    return (
      <div className="shopping-cart empty-cart">
        <div className="empty-cart-content">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="empty-cart-icon">
            <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
            <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <h2>Tu carrito está vacío</h2>
          <p>¡Agrega productos y comienza a comprar!</p>
          <button 
            className="btn-continue-shopping"
            onClick={() => navigate('/')}
          >
            Continuar comprando
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Mi Carrito</h1>
          <span className="cart-count">
            {cartItems.reduce((total, item) => total + item.quantity, 0)} productos
          </span>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-items-header">
              <span>Producto</span>
              <span>Precio</span>
              <span>Cantidad</span>
              <span>Total</span>
            </div>

            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <img 
                    src={item.image || 'https://via.placeholder.com/100x100'} 
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>Referencia: {item.sku || 'SKU-' + item.id}</p>
                    {item.warranty && <p className="warranty">Garantía: {item.warranty}</p>}
                  </div>
                </div>

                <div className="cart-item-price">
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="original-price">{formatPrice(item.originalPrice)}</span>
                  )}
                  <span className="current-price">{formatPrice(item.price)}</span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="discount-percent">
                      -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                <div className="cart-item-quantity">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-item"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14zM10 11v6M14 11v6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    Eliminar
                  </button>
                </div>

                <div className="cart-item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}

            <div className="cart-actions">
              <button 
                onClick={() => navigate('/')} 
                className="btn-continue"
              >
                Continuar comprando
              </button>
              <button onClick={clearCart} className="btn-clear">
                Vaciar carrito
              </button>
            </div>
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Resumen del pedido</h3>
              
              <div className="promo-section">
                <h4>¿Tienes un código promocional?</h4>
                <div className="promo-input">
                  <input
                    type="text"
                    placeholder="Ingresa tu código"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button onClick={applyPromoCode} className="btn-apply-promo">
                    Aplicar
                  </button>
                </div>
                {appliedPromo && (
                  <div className="applied-promo">
                    <span>✓ {appliedPromo.description}</span>
                    <button onClick={() => setAppliedPromo(null)}>
                      Remover
                    </button>
                  </div>
                )}
              </div>

              <div className="summary-breakdown">
                <div className="summary-line">
                  <span>Subtotal ({cartItems.reduce((total, item) => total + item.quantity, 0)} productos)</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                
                {appliedPromo && appliedPromo.discount > 0 && (
                  <div className="summary-line discount">
                    <span>Descuento ({appliedPromo.code})</span>
                    <span>-{formatPrice(calculateDiscount())}</span>
                  </div>
                )}
                
                <div className="summary-line">
                  <span>Envío</span>
                  <span>
                    {calculateShipping() === 0 ? 
                      <span className="free-shipping">Gratis</span> : 
                      formatPrice(calculateShipping())
                    }
                  </span>
                </div>
                
                <div className="summary-line total">
                  <span>Total</span>
                  <span>{formatPrice(getFinalTotal())}</span>
                </div>
              </div>

              <div className="checkout-section">
                <button 
                  className="btn-checkout"
                  onClick={() => setShowCheckout(true)}
                >
                  Continuar con la compra
                </button>
                
                <div className="payment-methods">
                  <span>Aceptamos:</span>
                  <div className="payment-icons">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="American Express" />
                    <span className="pse-logo">PSE</span>
                  </div>
                </div>

                <div className="security-badges">
                  <div className="security-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="16" r="1" fill="currentColor"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    <span>Compra 100% segura</span>
                  </div>
                  <div className="security-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2"/>
                      <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" stroke="currentColor" strokeWidth="2"/>
                      <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    <span>Garantía Alkosto</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showCheckout && (
        <div className="checkout-modal-overlay" onClick={() => setShowCheckout(false)}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="checkout-header">
              <h3>Checkout</h3>
              <button onClick={() => setShowCheckout(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
            <div className="checkout-content">
              <p>Total a pagar: <strong>{formatPrice(getFinalTotal())}</strong></p>
              <p>Esta es una simulación. En un entorno real, aquí se integraría con una pasarela de pagos.</p>
              <button className="btn-complete-purchase">
                Completar compra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;