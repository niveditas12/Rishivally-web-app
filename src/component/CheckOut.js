import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../src/styles/checkout.css';
import { createOrder, verifyPayment } from '../API/Api';
import { CartContext } from './CartContext ';
import { AuthContext } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';
import { RxCross2 } from "react-icons/rx";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  description: string;
};

const CheckOut = () => {
  const { user, token, logout } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    email: '',
    shipping: 'standard',
    payment: 'credit-card',
    notes: ''
  });
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [activeStep, setActiveStep] = useState('checkout');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [currentStep, setCurrentStep] = useState(2);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const location = useLocation();
  const isOnAccountPage = location.pathname === '/account';

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (razorpayOrderResponse) => {
    const res = await loadRazorpayScript();
    if (!res) {
      setError('Failed to load Razorpay SDK');
      return;
    }

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_live_RuvTVpe3PPW767',
      amount: razorpayOrderResponse.amount,
      currency: razorpayOrderResponse.currency,
      name: 'Your Ayurveda Store',
      description: 'Payment for your order',
      image: 'https://your-store-logo.png',
      order_id: razorpayOrderResponse.id,
      handler: async function (response) {

        try {
          const verificationResponse = await verifyPayment({
            razorpay_order_id: razorpayOrderResponse.id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            order_token: razorpayOrderResponse.order_token
          });
          if (verificationResponse.status) {
            clearCart();
            setPaymentDetails({
              paymentId: response.razorpay_payment_id,
              orderId: razorpayOrderResponse.order_id,
              amount: razorpayOrderResponse.amount / 100,
              razorpayOrderId: razorpayOrderResponse.id
            });
            setShowSuccessModal(true);
            setCurrentStep(4);

          } else {
            setError('Payment verification failed. Please contact support.');
          }
        } catch (error) {
          console.error('Payment verification error:', error);
          setError('There was an error verifying your payment. Please contact support.');
        }
      },
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        contact: formData.phone
      },
      notes: {
        address: `${formData.address}, ${formData.address2 || ''}, ${formData.city}, ${formData.state} - ${formData.zip}`,
        system_order_id: razorpayOrderResponse.order_id.toString()
      },
      theme: {
        color: '#3399cc'
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Custom validation
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      setError('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }
    try {
      const orderData = {
        amount: subtotal,
        currency: "INR",
        cart: cart.map(item => ({
          product_id: item.id,
          product_name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        user_id: user?.id,
        name: `${formData.firstName} ${formData.lastName}`,
        phone: formData.phone,
        email: formData.email,
        address_line1: formData.address,
        address_line2: formData.address2 || "",
        city: formData.city,
        state: formData.state,
        postal_code: formData.zip,
        country: 'India',
        shipping_price: shipping,
      };

      const response = await createOrder(orderData);

      await handlePayment(response);

    } catch (error) {
      console.error('Order creation failed:', error);
      setError(error.message || 'Failed to create order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };


  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 0;
  const total = subtotal;

  const steps = [
    { number: 1, label: 'Cart' },
    { number: 2, label: 'Information' },
    { number: 3, label: 'Payment' },
    { number: 4, label: 'Confirmation' }
  ];

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigate('/');
  };


  return (
    <div className="checkout-page">
      <div className="container-checkout-page">
        <div className="checkout-header">
          <h1>Checkout</h1>
        </div>

        <div className="checkout-steps">
          {steps.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;

            return (
              <div
                key={step.number}
                className={`step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
              >
                <div className="step-number">{step.number}</div>
                <div>{step.label}</div>
              </div>
            );
          })}
        </div>

        <div className="checkout-form">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-section">
              <h2 className="section-title">Shipping Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="first-name">First Name</label>
                  <input
                    type="text"
                    id="first-name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="last-name">Last Name</label>
                  <input
                    type="text"
                    id="last-name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="address2">Apartment, suite, etc. (optional)</label>
                <input
                  type="text"
                  id="address2"
                  name="address2"
                  value={formData.address2}
                  onChange={handleChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select state</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Assam">Delhi</option>
                    <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                    <option value="Assam">Assam</option>
                    <option value="Bihar">Bihar</option>
                    <option value="Chhattisgarh">Chhattisgarh</option>
                    <option value="Goa">Goa</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Himachal Pradesh">Himachal Pradesh</option>
                    <option value="Jharkhand">Jharkhand</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Manipur">Manipur</option>
                    <option value="Meghalaya">Meghalaya</option>
                    <option value="Mizoram">Mizoram</option>
                    <option value="Nagaland">Nagaland</option>
                    <option value="Odisha">Odisha</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Sikkim">Sikkim</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Tripura">Tripura</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Uttarakhand">Uttarakhand</option>
                    <option value="West Bengal">West Bengal</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="zip">PIN Code</label>
                  <input
                    type="text"
                    id="zip"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Shipping Method</h2>
              <div className="form-group">
                <div
                  className={`payment-method ${formData.shipping === 'standard' ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, shipping: 'standard' })}
                >
                  <input
                    type="radio"
                    name="shipping"
                    id="standard"
                    checked={formData.shipping === 'standard'}
                    onChange={() => { }}
                  />
                  <label htmlFor="standard">Standard Shipping (3-5 business days) - Free Shipping</label>
                </div>
              </div>
              <div className="form-group">
                <div
                  className={`payment-method ${formData.shipping === 'express' ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, shipping: 'express' })}
                >
                  <input
                    type="radio"
                    name="shipping"
                    id="express"
                    checked={formData.shipping === 'express'}
                    onChange={() => { }}
                  />
                  <label htmlFor="express">Express Shipping (1-2 business days) - Free Shipping</label>
                </div>
              </div>
            </div>
            <div className="form-section">
              <h2 className="section-title">Payment Method</h2>
              <div className="payment-methods">
                <div
                  className={`payment-method ${formData.payment === 'credit-card' ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, payment: 'credit-card' })}
                >
                  <input
                    type="radio"
                    name="payment"
                    id="credit-card"
                    checked={formData.payment === 'credit-card'}
                    onChange={() => { }}
                  />
                  <label htmlFor="credit-card">Online</label>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Additional Information</h2>
              <div className="form-group">
                <label htmlFor="notes">Order Notes (optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions for your Ayurvedic products?"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="checkout-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Continue to Payment'}
            </button>
            {error && (
              <div className="error-message">
                {error}
                <button onClick={() => setError(null)} className="close-error">
                  ×
                </button>
              </div>
            )}
            {/* <a href="#" className="back-to-cart">← Back to cart</a> */}
          </form>
        </div>

        <div className="order-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="item-image" />
                <div className="item-details">
                  <div className="item-name">{item.name}</div>
                  <div className="item-price">₹{item.price.toFixed(2)}</div>
                  <div className="item-quantity">Qty: {item.quantity}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span style={{ color: '#606c6f' }}>Subtotal</span>
            <span style={{ color: '#606c6f' }}>₹{cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span style={{ color: '#606c6f' }}>Shipping</span>
            <span style={{ color: '#606c6f' }}>₹{shipping.toFixed(2)}</span>
          </div>

          <div className="summary-row total-row">
            <span style={{ color: '#2e7d32' }}>Total</span>
            <span style={{ color: '#2e7d32' }}>₹{cartTotal.toFixed(2)}</span>
          </div>
        </div>
        {showSuccessModal && (
          <div className="modal-overlay-success">
            <div className="modal-content-success">
              <button className="close-icon" onClick={handleCloseModal}>                <RxCross2 />
              </button>

              <h2>Payment Successful 🎉</h2>
              <p className="payment-info">Thank you for your purchase!</p>
              <p className="payment-info"><strong>Order ID:</strong> {paymentDetails?.orderId}</p>
              {/* <p className="payment-info"><strong>Payment ID:</strong> {paymentDetails?.paymentId}</p> */}
              <p className="payment-info"><strong>Amount:</strong> ₹{paymentDetails?.amount}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckOut;