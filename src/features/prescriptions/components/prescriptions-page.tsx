import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPrescriptions } from '../services/prescription.service';
import { useAppContext } from '../../../shared/context/app-context';
import Navbar from '../../../shared/components/navbar/navbar';
import PrescriptionCard from './prescription-card';
import styles from './prescriptions-page.module.css';

const prescriptions = getPrescriptions();

const PrescriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useAppContext();
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<number>>(new Set());

  const handleToggle = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectedItems = prescriptions.filter(p => selectedIds.has(p.id));
  const totalPrice = selectedItems.reduce((sum, p) => sum + p.price, 0);
  const itemCount = selectedItems.length;

  const handleAddToCart = () => {
    addToCart(selectedItems);
    navigate('/address');
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.heading}>Your Prescriptions</h1>
          <p className={styles.subheading}>Select prescriptions to add to your cart</p>
        </header>
        <section
          className={styles.grid}
          aria-label="Prescription list"
          role="group"
        >
          {prescriptions.map(prescription => (
            <PrescriptionCard
              key={prescription.id}
              prescription={prescription}
              isSelected={selectedIds.has(prescription.id)}
              onToggle={handleToggle}
            />
          ))}
        </section>
      </main>

      {itemCount > 0 && (
        <div className={styles.stickyBar} role="status" aria-live="polite">
          <span className={styles.barSummary}>
            <strong>{itemCount}</strong> item{itemCount !== 1 ? 's' : ''} selected
            &nbsp;&middot;&nbsp;
            <strong>${totalPrice.toFixed(2)}</strong> total
          </span>
          <button className={styles.cartButton} onClick={handleAddToCart}>
            Add to Cart
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default PrescriptionsPage;
