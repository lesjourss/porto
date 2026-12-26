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
