import { describe, it, expect } from 'vitest';
import { getPrescriptions } from './prescription.service';

const EXPECTED_COUNT = 18;

describe('prescription.service', () => {
  describe('getPrescriptions', () => {
    it('should return array of 18 items', () => {
      const result = getPrescriptions();

      expect(result).toHaveLength(EXPECTED_COUNT);
    });

    it('should return items with id, name, dosage, price, category fields', () => {
      const result = getPrescriptions();

      result.forEach(item => {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
        expect(item).toHaveProperty('dosage');
        expect(item).toHaveProperty('price');
        expect(item).toHaveProperty('category');
      });
    });

    it('should return items with numeric prices', () => {
      const result = getPrescriptions();

      result.forEach(item => {
        expect(typeof item.price).toBe('number');
        expect(item.price).toBeGreaterThan(0);
      });
    });

    it('should return items with string ids that are numeric', () => {
      const result = getPrescriptions();

      result.forEach(item => {
        expect(typeof item.id).toBe('number');
      });
    });
  });
});
