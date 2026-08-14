import React from 'react';
import { MARQUEE_TECH } from '../data/portfolioData';

export const Marquee: React.FC = () => {
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-inner" id="marquee-inner">
        {[0, 1].map((trackIdx) => (
          <div key={trackIdx} className="marquee-track">
            {MARQUEE_TECH.concat(MARQUEE_TECH, MARQUEE_TECH).map((tech, i) => (
              <React.Fragment key={i}>
                <span>{tech}</span>
                <span className="m-sep">✦</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
