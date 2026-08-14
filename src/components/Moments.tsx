import React from 'react';
import { MOMENT_COLUMNS } from '../data/portfolioData';

export const Moments: React.FC = () => {
  return (
    <section className="moments-section" id="moments-section" aria-labelledby="moments-title">
      <div className="moments-inner">
        <div className="moments-header">
          <span className="section-label">Moments</span>
          <h2 className="moments-title" id="moments-title">
            <span>Behind the</span>
            <span className="italic accent">Screen.</span>
          </h2>
          <p className="moments-sub">A glimpse into the spaces, faces, and places that fuel the work.</p>
        </div>

        <div className="moments-masonry" id="moments-masonry">
          {MOMENT_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="moments-col" id={`mcol-${colIdx + 1}`}>
              {col.map((item) => (
                <div key={item.id} className="m-item" id={item.id}>
                  <div className="m-img-wrap">
                    <img src={item.image} alt={item.alt} className="m-img" loading="lazy" />
                    <div className="m-overlay"></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
