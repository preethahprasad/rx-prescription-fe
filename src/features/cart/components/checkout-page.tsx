import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../../shared/context/app-context';
import Navbar from '../../../shared/components/navbar/navbar';
import OrderSuccessModal from '../../../shared/components/order-success-modal/order-success-modal';
import {
  calculateSubtotal,
  calculateShipping,
  calculateTax,
  calculateTotal,
  generateOrderNumber,
} from '../services/cart.service';
import { FREE_SHIPPING_THRESHOLD } from '../../../shared/constants/app.constants';
import styles from './checkout-page.module.css';

const CheckoutPage: React.FC = () => {
  const { cartItems, address, removeFromCart } = useAppContext();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const subtotal = calculateSubtotal(cartItems);
  const shipping = calculateShipping(subtotal);
  const tax = calculateTax(subtotal);
  const total = calculateTotal(subtotal);

  const handlePlaceOrder = () => {
    setOrderNumber(generateOrderNumber());
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.content}>
          <section className={styles.itemsSection} aria-label="Order items">
            <Link to="/address" className={styles.backLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back to Address
            </Link>
            <h1 className={styles.heading}>Review Your Order</h1>
            <p className={styles.subheading}>{cartItems.length} prescription{cartItems.length !== 1 ? 's' : ''} in your cart</p>

            <ul className={styles.itemList} aria-label="Selected prescriptions">
              {cartItems.map(item => (
                <li key={item.id} className={styles.itemRow}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemMeta}>{item.dosage} &middot; {item.doctor}</span>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.itemPrice}>${item.price.toFixed(2)}</span>
                    <button
                      className={styles.removeButton}
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <aside className={styles.sidebar} aria-label="Order summary">
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>

              <dl className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <dt>Subtotal</dt>
                  <dd>${subtotal.toFixed(2)}</dd>
                </div>
                <div className={styles.summaryRow}>
                  <dt>Shipping</dt>
                  <dd className={shipping === 0 ? styles.freeShipping : undefined}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </dd>
                </div>
                <div className={styles.summaryRow}>
                  <dt>Tax (8%)</dt>
                  <dd>${tax.toFixed(2)}</dd>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <dt>Total</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
              </dl>

              {shipping > 0 && (
                <p className={styles.freeShippingNote}>
                  Add ${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} more for free shipping
                </p>
              )}

              <div className={styles.addressBlock}>
                <h3 className={styles.addressLabel}>Delivery Address</h3>
                {address && (
                  <address className={styles.addressDetails}>
                    <p>{address.firstName} {address.lastName}</p>
                    <p>{address.addressLine1}</p>
                    {address.addressLine2 && <p>{address.addressLine2}</p>}
                    <p>{address.city}, {address.state} {address.zip}</p>
                    <p>{address.phone}</p>
                  </address>
                )}
              </div>

              <button
                className={styles.placeOrderButton}
                onClick={handlePlaceOrder}
                disabled={cartItems.length === 0}
              >
                Place Order
              </button>
            </div>
          </aside>
        </div>
      </main>

      {orderNumber && <OrderSuccessModal orderNumber={orderNumber} />}
    </div>
  );
};

export default CheckoutPage;
