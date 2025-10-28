'use client';
import React, { useEffect, useState } from 'react';
import styles from './customCursor.module.css';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false); // New state for hover effect
  const [isHoveringTransparent, setIsHoveringTransparent] = useState(false); // New state for transparent effect
  const [isCursorInsideWindow, setIsCursorInsideWindow] = useState(true); // State to track if cursor is inside window

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    const handleTransparentMouseEnter = () => {
      setIsHoveringTransparent(true);
    };

    const handleTransparentMouseLeave = () => {
      setIsHoveringTransparent(false);
    };

    const handleCursorWindowEnter = () => {
      setIsCursorInsideWindow(true);
    };

    const handleCursorWindowLeave = () => {
      setIsCursorInsideWindow(false);
    };

    // Add event listeners to elements you want to affect the cursor
    // For demonstration, let's target all <a> tags
    const interactiveElements = document.querySelectorAll('a, button'); // You can add more selectors here

    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    });

    const elementsToMakeCursorTransparent = document.querySelectorAll('img, h1, h2, h3, h4, h5, h6, p, li'); // Elements that make cursor transparent

    // Attach transparent handlers on mount
    elementsToMakeCursorTransparent.forEach(element => {
      element.addEventListener('mouseenter', handleTransparentMouseEnter);
      element.addEventListener('mouseleave', handleTransparentMouseLeave);
    });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleCursorWindowLeave);
    window.addEventListener('mouseover', handleCursorWindowEnter);

    

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });

      // Remove transparent handlers on unmount
      elementsToMakeCursorTransparent.forEach(element => {
        element.removeEventListener('mouseenter', handleTransparentMouseEnter);
        element.removeEventListener('mouseleave', handleTransparentMouseLeave);
      });

      window.removeEventListener('mouseout', handleCursorWindowLeave);


    };
  }, []); // Empty dependency array means this runs once on mount

  

  return (
    <>
      <div
        className={`${styles.cursor} 
          ${isHovering ? styles.cursorHovered : ''} 
          ${isHoveringTransparent ? styles.cursorTransparent : ''} 
          ${isHovering && isHoveringTransparent ? styles.cursorClick : ''}
          ${isCursorInsideWindow ? '' : styles.cursorHidden}

        `} // Apply hover class conditionally
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      <style>{`
        body {
          cursor: none; /* Hide default cursor */
        }
      `}</style>
    </>
  );
}