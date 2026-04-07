import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PrescriptionsPage from './prescriptions-page';
import { AppProvider } from '../../../shared/context/app-context';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

const EXPECTED_CARD_COUNT = 18;

const renderPage = () =>
  render(
    <MemoryRouter>
      <AppProvider>
        <PrescriptionsPage />
      </AppProvider>
    </MemoryRouter>,
  );

describe('PrescriptionsPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const { container } = renderPage();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render 18 prescription cards', () => {
    renderPage();

    const cards = screen.getAllByRole('checkbox');

    expect(cards).toHaveLength(EXPECTED_CARD_COUNT);
  });

  it('should mark card as selected when clicked', async () => {
    renderPage();

    const firstCard = screen.getAllByRole('checkbox')[0];
    await userEvent.click(firstCard);

    expect(firstCard).toHaveAttribute('aria-checked', 'true');
  });

  it('should hide sticky bar when nothing is selected', () => {
    renderPage();

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('should show sticky bar with correct count when items are selected', async () => {
    renderPage();

    await userEvent.click(screen.getAllByRole('checkbox')[0]);
    await userEvent.click(screen.getAllByRole('checkbox')[1]);

    const bar = screen.getByRole('status');
    expect(within(bar).getByText('2')).toBeInTheDocument();
  });

  it('should navigate to /address when Add to Cart is clicked', async () => {
    renderPage();

    await userEvent.click(screen.getAllByRole('checkbox')[0]);
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/address');
  });
});
