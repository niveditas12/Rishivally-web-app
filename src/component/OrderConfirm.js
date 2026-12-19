import React from "react";

const OrderConfirm = () => {
  return (
    <div className="order-confirmation-container">
      <div className="order-card">
        <div className="check-icon">✓</div>
        <h2 className="title">Order Confirmed!</h2>
        <p className="message">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        {/* <div className="order-details">
          <p className="label">Order ID:</p>
          <p className="value">#ORD123456789</p>
        </div> */}

        <button className="view-orders-button">View Orders</button>
      </div>
    </div>
  );
};

export default OrderConfirm;
