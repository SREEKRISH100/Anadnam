import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // QuickSetter for smooth hardware-accelerated movement
    const xSetter = gsap.quickSetter(cursor, "x", "px");
    const ySetter = gsap.quickSetter(cursor, "y", "px");

    const onMouseMove = (e) => {
      xSetter(e.clientX);
      ySetter(e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Interactive element hovers
    const handleMouseOver = (e) => {
      // Traverse up to find data-cursor attribute or check standard links/buttons
      const target = e.target.closest('[data-cursor], a, button, .interactive-hover');
      if (target) {
        setIsHovered(true);
        const text = target.getAttribute('data-cursor');
        setCursorText(text || 'EXPLORE');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${isHovered ? 'hovered' : ''}`}
      style={{ left: 0, top: 0 }}
    >
      <span className="custom-cursor-text">{cursorText}</span>
    </div>
  );
}
