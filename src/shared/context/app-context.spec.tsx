import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { AppProvider, useAppContext } from './app-context';
import { VALID_EMAIL, VALID_PASSWORD } from '../constants/app.constants';
import type { Prescription } from '../../features/prescriptions/models/prescription.model';

const makePrescription = (id: number): Prescription => ({
  id,
  name: `Drug ${id}`,
  dosage: '10mg',
  doctor: 'Dr. Test',
  date: '2024-01-01',
  price: 9.99,
  category: 'Test',
});

const TestConsumer: React.FC = () => {
  const ctx = useAppContext();
  return (
    <div>
      <span data-testid="auth">{String(ctx.isAuthenticated)}</span>
      <span data-testid="cart-count">{ctx.cartItems.length}</span>
      <button onClick={() => ctx.login(VALID_EMAIL, VALID_PASSWORD)}>login</button>
      <button onClick={() => ctx.logout()}>logout</button>
      <button onClick={() => ctx.addToCart([makePrescription(1)])}>add</button>
      <button onClick={() => ctx.removeFromCart(1)}>remove</button>
    </div>
  );
};

const renderConsumer = () =>
  render(
    <AppProvider>
      <TestConsumer />
    </AppProvider>,
  );

describe('AppContext', () => {
  it('should start unauthenticated', () => {
    renderConsumer();

    expect(screen.getByTestId('auth')).toHaveTextContent('false');
  });

  it('should authenticate on valid login', async () => {
    renderConsumer();

    await userEvent.click(screen.getByRole('button', { name: 'login' }));

    expect(screen.getByTestId('auth')).toHaveTextContent('true');
  });

  it('should clear auth on logout', async () => {
    renderConsumer();

    await userEvent.click(screen.getByRole('button', { name: 'login' }));
    await userEvent.click(screen.getByRole('button', { name: 'logout' }));

    expect(screen.getByTestId('auth')).toHaveTextContent('false');
  });

  it('should add items to cart', async () => {
    renderConsumer();

    await userEvent.click(screen.getByRole('button', { name: 'add' }));

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
  });

  it('should remove items from cart', async () => {
    renderConsumer();

    await userEvent.click(screen.getByRole('button', { name: 'add' }));
    await userEvent.click(screen.getByRole('button', { name: 'remove' }));

    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
  });
});
