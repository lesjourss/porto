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
            {SOCIALS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                className="social-item"
                target="_blank"
                rel="noopener noreferrer"
                id={soc.id}
              >
                {soc.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
