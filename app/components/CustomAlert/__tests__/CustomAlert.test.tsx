import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import CustomAlert from '../CustomAlert';

describe('CustomAlert', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('when isOpen is false', () => {
    it('renders nothing', () => {
      const { container } = render(
        <CustomAlert message="Test" isOpen={false} onClose={vi.fn()} />
      );
      expect(container.firstChild).toBeNull();
    });
  });

  describe('when isOpen is true', () => {
    it('renders the message text', () => {
      render(<CustomAlert message="Email copied!" isOpen={true} onClose={vi.fn()} />);
      expect(screen.getByText('Email copied!')).toBeInTheDocument();
    });

    it('renders the alert container', () => {
      const { container } = render(
        <CustomAlert message="Hi" isOpen={true} onClose={vi.fn()} />
      );
      expect(container.firstChild).not.toBeNull();
    });

    it('calls onClose after 2000ms', () => {
      const onClose = vi.fn();
      render(<CustomAlert message="Hi" isOpen={true} onClose={onClose} />);
      expect(onClose).not.toHaveBeenCalled();
      act(() => { vi.advanceTimersByTime(2000); });
      expect(onClose).toHaveBeenCalledOnce();
    });

    it('removes the alert from the DOM after 2000ms', () => {
      const onClose = vi.fn();
      render(<CustomAlert message="Hi" isOpen={true} onClose={onClose} />);
      act(() => { vi.advanceTimersByTime(2000); });
      expect(screen.queryByText('Hi')).toBeNull();
    });

    it('calls onClose immediately when the container is clicked', () => {
      const onClose = vi.fn();
      render(<CustomAlert message="Hi" isOpen={true} onClose={onClose} />);
      fireEvent.click(screen.getByText('Hi'));
      expect(onClose).toHaveBeenCalledOnce();
    });

    it('removes the alert from the DOM immediately when clicked', () => {
      const onClose = vi.fn();
      render(<CustomAlert message="Hi" isOpen={true} onClose={onClose} />);
      fireEvent.click(screen.getByText('Hi'));
      expect(screen.queryByText('Hi')).toBeNull();
    });

    it('clears the timer when the component unmounts before 2s', () => {
      const onClose = vi.fn();
      const { unmount } = render(
        <CustomAlert message="Hi" isOpen={true} onClose={onClose} />
      );
      unmount();
      vi.advanceTimersByTime(2000);
      // onClose should NOT be called after unmount
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('isOpen transition false → true', () => {
    it('re-shows the alert and restarts the timer', () => {
      const onClose = vi.fn();
      const { rerender } = render(
        <CustomAlert message="Hi" isOpen={false} onClose={onClose} />
      );
      expect(screen.queryByText('Hi')).toBeNull();

      rerender(<CustomAlert message="Hi" isOpen={true} onClose={onClose} />);
      expect(screen.getByText('Hi')).toBeInTheDocument();

      act(() => { vi.advanceTimersByTime(2000); });
      expect(onClose).toHaveBeenCalledOnce();
    });
  });
});
