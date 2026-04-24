import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HeaderMenu from '../HeaderMenu';

describe('HeaderMenu', () => {
  describe('when isOpen is true', () => {
    it('renders with display:block', () => {
      const { container } = render(<HeaderMenu isOpen={true} onClose={vi.fn()} />);
      expect(container.firstChild).toHaveStyle({ display: 'block' });
    });

    it('renders a Home link to "/"', () => {
      render(<HeaderMenu isOpen={true} onClose={vi.fn()} />);
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    });

    it('renders a Projects link to "/projects"', () => {
      render(<HeaderMenu isOpen={true} onClose={vi.fn()} />);
      expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
    });

    it('renders a Contact link to "/contact"', () => {
      render(<HeaderMenu isOpen={true} onClose={vi.fn()} />);
      expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    });

    it('calls onClose when the Home item is clicked', () => {
      const onClose = vi.fn();
      render(<HeaderMenu isOpen={true} onClose={onClose} />);
      fireEvent.click(screen.getByText('Home'));
      expect(onClose).toHaveBeenCalledOnce();
    });

    it('calls onClose when the Projects item is clicked', () => {
      const onClose = vi.fn();
      render(<HeaderMenu isOpen={true} onClose={onClose} />);
      fireEvent.click(screen.getByText('Projects'));
      expect(onClose).toHaveBeenCalledOnce();
    });

    it('calls onClose when the Contact item is clicked', () => {
      const onClose = vi.fn();
      render(<HeaderMenu isOpen={true} onClose={onClose} />);
      fireEvent.click(screen.getByText('Contact'));
      expect(onClose).toHaveBeenCalledOnce();
    });
  });

  describe('when isOpen is false', () => {
    it('renders with display:none', () => {
      const { container } = render(<HeaderMenu isOpen={false} onClose={vi.fn()} />);
      expect(container.firstChild).toHaveStyle({ display: 'none' });
    });

    it('still renders all three links in the DOM (just hidden)', () => {
      render(<HeaderMenu isOpen={false} onClose={vi.fn()} />);
      // { hidden: true } includes elements inside display:none containers
      expect(screen.getByRole('link', { name: 'Home', hidden: true })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Projects', hidden: true })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Contact', hidden: true })).toBeInTheDocument();
    });
  });
});
