import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/app-context';
import styles from './order-success-modal.module.css';

interface OrderSuccessModalProps {
  readonly orderNumber: string;
  readonly onClose?: () => void;
}

const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ orderNumber, onClose }) => {
  const navigate = useNavigate();
  const { clearCart, clearAddress } = useAppContext();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleBackToPrescriptions = () => {
    clearCart();
    clearAddress();
    if (onClose) {
      onClose();
    }
    navigate('/prescriptions');
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      aria-describedby="success-desc"
    >
      <div className={styles.modal}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 id="success-title" className={styles.title}>Order Placed!</h2>
        <p id="success-desc" className={styles.message}>
          Thank you for your order. Your prescriptions are on their way.
        </p>
        <div className={styles.orderNumber}>
          <span className={styles.orderLabel}>Order Number</span>
          <span className={styles.orderValue}>#{orderNumber}</span>
        </div>
        <button
          className={styles.backButton}
          onClick={handleBackToPrescriptions}
          autoFocus
        >
          Back to Prescriptions
        </button>
      </div>
    </div>
  );
};

export default OrderSuccessModal;
