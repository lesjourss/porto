import React from 'react';
import { SOCIALS } from '../data/portfolioData';

export const Contact: React.FC = () => {
  return (
    <section className="contact-section" id="contact-section" aria-labelledby="contact-title">
      <div className="contact-inner">
        <div className="contact-top">
          <span className="section-label">Get in Touch</span>
          <span className="contact-number" aria-hidden="true">
            03
          </span>
        </div>
        <h2 className="contact-headline" id="contact-title">
          <a
            href="mailto:dhikafauzan17@gmail.com"
            className="contact-email-link"
            id="contact-email"
            aria-label="Email dhikafauzan17@gmail.com"
          >
            <span className="contact-headline-row">Let's build</span>
            <span className="contact-headline-row">
              something<span className="accent">.</span>
            </span>
          </a>
        </h2>
        <div className="contact-bottom">
          <div className="contact-info">
            <a href="mailto:dhikafauzan17@gmail.com" className="contact-detail-link">
              dhikafauzan17@gmail.com
            </a>
            <span className="contact-location">Jakarta, Indonesia</span>
          </div>
          <div className="contact-socials">
            {SOCIALS.map((soc) => {
              const chars = soc.name.split('');
              const mid = (chars.length - 1) / 2;
              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  className="social-item text-roll"
                  target="_blank"
                  rel="noopener noreferrer"
                  id={soc.id}
                  aria-label={soc.name}
                >
                  <span className="text-roll-row" aria-hidden="true">
                    {chars.map((char, i) => (
                      <span
                        key={i}
                        className="text-roll-char"
                        style={{ transitionDelay: `${0.035 * Math.abs(i - mid)}s` }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    ))}
                  </span>
                  <span className="text-roll-row text-roll-row--alt" aria-hidden="true">
                    {chars.map((char, i) => (
                      <span
                        key={i}
                        className="text-roll-char"
                        style={{ transitionDelay: `${0.035 * Math.abs(i - mid)}s` }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    ))}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
