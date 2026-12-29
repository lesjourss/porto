import React from 'react';
import { CAPABILITIES, SOCIALS } from '../data/portfolioData';

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  'soc-ig': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  'soc-gh': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  'soc-li': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

export const About: React.FC = () => {
  return (
    <section className="about-section" id="about-section" aria-labelledby="about-title">
      <div className="about-layout">
        <div className="about-left">
          <span className="section-label">About</span>
        </div>
        <div className="about-right">
          <h2 className="about-title" id="about-title">
            I&apos;m an Informatics Engineering student focused on learning and exploring.
          </h2>
          <div className="about-body">
            <p>
              As an undergraduate Informatics Engineering student, I&apos;m constantly learning how to turn ideas into
              clean, responsive, and engaging web experiences. Through coursework, personal projects, and freelance
              work, I&apos;m building a solid foundation in modern frontend development and UI design.
            </p>
            <p>
              Outside of studying, I spend my time experimenting with new frameworks, refining my code, and
              deconstructing well-crafted interfaces to understand what makes them feel great.
            </p>
          </div>
          <div className="about-stats">
            {SOCIALS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                className="about-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                title={soc.name}
              >
                {SOCIAL_ICONS[soc.id]}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div className="capabilities" id="capabilities">
        <div className="cap-header">
          <span className="section-label">Capabilities</span>
        </div>
        <ul className="cap-list" role="list">
          {CAPABILITIES.map((cap) => (
            <li key={cap.id} className="cap-item" id={cap.id}>
              <span className="cap-num">{cap.num}</span>
              <span className="cap-name">{cap.name}</span>
              <span className="cap-detail">{cap.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
