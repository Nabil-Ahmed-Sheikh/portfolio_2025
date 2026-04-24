'use client';
import { useEffect, useState } from 'react';
import styles from './customCursor.module.css';

type CursorState = 'default' | 'interactive' | 'text' | 'image';

const IMAGE = 'img';
const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label';
const TEXT = 'p, h1, h2, h3, h4, h5, h6, li, span, strong, em, td, th';

function getState(target: Element | null): CursorState {
  if (!target || typeof target.closest !== 'function') return 'default';
  if (target.closest(IMAGE)) return 'image';
  if (target.closest(INTERACTIVE)) return 'interactive';
  if (target.closest(TEXT)) return 'text';
  return 'default';
}

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [state, setState] = useState<CursorState>('default');
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setState(getState(e.target as Element));
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <>
      <div
        className={[
          styles.cursor,
          styles[state],
          clicking ? styles.clicking : '',
          !visible ? styles.hidden : '',
        ].join(' ')}
        style={{ left: pos.x, top: pos.y }}
      />
      <style>{`body { cursor: none; }`}</style>
    </>
  );
}
