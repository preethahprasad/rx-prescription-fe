import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import LoginPage from './login-page';
import { AppProvider } from '../../../shared/context/app-context';
import { VALID_EMAIL, VALID_PASSWORD } from '../../../shared/constants/app.constants';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <AppProvider>
        <LoginPage />
      </AppProvider>
    </MemoryRouter>,
  );

describe('LoginPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const { container } = renderPage();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render email and password fields', () => {
    renderPage();

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('should show error message on wrong credentials', async () => {
    renderPage();

    await userEvent.type(screen.getByLabelText(/email address/i), 'wrong@email.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'wrongpass');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/invalid email or password/i);
  });

  it('should navigate to /prescriptions on correct credentials', async () => {
    renderPage();

    await userEvent.type(screen.getByLabelText(/email address/i), VALID_EMAIL);
    await userEvent.type(screen.getByLabelText(/password/i), VALID_PASSWORD);
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/prescriptions');
  });

  it('should not show error on initial render', () => {
    renderPage();

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
