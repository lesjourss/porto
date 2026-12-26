import React from 'react';
import { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isExternal = project.link !== '#';

  return (
    <article
      className="pw-card"
      id={project.id}
      style={{ '--card-index': index } as React.CSSProperties}
    >
      <div className="pw-card-dim" aria-hidden="true"></div>
      <a
        href={project.link}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="pw-card-link"
        aria-label={`Visit ${project.title}`}
      >
        <div className="pw-content">
          <div>
            <div className="pw-info-top">
              <span className="pw-num">{project.num}</span>
              <span className="pw-cats">
                {project.category.split('/').map((cat, i, arr) => (
                  <React.Fragment key={i}>
                    {cat.trim()}
                    {i < arr.length - 1 && <span className="pw-slash">/</span>}
                  </React.Fragment>
                ))}
              </span>
            </div>
            <h3 className="pw-title">{project.title}</h3>
          </div>

          <div className="pw-meta">
            <div className="pw-row">
              <span className="pw-key">Type</span>
              <span className="pw-val">{project.type}</span>
            </div>
            <div className="pw-row">
              <span className="pw-key">Stack</span>
              <span className="pw-val">{project.stack}</span>
            </div>
            <div className="pw-row">
              <span className="pw-key">Year</span>
              <span className="pw-val">{project.year}</span>
            </div>
          </div>

          <div className="pw-action">
            <span className="pw-action-text">
              {isExternal ? 'View Project' : 'Case Study'}
            </span>
            <span className="pw-action-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>

        <div className="pw-thumb">
          <img src={project.image} alt={project.title} className="pw-img" />
          <div className="pw-thumb-overlay"></div>
        </div>
      </a>
    </article>
  );
};
