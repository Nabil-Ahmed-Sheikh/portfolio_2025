import '@testing-library/jest-dom';
import React from 'react';
import { vi, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

// ─── next/navigation ──────────────────────────────────────────────────────────
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
  })),
  usePathname: vi.fn(() => '/'),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

// ─── next/link ────────────────────────────────────────────────────────────────
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) =>
    React.createElement('a', { href, ...props }, children),
}));

// ─── next/image ───────────────────────────────────────────────────────────────
vi.mock('next/image', () => ({
  default: ({ src, alt, ...props }: { src: unknown; alt: string; [key: string]: unknown }) =>
    React.createElement('img', {
      src: typeof src === 'object' ? 'test-image-stub' : src,
      alt,
      ...props,
    }),
}));

// ─── gsap ─────────────────────────────────────────────────────────────────────
vi.mock('gsap', () => ({
  default: {
    to: vi.fn(),
    from: vi.fn(),
    fromTo: vi.fn(),
    set: vi.fn(),
    timeline: vi.fn(() => ({ to: vi.fn(), from: vi.fn(), fromTo: vi.fn() })),
    registerPlugin: vi.fn(),
    ticker: { add: vi.fn(), remove: vi.fn() },
    context: vi.fn(() => ({ revert: vi.fn() })),
  },
}));

// ─── @gsap/react ──────────────────────────────────────────────────────────────
vi.mock('@gsap/react', () => ({
  useGSAP: vi.fn((callback: () => void) => {
    try { callback(); } catch { /* animation callbacks may reference unmounted refs */ }
  }),
}));

// ─── motion/react ─────────────────────────────────────────────────────────────
const STRIP_PROPS = new Set(['initial', 'animate', 'exit', 'transition', 'variants', 'whileHover', 'whileTap', 'whileInView', 'viewport']);

vi.mock('motion/react', () => ({
  motion: new Proxy({} as Record<string, unknown>, {
    get: (_target, tag: string) =>
      React.forwardRef(({ children, ...props }: Record<string, unknown>, ref: React.Ref<unknown>) => {
        const clean: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(props)) {
          if (!STRIP_PROPS.has(k)) clean[k] = v;
        }
        return React.createElement(tag, { ...clean, ref }, children as React.ReactNode);
      }),
  }),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}));

// ─── firebase/firestore ───────────────────────────────────────────────────────
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => ({ id: 'mock-collection' })),
  addDoc: vi.fn(() => Promise.resolve({ id: 'mock-doc-id-123' })),
  getFirestore: vi.fn(),
  getDocs: vi.fn(),
  doc: vi.fn(),
  getDoc: vi.fn(),
}));

// ─── app/utils/firebase ───────────────────────────────────────────────────────
vi.mock('@/app/utils/firebase', () => ({ db: {} }));

// ─── navigator.clipboard ──────────────────────────────────────────────────────
Object.defineProperty(navigator, 'clipboard', {
  value: {
    writeText: vi.fn(() => Promise.resolve()),
    readText: vi.fn(() => Promise.resolve('')),
  },
  writable: true,
  configurable: true,
});

// ─── window.open ──────────────────────────────────────────────────────────────
vi.stubGlobal('open', vi.fn());
