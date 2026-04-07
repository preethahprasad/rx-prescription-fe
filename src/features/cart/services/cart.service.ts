import type { Prescription } from '../../prescriptions/models/prescription.model';
import {
  FREE_SHIPPING_THRESHOLD,
  FLAT_SHIPPING_RATE,
  TAX_RATE,
  ORDER_NUMBER_MIN,
  ORDER_NUMBER_RANGE,
} from '../../../shared/constants/app.constants';

export const calculateSubtotal = (items: ReadonlyArray<Prescription>): number =>
  items.reduce((sum, item) => sum + item.price, 0);

export const calculateShipping = (subtotal: number): number =>
  subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;

export const calculateTax = (subtotal: number): number =>
  subtotal * TAX_RATE;

export const calculateTotal = (subtotal: number): number =>
  subtotal + calculateShipping(subtotal) + calculateTax(subtotal);

export const generateOrderNumber = (): string =>
  String(Math.floor(ORDER_NUMBER_MIN + Math.random() * ORDER_NUMBER_RANGE));
