import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring || !window.matchMedia('(hover: hover)').matches) return;

    let mx = 0;
    let my = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.set(dot, { x: mx, y: my });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const ticker = () => {
      gsap.to(ring, {
        x: mx,
        y: my,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    gsap.ticker.add(ticker);

    const handleMouseEnter = () => ring.classList.add('is-hovering');
    const handleMouseLeave = () => ring.classList.remove('is-hovering');

    const attachHoverListeners = () => {
      const hoverTargets = document.querySelectorAll('a, button, .cap-item, .pw-card');
      hoverTargets.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
      return hoverTargets;
    };

    const targets = attachHoverListeners();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(ticker);
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
};
