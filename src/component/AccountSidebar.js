import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AccountSidebar = ({ onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="account-sidebar">
      <h3>My Account</h3>
      <ul>
        <li>
          <Link to="/account" className={isActive('/account') ? 'active' : ''}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link 
            to="/order-details" 
            className={isActive('/order-details') ? 'active' : ''}
          >
            Orders
          </Link>
        </li>
        <li>
          <Link 
            to="/account-settings" 
            className={isActive('/account-settings') ? 'active' : ''}
          >
            Account Settings
          </Link>
        </li>
        <li>
          <Link 
            to="/wishlist" 
            className={isActive('/wishlist') ? 'active' : ''}
          >
            Wishlist
          </Link>
        </li>
        <li>
          <a href="#" onClick={onLogout}>Logout</a>
        </li>
      </ul>
    </aside>
  );
};

export default AccountSidebar;