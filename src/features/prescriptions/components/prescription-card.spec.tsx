import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, it, expect, vi } from 'vitest';
import PrescriptionCard from './prescription-card';
import type { Prescription } from '../models/prescription.model';

const MOCK_PRESCRIPTION: Prescription = {
  id: 1,
  name: 'Amoxicillin',
  dosage: '500mg',
  doctor: 'Dr. Test',
  date: '2024-01-01',
  price: 12.99,
  category: 'Antibiotic',
};

const renderCard = (isSelected = false, onToggle = vi.fn()) =>
  render(
    <PrescriptionCard
      prescription={MOCK_PRESCRIPTION}
      isSelected={isSelected}
      onToggle={onToggle}
    />,
  );

describe('PrescriptionCard', () => {
  it('should pass accessibility checks', async () => {
    const { container } = renderCard();

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should render medication name', () => {
    renderCard();

    expect(screen.getByText('Amoxicillin')).toBeInTheDocument();
  });

  it('should render dosage', () => {
    renderCard();

    expect(screen.getByText('500mg')).toBeInTheDocument();
  });

  it('should render price', () => {
    renderCard();

    expect(screen.getByText('$12.99')).toBeInTheDocument();
  });

  it('should render category', () => {
    renderCard();

    expect(screen.getByText('Antibiotic')).toBeInTheDocument();
  });

  it('should show checkmark overlay when isSelected is true', () => {
    renderCard(true);

    const card = screen.getByRole('checkbox');
    expect(card).toHaveAttribute('aria-checked', 'true');
    expect(card.querySelector('span')).toBeInTheDocument();
  });

  it('should hide checkmark when isSelected is false', () => {
    renderCard(false);

    const card = screen.getByRole('checkbox');
    expect(card).toHaveAttribute('aria-checked', 'false');
  });

  it('should call onToggle with correct id on click', async () => {
    const onToggle = vi.fn();
    renderCard(false, onToggle);

    await userEvent.click(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledWith(1);
  });

  it('should call onToggle on Enter keydown', async () => {
    const onToggle = vi.fn();
    renderCard(false, onToggle);

    screen.getByRole('checkbox').focus();
    await userEvent.keyboard('{Enter}');

    expect(onToggle).toHaveBeenCalledWith(1);
  });

  it('should call onToggle on Space keydown', async () => {
    const onToggle = vi.fn();
    renderCard(false, onToggle);

    screen.getByRole('checkbox').focus();
    await userEvent.keyboard(' ');

    expect(onToggle).toHaveBeenCalledWith(1);
  });
});
