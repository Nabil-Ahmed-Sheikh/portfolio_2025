import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VerticalButton from '../VerticalButton';

describe('VerticalButton', () => {
  describe('internal href (Link)', () => {
    it('renders an anchor element with the correct href', () => {
      render(<VerticalButton name="Projects" href="/projects" />);
      const link = screen.getByRole('link', { name: 'Projects' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/projects');
    });

    it('renders the name text', () => {
      render(<VerticalButton name="Projects" href="/projects" />);
      expect(screen.getByText('Projects')).toBeInTheDocument();
    });

    it('does not add target="_blank"', () => {
      render(<VerticalButton name="Projects" href="/projects" />);
      expect(screen.getByRole('link')).not.toHaveAttribute('target', '_blank');
    });

    it('applies the default top style of 20%', () => {
      render(<VerticalButton name="Projects" href="/projects" />);
      expect(screen.getByRole('link')).toHaveStyle({ top: '20%' });
    });

    it('applies a custom top style when provided as a string', () => {
      render(<VerticalButton name="Projects" href="/projects" top="40%" />);
      expect(screen.getByRole('link')).toHaveStyle({ top: '40%' });
    });
  });

  describe('external href', () => {
    it('renders an anchor with target="_blank"', () => {
      render(<VerticalButton name="Blogs" href="https://example.com" external />);
      const link = screen.getByRole('link', { name: 'Blogs' });
      expect(link).toHaveAttribute('target', '_blank');
    });

    it('renders an anchor with rel="noopener noreferrer"', () => {
      render(<VerticalButton name="Blogs" href="https://example.com" external />);
      expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('renders the correct href on the anchor', () => {
      render(<VerticalButton name="Blogs" href="https://example.com" external />);
      expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.com');
    });
  });

  describe('button (no href)', () => {
    it('renders a button element', () => {
      const onClick = vi.fn();
      render(<VerticalButton name="Click" onClick={onClick} />);
      expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
    });

    it('calls onClick when clicked', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      render(<VerticalButton name="Click" onClick={onClick} />);
      await user.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledOnce();
    });

    it('does not render a link element', () => {
      render(<VerticalButton name="Click" onClick={vi.fn()} />);
      expect(screen.queryByRole('link')).toBeNull();
    });
  });
});
