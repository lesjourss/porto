import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

interface LoaderProps {
  onLoaded: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    document.body.classList.add('is-loading');

    const loaderObj = { n: 0 };
    const loaderTl = gsap.timeline();

    loaderTl.to(loaderObj, {
      n: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate() {
        setProgress(Math.round(loaderObj.n));
      },
    });

    loaderTl.to(
      '#loader-bar',
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'power2.inOut',
      },
      0
    );

    loaderTl.add(() => {
      document.body.classList.remove('is-loading');
      onLoaded();
    });

    loaderTl.to('#loader', {
      yPercent: -100,
      duration: 0.85,
      ease: 'power4.inOut',
    });
  }, [onLoaded]);

  return (
    <div id="loader" className="loader" aria-hidden="true">
      <div className="loader-counter">
        <span id="loader-num">{progress}</span>
      </div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" id="loader-bar"></div>
      </div>
      <div className="loader-label">Loading</div>
    </div>
  );
};
