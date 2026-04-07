import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import OrderSuccessModal from './order-success-modal';
import { AppProvider } from '../../context/app-context';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

const renderModal = (orderNumber = '123456', onClose = vi.fn()) =>
  render(
    <MemoryRouter>
      <AppProvider>
        <OrderSuccessModal orderNumber={orderNumber} onClose={onClose} />
      </AppProvider>
    </MemoryRouter>,
  );

describe('OrderSuccessModal', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const { container } = renderModal();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render the order number', () => {
    renderModal('654321');

    expect(screen.getByText('#654321')).toBeInTheDocument();
  });

  it('should render Order Placed heading', () => {
    renderModal();

    expect(screen.getByRole('heading', { name: /order placed/i })).toBeInTheDocument();
  });

  it('should call onClose when Back to Prescriptions button is clicked', async () => {
    const onClose = vi.fn();
    renderModal('123456', onClose);

    await userEvent.click(screen.getByRole('button', { name: /back to prescriptions/i }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('should navigate to /prescriptions when button is clicked', async () => {
    renderModal();

    await userEvent.click(screen.getByRole('button', { name: /back to prescriptions/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/prescriptions');
  });
});
