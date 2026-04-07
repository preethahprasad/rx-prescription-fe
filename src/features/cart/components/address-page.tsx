import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../../../shared/context/app-context';
import type { AddressData } from '../../../shared/context/app-context';
import Navbar from '../../../shared/components/navbar/navbar';
import styles from './address-page.module.css';

const US_STATES: ReadonlyArray<string> = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
  'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
  'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
  'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada',
  'New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island',
  'South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont',
  'Virginia','Washington','West Virginia','Wisconsin','Wyoming',
];

type FieldErrors = Partial<Record<keyof AddressData, string>>;

const EMPTY_ADDRESS: AddressData = {
  firstName: '', lastName: '', email: '', phone: '',
  addressLine1: '', addressLine2: '', city: '', state: '', zip: '',
};

const validate = (formData: AddressData): FieldErrors => {
  const errs: FieldErrors = {};
  if (!formData.firstName.trim()) errs.firstName = 'First name is required';
  if (!formData.lastName.trim()) errs.lastName = 'Last name is required';
  if (!formData.email.trim()) {
    errs.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errs.email = 'Enter a valid email address';
  }
  if (!formData.phone.trim()) {
    errs.phone = 'Phone number is required';
  } else if (!/^\+?[\d\s\-().]{7,15}$/.test(formData.phone)) {
    errs.phone = 'Enter a valid phone number';
  }
  if (!formData.addressLine1.trim()) errs.addressLine1 = 'Address is required';
  if (!formData.city.trim()) errs.city = 'City is required';
  if (!formData.state) errs.state = 'Please select a state';
  if (!formData.zip.trim()) {
    errs.zip = 'ZIP code is required';
  } else if (!/^\d{5}(-\d{4})?$/.test(formData.zip)) {
    errs.zip = 'Enter a valid ZIP code (e.g. 12345)';
  }
  return errs;
};

interface FieldProps {
  readonly id: keyof AddressData;
  readonly label: string;
  readonly type?: string;
  readonly placeholder?: string;
  readonly required?: boolean;
  readonly value: string;
  readonly error?: string;
  readonly onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FormField: React.FC<FieldProps> = ({
  id, label, type = 'text', placeholder = '', required = true, value, error, onChange,
}) => (
  <div className={styles.fieldGroup}>
    <label htmlFor={id} className={styles.label}>
      {label}{required && <span className={styles.required} aria-hidden="true"> *</span>}
    </label>
    <input
      id={id}
      name={id}
      type={type}
      className={`${styles.input} ${error ? styles.inputError : ''}`}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-required={required}
      aria-describedby={error ? `${id}-error` : undefined}
      aria-invalid={!!error}
      autoComplete={id === 'email' ? 'email' : undefined}
    />
    {error && (
      <p id={`${id}-error`} className={styles.errorText} role="alert">
        {error}
      </p>
    )}
  </div>
);

const AddressPage: React.FC = () => {
  const navigate = useNavigate();
  const { saveAddress } = useAppContext();
  const [formData, setFormData] = useState<AddressData>(EMPTY_ADDRESS);
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof AddressData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    saveAddress(formData);
    navigate('/checkout');
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.card}>
          <Link to="/prescriptions" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Prescriptions
          </Link>
          <h1 className={styles.heading}>Shipping Address</h1>
          <p className={styles.subheading}>Where should we deliver your prescriptions?</p>

          <form onSubmit={handleSubmit} noValidate aria-label="Shipping address form">
            <div className={styles.row}>
              <FormField id="firstName" label="First Name" placeholder="Jane" value={formData.firstName} error={errors.firstName} onChange={handleChange} />
              <FormField id="lastName" label="Last Name" placeholder="Doe" value={formData.lastName} error={errors.lastName} onChange={handleChange} />
            </div>
            <div className={styles.row}>
              <FormField id="email" label="Email Address" type="email" placeholder="jane@example.com" value={formData.email} error={errors.email} onChange={handleChange} />
              <FormField id="phone" label="Phone Number" type="tel" placeholder="(555) 000-0000" value={formData.phone} error={errors.phone} onChange={handleChange} />
            </div>
            <FormField id="addressLine1" label="Address Line 1" placeholder="123 Main Street" value={formData.addressLine1} error={errors.addressLine1} onChange={handleChange} />
            <FormField id="addressLine2" label="Address Line 2 (optional)" placeholder="Apt 4B" required={false} value={formData.addressLine2} error={errors.addressLine2} onChange={handleChange} />

            <div className={styles.row}>
              <FormField id="city" label="City" placeholder="New York" value={formData.city} error={errors.city} onChange={handleChange} />
              <div className={styles.fieldGroup}>
                <label htmlFor="state" className={styles.label}>
                  State<span className={styles.required} aria-hidden="true"> *</span>
                </label>
                <select
                  id="state"
                  name="state"
                  className={`${styles.input} ${errors.state ? styles.inputError : ''}`}
                  value={formData.state}
                  onChange={handleChange}
                  aria-required="true"
                  aria-describedby={errors.state ? 'state-error' : undefined}
                  aria-invalid={!!errors.state}
                >
                  <option value="">Select a state</option>
                  {US_STATES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.state && (
                  <p id="state-error" className={styles.errorText} role="alert">
                    {errors.state}
                  </p>
                )}
              </div>
              <FormField id="zip" label="ZIP Code" placeholder="10001" value={formData.zip} error={errors.zip} onChange={handleChange} />
            </div>

            <button type="submit" className={styles.submitButton}>
              Continue to Review
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddressPage;
