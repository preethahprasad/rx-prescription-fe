import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/app-context';
import styles from './navbar.module.css';

const Navbar: React.FC = () => {
  const { cartItems, logout } = useAppContext();
  const navigate = useNavigate();
  const cartCount = cartItems.length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleCartClick = () => {
    if (cartCount > 0) {
      navigate('/address');
    }
  };

  return (
    <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
      <div className={styles.brand}>
        <span className={styles.brandIcon} aria-hidden="true">Rx</span>
        <span className={styles.brandName}>PrescriptionApp</span>
      </div>
      <div className={styles.actions}>
        <button
          className={styles.cartButton}
          onClick={handleCartClick}
          aria-label={`Cart with ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
          disabled={cartCount === 0}
        >
          <span className={styles.cartIcon} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </span>
          {cartCount > 0 && (
            <span className={styles.badge} aria-hidden="true">{cartCount}</span>
          )}
        </button>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
