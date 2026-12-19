import React, { useState, useContext } from 'react';
import { RxCross2 } from 'react-icons/rx';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext ';

const Cart = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal = 0,
    clearCart,
  } = useContext(CartContext);
  const [popupMessage, setPopupMessage] = useState('');

  const handleIncreaseQuantity = (id) => {
    const item = cart.find((item) => item.id === id);
    if (item) {
      if (item.quantity >= 25) {
        setPopupMessage("For bulk orders, reach out to our business team at +91 99535 18616");
        setTimeout(() => setPopupMessage(''), 5000);
        return;
      }
      updateQuantity(id, item.quantity + 1);
    }
  };


  const handleDecreaseQuantity = (id) => {
    const item = cart.find((item) => item.id === id);
    if (item) {
      updateQuantity(id, Math.max(1, item.quantity - 1));
    }
  };

  const handleClearCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    clearCart();
  };


  const formatPrice = (price) => {
    return price?.toFixed?.(2) || '0.00';
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClose();
    setTimeout(() => navigate('/shop'), 100);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (cart.length === 0) return;
    onClose();
    navigate('/checkout');
  };

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      {popupMessage && <div className="custom-popup">{popupMessage}</div>}

      <div className="cart-header">
        <h2>Your Cart</h2>
        <h2 className="clear-cart-btn" onClick={handleClearCart}>
          Clear Cart
        </h2>
        <button className="close-btn" onClick={onClose}>
          <RxCross2 />
        </button>
      </div>

      <div className="cart-body">
        {cart?.length > 0 ? (
          <>
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h3 className="item-title">{item.name}</h3>
                    <div className="item-price">₹{formatPrice(item.price)}</div>
                    <div className="quantity-control">
                      <button
                        className="qty-btn minus"
                        onClick={() => handleDecreaseQuantity(item.id)}
                      >
                        -
                      </button>
                      <span className="qty-amount">{item.quantity}</span>
                      <button
                        className="qty-btn plus"
                        onClick={() => handleIncreaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <div className="cart-total">
                <span>Subtotal:</span>
                <span>₹{formatPrice(cartTotal)}</span>
              </div>
              <p className="shipping-note">
                Shipping & taxes calculated at checkout
              </p>
              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
              <button
                className="continue-shopping"
                onClick={handleContinueShopping}
              >
                Continue Shopping
              </button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button
              className="continue-shopping"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
            <button
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;