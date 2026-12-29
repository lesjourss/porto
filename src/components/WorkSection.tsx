import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const WorkSection: React.FC = () => {
  const container = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.pw-card');
      const totalCards = cards.length;
      if (totalCards === 0) return;

      gsap.set(cards[0], { y: '0%', scale: 1, rotation: 0 });
      for (let i = 1; i < totalCards; i++) {
        gsap.set(cards[i], { y: '100%', scale: 1, rotation: 0 });
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.work-showcase',
          start: 'center center',
          end: `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
          onUpdate: (self) => {
            const idx = Math.min(
              totalCards - 1,
              Math.max(0, Math.round(self.progress * (totalCards - 1))),
            );
            setActiveIndex(idx);
          },
        },
      });

      for (let i = 0; i < totalCards - 1; i++) {
        const currentCard = cards[i];
        const nextCard = cards[i + 1];
        if (!currentCard || !nextCard) continue;

        scrollTimeline.to(
          currentCard,
          {
            scale: 0.7,
            rotation: 5,
            duration: 1,
            ease: 'none',
          },
          i,
        );

        scrollTimeline.to(
          nextCard,
          {
            y: '0%',
            duration: 1,
            ease: 'none',
          },
          i,
        );
      }

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });

      if (container.current) {
        resizeObserver.observe(container.current);
      }

      return () => {
        resizeObserver.disconnect();
        scrollTimeline.kill();
      };
    },
    { scope: container },
  );

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const tags = activeProject.stack.split('·').map((t) => t.trim()).filter(Boolean);
  const isExternal = activeProject.link !== '#';

  return (
    <section className="work-section" id="work-section" aria-labelledby="work-title" ref={container}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="0"
        height="0"
        style={{ position: 'absolute', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <defs>
          <filter id="SkiperSquiCircleFilterLayout">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -7"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="container">
        <div className="work-header">
          <span className="section-label">Selected Work</span>
          <h2 className="work-title" id="work-title">
            <span>Featured</span>
            <span className="italic accent">Projects.</span>
          </h2>
        </div>

        <div className="work-showcase">
          <div className="work-info">
            <h3 className="work-info-title">{activeProject.title}</h3>
            <div className="work-tags">
              <span className="work-tag">{activeProject.category}</span>
              {tags.map((tag) => (
                <span key={tag} className="work-tag">
                  {tag}
                </span>
              ))}
            </div>
            <p className="work-desc">{activeProject.type}</p>
            <a
              href={activeProject.link}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="work-visit-btn"
            >
              Visit
            </a>
          </div>

          <div className="work-stack" id="work-grid">
            {PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className="pw-card"
                id={project.id}
                style={{
                  '--card-index': index,
                  filter: 'url(#SkiperSquiCircleFilterLayout)',
                } as React.CSSProperties}
              >
                <img src={project.image} alt={project.title} className="pw-img" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
