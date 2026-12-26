import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

export const WorkSection: React.FC = () => {
  return (
    <section className="work-section" id="work-section" aria-labelledby="work-title">
      <div className="container">
        <div className="work-header">
          <span className="section-label">Selected Work</span>
          <h2 className="work-title" id="work-title">
            <span>Featured</span>
            <span className="italic accent">Projects.</span>
          </h2>
        </div>

        <div className="work-stack" id="work-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
