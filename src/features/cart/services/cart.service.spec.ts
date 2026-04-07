import { describe, it, expect } from 'vitest';
import {
  calculateSubtotal,
  calculateShipping,
  calculateTax,
  calculateTotal,
  generateOrderNumber,
} from './cart.service';
import {
  FREE_SHIPPING_THRESHOLD,
  FLAT_SHIPPING_RATE,
  TAX_RATE,
  ORDER_NUMBER_LENGTH,
} from '../../../shared/constants/app.constants';
import type { Prescription } from '../../prescriptions/models/prescription.model';

const makePrescription = (id: number, price: number): Prescription => ({
  id,
  name: `Drug ${id}`,
  dosage: '10mg',
  doctor: 'Dr. Test',
  date: '2024-01-01',
  price,
  category: 'Test',
});

describe('cart.service', () => {
  describe('calculateSubtotal', () => {
    it('should return sum of prices', () => {
      const items = [makePrescription(1, 10), makePrescription(2, 20)];

      const result = calculateSubtotal(items);

      expect(result).toBe(30);
    });

    it('should return 0 for empty array', () => {
      const result = calculateSubtotal([]);

      expect(result).toBe(0);
    });
  });

  describe('calculateShipping', () => {
    it('should return FLAT_SHIPPING_RATE when subtotal < FREE_SHIPPING_THRESHOLD', () => {
      const result = calculateShipping(FREE_SHIPPING_THRESHOLD - 1);

      expect(result).toBe(FLAT_SHIPPING_RATE);
    });

    it('should return 0 when subtotal >= FREE_SHIPPING_THRESHOLD', () => {
      const result = calculateShipping(FREE_SHIPPING_THRESHOLD);

      expect(result).toBe(0);
    });

    it('should return 0 when subtotal > FREE_SHIPPING_THRESHOLD', () => {
      const result = calculateShipping(FREE_SHIPPING_THRESHOLD + 10);

      expect(result).toBe(0);
    });
  });

  describe('calculateTax', () => {
    it('should return subtotal * TAX_RATE', () => {
      const subtotal = 100;

      const result = calculateTax(subtotal);

      expect(result).toBeCloseTo(subtotal * TAX_RATE);
    });

    it('should return 0 for zero subtotal', () => {
      const result = calculateTax(0);

      expect(result).toBe(0);
    });
  });

  describe('calculateTotal', () => {
    it('should return subtotal + shipping + tax', () => {
      const subtotal = 20;
      const expectedShipping = FLAT_SHIPPING_RATE;
      const expectedTax = subtotal * TAX_RATE;
      const expected = subtotal + expectedShipping + expectedTax;

      const result = calculateTotal(subtotal);

      expect(result).toBeCloseTo(expected);
    });

    it('should include free shipping when subtotal is above threshold', () => {
      const subtotal = FREE_SHIPPING_THRESHOLD + 10;
      const expected = subtotal + 0 + subtotal * TAX_RATE;

      const result = calculateTotal(subtotal);

      expect(result).toBeCloseTo(expected);
    });
  });

  describe('generateOrderNumber', () => {
    it('should return a 6-digit string', () => {
      const result = generateOrderNumber();

      expect(result).toHaveLength(ORDER_NUMBER_LENGTH);
    });

    it('should return a numeric string', () => {
      const result = generateOrderNumber();

      expect(/^\d{6}$/.test(result)).toBe(true);
    });

    it('should return different values on repeated calls', () => {
      const results = new Set(Array.from({ length: 10 }, generateOrderNumber));

      expect(results.size).toBeGreaterThan(1);
    });
  });
});
