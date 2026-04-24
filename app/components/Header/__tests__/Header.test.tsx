import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../Header';

const getMenu = () =>
  screen.getByRole('list', { hidden: true }).closest('div') as HTMLElement;

describe('Header', () => {
  it('renders the logo linked to "/"', () => {
    render(<Header />);
    const logoLink = screen.getByRole('link');
    expect(logoLink).toHaveAttribute('href', '/');
    expect(logoLink.querySelector('img')).toBeInTheDocument();
  });

  it('renders the dropdown toggle button', () => {
    render(<Header />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('renders the menu hidden by default (isOpen=false)', () => {
    render(<Header />);
    expect(getMenu()).toHaveStyle({ display: 'none' });
  });

  it('shows the menu after clicking the toggle button', () => {
    render(<Header />);
    fireEvent.click(screen.getByRole('button'));
    expect(getMenu()).toHaveStyle({ display: 'block' });
  });

  it('hides the menu after clicking the toggle button twice', () => {
    render(<Header />);
    const btn = screen.getByRole('button');
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(getMenu()).toHaveStyle({ display: 'none' });
  });

  it('closes the menu when a menu item is clicked (onClose callback)', () => {
    render(<Header />);
    fireEvent.click(screen.getByRole('button')); // open
    fireEvent.click(screen.getByText('Home'));    // triggers onClose
    expect(getMenu()).toHaveStyle({ display: 'none' });
  });
});
