import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../src/styles/accountpage.css';
import { AuthContext } from '../context/AuthContext';
import { getOrders, updateUserProfile } from '../API/Api';
import AccountSidebar from './AccountSidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { RxCross2 } from "react-icons/rx";

const AccountPage = () => {
  const { user, token, logout, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    phone: user?.phone || ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await getOrders();

        if (response?.status === false) {
          throw new Error(response.message || 'Failed to load orders');
        }

        const transformedOrders = response.data.orders
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 3)
          .map(order => ({
            id: order.id,
            order_id: order.order_id || `RVH${order.id.toString().padStart(5, '0')}`,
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

  const handleEditClick = () => {
    setShowEditModal(true);
    setEditForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });
    setFormErrors({});
    setUpdateSuccess(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!editForm.name.trim()) errors.name = 'Name is required';
    if (!editForm.phone.trim()) {
      errors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(editForm.phone)) {
      errors.phone = 'Phone must be 10 digits';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await updateUserProfile({
        name: editForm.name,
        phone: editForm.phone
      });

      if (response?.status === false) {
        throw new Error(response.message || "Update failed");
      }

      updateUser(response.data.user || { ...user, ...editForm });

      toast.success('Account updated successfully!');
      setShowEditModal(false);
    } catch (err) {
      setFormErrors({ submit: err.message || 'Failed to update account' });
    }
  };


  return (
    <div className="account-page">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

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
            <p>From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.</p>
          </div>

          <div className="account-section order-history">
            <h3>Recent Orders</h3>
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
                      <td>{order.order_id}</td>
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

          <div className="account-section account-details">
            <h3>Account Details</h3>
            <p><strong>Name:</strong> {user?.name?.split(' ')[0] || 'N/A'}</p>
            <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
            <p><strong>Phone:</strong> {user?.phone || 'N/A'}</p>
            <button onClick={handleEditClick} className="btn">Edit Account</button>
          </div>
        </main>
      </div>

      {showEditModal && (
        <div className="account-edit-modal">
          <div className="account-edit-modal-content">
            <button
              className="account-edit-modal-close"
              onClick={() => setShowEditModal(false)}
            >
              <RxCross2 />
            </button>

            <h3>Edit Account Details</h3>

            {updateSuccess ? (
              <div className="account-edit-success">
                {/* <p>Account updated successfully!</p> */}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="account-edit-form">
                <div className="account-edit-form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={editForm.name}
                    onChange={handleInputChange}
                  />
                  {formErrors.name && <span className="account-edit-error">{formErrors.name}</span>}
                </div>
                <div className="account-edit-form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleInputChange}
                  />
                  {formErrors.phone && <span className="account-edit-error">{formErrors.phone}</span>}
                </div>

                {formErrors.submit && (
                  <div className="account-edit-error">{formErrors.submit}</div>
                )}

                <div className="account-edit-form-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountPage;