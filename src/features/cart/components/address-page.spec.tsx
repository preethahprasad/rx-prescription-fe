import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import AddressPage from './address-page';
import { AppProvider } from '../../../shared/context/app-context';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate, Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a> };
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <AppProvider>
        <AddressPage />
      </AppProvider>
    </MemoryRouter>,
  );

const fillValidForm = async () => {
  await userEvent.type(screen.getByLabelText(/first name/i), 'Jane');
  await userEvent.type(screen.getByLabelText(/last name/i), 'Doe');
  await userEvent.type(screen.getByLabelText(/email address/i), 'jane@example.com');
  await userEvent.type(screen.getByLabelText(/phone number/i), '5550000000');
  await userEvent.type(screen.getByLabelText(/address line 1/i), '123 Main St');
  await userEvent.type(screen.getByLabelText(/city/i), 'New York');
  await userEvent.selectOptions(screen.getByLabelText(/^state/i), 'California');
  await userEvent.type(screen.getByLabelText(/zip code/i), '10001');
};

describe('AddressPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('should pass accessibility checks', async () => {
    const { container } = renderPage();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render all form fields', () => {
    renderPage();

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/address line 1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/zip code/i)).toBeInTheDocument();
  });

  it('should show inline validation errors on empty submit', async () => {
    renderPage();

    await userEvent.click(screen.getByRole('button', { name: /continue to review/i }));

    expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
  });

  it('should navigate to /checkout on valid submit', async () => {
    renderPage();

    await fillValidForm();
    await userEvent.click(screen.getByRole('button', { name: /continue to review/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/checkout');
  });

  it('should show email validation error for invalid email', async () => {
    renderPage();

    await userEvent.type(screen.getByLabelText(/email address/i), 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: /continue to review/i }));

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });
});
