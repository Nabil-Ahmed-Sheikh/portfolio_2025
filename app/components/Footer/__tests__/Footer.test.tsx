import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

describe('Footer', () => {
  it('renders the copyright text', () => {
    render(<Footer />);
    expect(screen.getByText(/© 2024 Nabil Ahmed\. All rights reserved\./)).toBeInTheDocument();
  });

  it('renders a single container div', () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toBeTruthy();
  });
});
