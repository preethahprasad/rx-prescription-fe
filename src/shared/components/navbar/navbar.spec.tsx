import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Navbar from './navbar';
import { AppProvider, useAppContext } from '../../context/app-context';
import type { Prescription } from '../../../features/prescriptions/models/prescription.model';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

const makePrescription = (id: number): Prescription => ({
  id,
  name: `Drug ${id}`,
  dosage: '10mg',
  doctor: 'Dr. Test',
  date: '2024-01-01',
  price: 9.99,
  category: 'Test',
});

const CartLoader: React.FC<{ items: ReadonlyArray<Prescription> }> = ({ items }) => {
  const { addToCart } = useAppContext();
  React.useEffect(() => {
    if (items.length > 0) {
      act(() => { addToCart(items); });
    }
  }, []);
  return null;
};

const renderNavbar = (cartItems: ReadonlyArray<Prescription> = []) =>
  render(
    <MemoryRouter>
      <AppProvider>
        <CartLoader items={cartItems} />
        <Navbar />
      </AppProvider>
    </MemoryRouter>,
  );

describe('Navbar', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const { container } = renderNavbar();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should show cart badge with correct count when items in cart', async () => {
    const items = [makePrescription(1), makePrescription(2)];

    renderNavbar(items);

    expect(await screen.findByText('2')).toBeInTheDocument();
  });

  it('should not show badge when cart is empty', () => {
    renderNavbar([]);

    const cartButton = screen.getByRole('button', { name: /cart/i });
    expect(cartButton).not.toHaveTextContent(/^\d+$/);
  });

  it('should logout and navigate to / when logout is clicked', async () => {
    renderNavbar();

    await userEvent.click(screen.getByRole('button', { name: /logout/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
