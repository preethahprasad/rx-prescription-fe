import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import CheckoutPage from './checkout-page';
import { AppProvider, useAppContext } from '../../../shared/context/app-context';
import type { Prescription } from '../../prescriptions/models/prescription.model';
import type { AddressData } from '../../../shared/context/app-context';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
  };
});

const MOCK_ADDRESS: AddressData = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  phone: '5550000000',
  addressLine1: '123 Main St',
  addressLine2: '',
  city: 'New York',
  state: 'New York',
  zip: '10001',
};

const makePrescription = (id: number, price: number, name = `Drug ${id}`): Prescription => ({
  id,
  name,
  dosage: '10mg',
  doctor: 'Dr. Test',
  date: '2024-01-01',
  price,
  category: 'Test',
});

const CartSetup: React.FC<{ items: ReadonlyArray<Prescription> }> = ({ items }) => {
  const { addToCart, saveAddress } = useAppContext();
  React.useEffect(() => {
    act(() => {
      addToCart(items);
      saveAddress(MOCK_ADDRESS);
    });
  }, []);
  return null;
};

const renderPage = (items: ReadonlyArray<Prescription> = []) =>
  render(
    <MemoryRouter>
      <AppProvider>
        <CartSetup items={items} />
        <CheckoutPage />
      </AppProvider>
    </MemoryRouter>,
  );

describe('CheckoutPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const items = [makePrescription(1, 10)];
    const { container } = renderPage(items);

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render list of selected prescriptions', async () => {
    const items = [makePrescription(1, 10, 'Amoxicillin'), makePrescription(2, 20, 'Lisinopril')];
    renderPage(items);

    expect(await screen.findByText('Amoxicillin')).toBeInTheDocument();
    expect(await screen.findByText('Lisinopril')).toBeInTheDocument();
  });

  it('should render order summary with correct subtotal', async () => {
    const items = [makePrescription(1, 10), makePrescription(2, 20)];
    renderPage(items);

    expect(await screen.findByText('$30.00')).toBeInTheDocument();
  });

  it('should render correct shipping when subtotal is below threshold', async () => {
    const items = [makePrescription(1, 10)];
    renderPage(items);

    expect(await screen.findByText('$4.99')).toBeInTheDocument();
  });

  it('should render FREE shipping when subtotal is above threshold', async () => {
    const items = [makePrescription(1, 60)];
    renderPage(items);

    expect(await screen.findByText('FREE')).toBeInTheDocument();
  });

  it('should remove an item and update summary when remove button clicked', async () => {
    const items = [makePrescription(1, 10, 'Amoxicillin'), makePrescription(2, 20, 'Lisinopril')];
    renderPage(items);

    const removeBtn = await screen.findByRole('button', { name: /remove amoxicillin/i });
    await userEvent.click(removeBtn);

    expect(screen.queryByText('Amoxicillin')).not.toBeInTheDocument();
  });

  it('should show success modal when Place Order is clicked', async () => {
    const items = [makePrescription(1, 10)];
    renderPage(items);

    await userEvent.click(await screen.findByRole('button', { name: /place order/i }));

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/order placed/i)).toBeInTheDocument();
  });
});
