import React from 'react';
import type { Prescription } from '../models/prescription.model';
import styles from './prescription-card.module.css';

interface PrescriptionCardProps {
  readonly prescription: Prescription;
  readonly isSelected: boolean;
  readonly onToggle: (id: number) => void;
}

const PrescriptionCard: React.FC<PrescriptionCardProps> = ({
  prescription,
  isSelected,
  onToggle,
}) => {
  const { id, name, dosage, price, category } = prescription;
  const formattedPrice = price.toFixed(2);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      onToggle(id);
    }
  };

  return (
    <div
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={() => onToggle(id)}
      role="checkbox"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${name} ${dosage} — $${formattedPrice}. ${isSelected ? 'Selected' : 'Not selected'}`}
    >
      {isSelected && (
        <span className={styles.checkmark} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
      <div className={styles.header}>
        <span className={styles.category}>{category}</span>
        <span className={styles.price}>${formattedPrice}</span>
      </div>
      <p className={styles.name}>{name}</p>
      <p className={styles.dosage}>{dosage}</p>
    </div>
  );
};

export default PrescriptionCard;
