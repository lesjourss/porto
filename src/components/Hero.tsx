import React from 'react';

interface HeroProps {
  onCtaClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="hero" id="hero-section" aria-labelledby="hero-headline">
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <span className="eyebrow-line" aria-hidden="true"></span>
          <span className="eyebrow-text">Frontend Developer &amp; Creative Technologist</span>
        </div>
        <h1 className="hero-headline" id="hero-headline" aria-label="Crafting digital experiences">
          <span className="headline-row" aria-hidden="true">
            <span className="headline-word">Crafting</span>
          </span>
          <span className="headline-row" aria-hidden="true">
            <span className="headline-word italic">digital</span>
          </span>
          <span className="headline-row" aria-hidden="true">
            <span className="headline-word">
              experiences<span className="accent">.</span>
            </span>
          </span>
        </h1>
        <div className="hero-meta">
          <p className="hero-sub">
            Based in Indonesia — building performant, visually striking products at the edge of design and code.
          </p>
          <a
            href="#about-section"
            className="cta-link"
            id="hero-cta"
            aria-label="About me"
            onClick={(e) => onCtaClick(e, '#about-section')}
          >
            <span className="cta-text">About Me</span>
            <span className="cta-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>
      <div className="hero-number" aria-hidden="true">
        01
      </div>
    </section>
  );
};
