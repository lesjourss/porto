import React from 'react';
import { STATS, CAPABILITIES } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section className="about-section" id="about-section" aria-labelledby="about-title">
      <div className="about-layout">
        <div className="about-left">
          <span className="section-label">About</span>
          <div className="about-number-wrap" aria-hidden="true">
            <span className="about-big-num">01</span>
          </div>
        </div>
        <div className="about-right">
          <h2 className="about-title" id="about-title">
            I'm a frontend developer obsessed with the craft of building products that genuinely delight.
          </h2>
          <div className="about-body">
            <p>
              With 3+ years of professional experience, I've shipped production code for startups, agencies, and solo
              clients across Southeast Asia and beyond. My work sits at the crossroads of clean engineering and
              intentional design.
            </p>
            <p>
              When I'm not pushing pixels or optimizing render cycles, you'll find me studying type systems,
              deconstructing award-winning interfaces, or brewing coffee.
            </p>
          </div>
          <div className="about-stats">
            {STATS.map((stat, idx) => (
              <div key={idx} className="astat">
                <span className="astat-num" data-target={stat.target}>
                  0
                </span>
                <span className="astat-unit">{stat.unit}</span>
                <span className="astat-label">{stat.label}</span>
              </div>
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
