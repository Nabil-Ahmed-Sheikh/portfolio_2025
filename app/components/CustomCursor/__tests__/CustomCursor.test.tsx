import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import CustomCursor from '../CustomCursor';

const moveMouseTo = (x: number, y: number) => {
  // Dispatch on document.body so e.target is an Element (has .closest)
  // and the event still bubbles up to the window listener.
  act(() => {
    fireEvent.mouseMove(document.body, { clientX: x, clientY: y });
  });
};

const moveMouseOver = (element: Element) => {
  act(() => {
    const event = new MouseEvent('mousemove', { bubbles: true, clientX: 10, clientY: 10 });
    Object.defineProperty(event, 'target', { value: element, configurable: true });
    window.dispatchEvent(event);
  });
};

describe('CustomCursor', () => {
  describe('initial render', () => {
    it('renders the cursor div', () => {
      const { container } = render(<CustomCursor />);
      expect(container.querySelector('[style*="left"]')).toBeInTheDocument();
    });

    it('injects body { cursor: none } into the document', () => {
      render(<CustomCursor />);
      const styles = document.querySelectorAll('style');
      const cursorStyle = Array.from(styles).some(s => s.textContent?.includes('cursor: none'));
      expect(cursorStyle).toBe(true);
    });

    it('positions the cursor off-screen at (-100, -100) initially', () => {
      const { container } = render(<CustomCursor />);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.style.left).toBe('-100px');
      expect(cursor.style.top).toBe('-100px');
    });

    it('applies the hidden class initially', () => {
      const { container } = render(<CustomCursor />);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).toContain('hidden');
    });
  });

  describe('mousemove event', () => {
    it('updates cursor position on mousemove', () => {
      const { container } = render(<CustomCursor />);
      moveMouseTo(200, 300);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.style.left).toBe('200px');
      expect(cursor.style.top).toBe('300px');
    });

    it('removes the hidden class after the first mousemove', () => {
      const { container } = render(<CustomCursor />);
      moveMouseTo(100, 100);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).not.toContain('hidden');
    });

    it('applies "interactive" class when hovering over a button', () => {
      const { container } = render(<CustomCursor />);
      const btn = document.createElement('button');
      document.body.appendChild(btn);
      moveMouseOver(btn);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).toContain('interactive');
      document.body.removeChild(btn);
    });

    it('applies "interactive" class when hovering over an anchor', () => {
      const { container } = render(<CustomCursor />);
      const a = document.createElement('a');
      document.body.appendChild(a);
      moveMouseOver(a);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).toContain('interactive');
      document.body.removeChild(a);
    });

    it('applies "text" class when hovering over a paragraph', () => {
      const { container } = render(<CustomCursor />);
      const p = document.createElement('p');
      document.body.appendChild(p);
      moveMouseOver(p);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).toContain('text');
      document.body.removeChild(p);
    });

    it('applies "image" class when hovering over an img element', () => {
      const { container } = render(<CustomCursor />);
      const img = document.createElement('img');
      document.body.appendChild(img);
      moveMouseOver(img);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).toContain('image');
      document.body.removeChild(img);
    });

    it('applies "default" state (no state class) when hovering over a plain div', () => {
      const { container } = render(<CustomCursor />);
      const div = document.createElement('div');
      document.body.appendChild(div);
      moveMouseOver(div);
      const cursor = container.firstChild as HTMLElement;
      expect(cursor.className).not.toContain('interactive');
      expect(cursor.className).not.toContain('text');
      expect(cursor.className).not.toContain('image');
      document.body.removeChild(div);
    });
  });

  describe('mousedown / mouseup', () => {
    it('applies "clicking" class on mousedown', () => {
      const { container } = render(<CustomCursor />);
      act(() => { fireEvent.mouseDown(window); });
      expect((container.firstChild as HTMLElement).className).toContain('clicking');
    });

    it('removes "clicking" class on mouseup', () => {
      const { container } = render(<CustomCursor />);
      act(() => { fireEvent.mouseDown(window); });
      act(() => { fireEvent.mouseUp(window); });
      expect((container.firstChild as HTMLElement).className).not.toContain('clicking');
    });
  });

  describe('document visibility', () => {
    it('adds "hidden" class when mouse leaves the document', () => {
      const { container } = render(<CustomCursor />);
      moveMouseTo(100, 100); // make visible first
      act(() => { fireEvent.mouseLeave(document.documentElement); });
      expect((container.firstChild as HTMLElement).className).toContain('hidden');
    });

    it('removes "hidden" class when mouse re-enters the document', () => {
      const { container } = render(<CustomCursor />);
      act(() => { fireEvent.mouseLeave(document.documentElement); });
      act(() => { fireEvent.mouseEnter(document.documentElement); });
      expect((container.firstChild as HTMLElement).className).not.toContain('hidden');
    });
  });

  describe('cleanup on unmount', () => {
    it('removes event listeners from window when unmounted', () => {
      const removeSpy = vi.spyOn(window, 'removeEventListener');
      const { unmount } = render(<CustomCursor />);
      unmount();
      expect(removeSpy).toHaveBeenCalledWith('mousemove', expect.any(Function));
      expect(removeSpy).toHaveBeenCalledWith('mousedown', expect.any(Function));
      expect(removeSpy).toHaveBeenCalledWith('mouseup', expect.any(Function));
      removeSpy.mockRestore();
    });

    it('removes event listeners from documentElement when unmounted', () => {
      const removeSpy = vi.spyOn(document.documentElement, 'removeEventListener');
      const { unmount } = render(<CustomCursor />);
      unmount();
      expect(removeSpy).toHaveBeenCalledWith('mouseleave', expect.any(Function));
      expect(removeSpy).toHaveBeenCalledWith('mouseenter', expect.any(Function));
      removeSpy.mockRestore();
    });
  });
});
