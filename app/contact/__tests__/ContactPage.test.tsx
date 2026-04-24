import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ContactPage from '../page';

describe('ContactPage', () => {
  it('renders the ContactForm (name input is present)', () => {
    render(<ContactPage />);
    expect(screen.getByLabelText('Name:')).toBeInTheDocument();
  });

  it('renders the ContactForm heading', () => {
    render(<ContactPage />);
    expect(screen.getByRole('heading', { name: 'Contact Me' })).toBeInTheDocument();
  });

  it('renders a VerticalButton with text "Home"', () => {
    render(<ContactPage />);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('the Home button links to "/"', () => {
    render(<ContactPage />);
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('renders exactly one VerticalButton', () => {
    render(<ContactPage />);
    // VerticalButton renders as a Link (<a>) with the name text
    const homeLinks = screen.getAllByText('Home');
    expect(homeLinks).toHaveLength(1);
  });
});
