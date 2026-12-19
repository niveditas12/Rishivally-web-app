import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../src/styles/accountpage.css';
import { AuthContext } from '../context/AuthContext';
import { getOrders } from '../API/Api';
import AccountSidebar from './AccountSidebar';

const OrderDetails = () => {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await getOrders();

        if (response?.status === false) {
          throw new Error(response.message || 'Failed to load orders');
        }

        const transformedOrders = response.data.orders.map(order => ({
          id: `${order.id}`,
          date: new Date(order.createdAt).toLocaleDateString(),
          status: order.status.charAt(0).toUpperCase() + order.status.slice(1),
          total: `₹${order.amount}`,
          originalData: order
        }));

        setOrders(transformedOrders);
      } catch (err) {
        if (err.response?.status === 401) {
          setError('Session expired. Please login again.');
          logout();
        } else {
          setError(err.message || 'Failed to load orders');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, logout]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="account-page">
      <section className="account-header">
        <div className="container">
          <h1>My Account</h1>
        </div>
      </section>

      <div className="container account-content">
        <AccountSidebar onLogout={handleLogout} />
        
        <main className="account-main">
          <div className="welcome-message">
            <h2>Hello, {user?.name || 'User'}!</h2>
            <p>View and manage all your orders here.</p>
          </div>

          <div className="account-section order-history">
            <h3>Your Orders</h3>
            {loading ? (
              <p>Loading orders...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index}>
                      <td>{order.id}</td>
                      <td>{order.date}</td>
                      <td>{order.status}</td>
                      <td>{order.total}</td>
                      <td><Link to={`/account-details/${order.id}`} className="btn">View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrderDetails;