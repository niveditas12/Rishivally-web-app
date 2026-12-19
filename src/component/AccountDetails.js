import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../src/styles/accountdetail.css";
import { getOrderById } from "../API/Api";
import { AuthContext } from "../context/AuthContext";
import AccountSidebar from "./AccountSidebar";

const AccountDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const data = await getOrderById(orderId);
   
        setOrder(data?.data || null);
      } catch (err) {
        console.error("Failed to fetch order details:", err);
        setError("Failed to load order details.");
      }
    };

    if (orderId) fetchOrderDetails();
  }, [orderId]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (error) return <p className="error-message">{error}</p>;
  if (!order) return <p>Loading order details...</p>;

  return (
    <div className="account-page">
      <section className="account-header">
        <div className="container">
          <h1>Order Details</h1>
        </div>
      </section>

      <div className="container account-content">
        <AccountSidebar onLogout={handleLogout} />

        <main className="account-main">
          <div className="acc-wrapper">
            <div className="acc-card acc-order-summary">
              <div className="acc-row acc-order-header">
                <div>
                  <h2>Order #{order.order_id}</h2>
                  <p><strong>Order Date:</strong><br />{new Date(order.createdAt).toString()}</p>
                  <p><strong>Payment Method:</strong><br />Razorpay (Online)</p>
                </div>
                <div className="acc-summary-details">
                  <p><strong>Total Amount:</strong><br />INR {order.amount}</p>
                  <p><strong>Total Shipping Price:</strong><br />INR {order.shipping_price}</p>
                </div>
              </div>
            </div>

            <div className="acc-grid">
              <div className="acc-card acc-customer-info">
                <h3>Customer Information</h3>
                <p><strong>Name</strong><br />{order.name}</p>
                <p><strong>Email</strong><br />{order.email}</p>
                <p><strong>Phone</strong><br />{order.phone}</p>
                <hr />
                <p><strong>Shipping Address</strong><br />
                  {order.address_line1}<br />
                  {order.address_line2}<br />
                  {order.city}, {order.state} {order.postal_code}<br />
                  {order.country}
                </p>
              </div>

              <div className="acc-card acc-order-items">
                <h3>Order Items</h3>
                <table>
                  <thead>
                    <tr>
                      <th className="table-bg">PRODUCT</th>
                      <th className="table-bg">PRICE</th>
                      <th className="table-bg">QTY</th>
                      <th className="table-bg">TOTAL</th>
                    </tr>
                  </thead>

                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.product_name}</td>
                        <td>INR {item.price}</td>
                        <td>{item.quantity}</td>
                        <td>INR {item.total}</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan="3"><strong>Order Total</strong></td>
                      <td><strong>INR {order.amount}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="acc-card acc-payment-info acc-grid-full-width">
                <h3>Payment Information</h3>
                <div className="acc-payment-grid">
                  <div><strong>Payment ID</strong><br />{order.razorpay_payment_id}</div>
                  <div><strong>Order ID</strong><br />{order.razorpay_order_id}</div>
                  <div><strong>Payment Date</strong><br />{new Date(order.payment_date).toString()}</div>
                  <div><strong>Payment Status</strong><br />{order.status}</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AccountDetails;