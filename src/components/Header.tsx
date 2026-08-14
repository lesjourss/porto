import React, { useEffect } from 'react';
import { gsap } from 'gsap';

interface HeaderProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavClick }) => {
  useEffect(() => {
    const links = document.querySelectorAll<HTMLElement>('.nav-link');
    
    const cleanups: (() => void)[] = [];

    links.forEach((link) => {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = link.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
        gsap.to(link, { x, y, duration: 0.3, ease: 'power2.out' });
      };

      const handleMouseLeave = () => {
        gsap.to(link, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      };

      link.addEventListener('mousemove', handleMouseMove);
      link.addEventListener('mouseleave', handleMouseLeave);

      cleanups.push(() => {
        link.removeEventListener('mousemove', handleMouseMove);
        link.removeEventListener('mouseleave', handleMouseLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <header className="site-header" id="site-header" role="banner">
      <nav className="nav" aria-label="Primary navigation">
        <a href="#" className="nav-logo" aria-label="Dhika Fauzan — Home">
          Dhika Fauzan<span className="accent">.</span>
        </a>
        <div className="nav-center" aria-hidden="true">
          <span className="nav-status-dot"></span>
          <span className="nav-status-text">Available for work</span>
        </div>
        <ul className="nav-links" role="list">
          <li>
            <a
              href="#about-section"
              className="nav-link"
              id="nl-about"
              onClick={(e) => onNavClick(e, '#about-section')}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#work-section"
              className="nav-link"
              id="nl-work"
              onClick={(e) => onNavClick(e, '#work-section')}
            >
              Work
            </a>
          </li>
          <li>
            <a
              href="#moments-section"
              className="nav-link"
              id="nl-moments"
              onClick={(e) => onNavClick(e, '#moments-section')}
            >
              Moments
            </a>
          </li>
          <li>
            <a
              href="#contact-section"
              className="nav-link"
              id="nl-contact"
              onClick={(e) => onNavClick(e, '#contact-section')}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
