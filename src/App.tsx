import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import { useGSAP } from '@gsap/react';

import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WorkSection } from './components/WorkSection';
import { Marquee } from './components/Marquee';
import { Moments } from './components/Moments';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Lenis Smooth Scroll Setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateRaf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
    };
  }, []);

  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.4 });
    }
  }, []);

  // 2. Hide initial elements before loader finishes
  useEffect(() => {
    gsap.set(['.site-header', '.eyebrow-line', '.eyebrow-text', '.headline-word', '.hero-sub', '.cta-link', '.hero-number'], {
      opacity: 0,
    });
  }, []);

  // 3. GSAP Animations after loader finishes
  useGSAP(
    () => {
      if (!isLoaded) return;

      /* Hero Reveal */
      gsap.fromTo(
        '.eyebrow-line',
        { scaleX: 0, opacity: 1, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );

      gsap.fromTo(
        '.eyebrow-text',
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.25 }
      );

      const words = gsap.utils.toArray('.headline-word');
      gsap.fromTo(
        words,
        { opacity: 0, yPercent: 110 },
        { opacity: 1, yPercent: 0, duration: 1.0, ease: 'power4.out', stagger: 0.12, delay: 0.15 }
      );

      gsap.fromTo(
        ['.hero-sub', '.cta-link'],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.4 }
      );

      gsap.fromTo('.hero-number', { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.6 });

      /* Nav */
      gsap.fromTo(
        '.site-header',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.3 }
      );

      /* Work Grid Reveal */
      const pwCards = gsap.utils.toArray<HTMLElement>('.pw-card');
      pwCards.forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      /* About Text Reveal */
      const aboutTitle = document.querySelector('.about-title');
      if (aboutTitle) {
        const split = new SplitType(aboutTitle as HTMLElement, { types: 'words' });
        if (split.words) {
          gsap.from(split.words, {
            opacity: 0,
            y: 20,
            stagger: 0.03,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aboutTitle,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          });
        }
      }

      /* About Stat Counters */
      document.querySelectorAll<HTMLElement>('.astat-num').forEach((el) => {
        const targetAttr = el.getAttribute('data-target');
        if (!targetAttr) return;
        const target = parseInt(targetAttr, 10);
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter() {
            const obj = { n: 0 };
            gsap.to(obj, {
              n: target,
              duration: 1.4,
              ease: 'power3.out',
              onUpdate() {
                el.textContent = Math.floor(obj.n).toString();
              },
            });
          },
        });
      });

      /* Capabilities List */
      gsap.from('.cap-item', {
        opacity: 0,
        x: -30,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cap-list',
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      });

      /* About Big Number Parallax */
      gsap.to('.about-big-num', {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      /* Contact Headline Scrub Reveal */
      const contactRows = gsap.utils.toArray('.contact-headline-row');
      gsap.from(contactRows, {
        opacity: 0,
        yPercent: 40,
        stagger: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-headline',
          start: 'top 85%',
          end: 'bottom 60%',
          scrub: 1,
        },
      });

      /* Contact Bottom */
      gsap.from('.contact-bottom', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-bottom',
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });

      /* Section Labels */
      gsap.utils.toArray<HTMLElement>('.section-label').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: -16,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      /* About Body Text */
      gsap.from('.about-body p', {
        opacity: 0,
        y: 16,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-body',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* Hero Parallax */
      gsap.to('.hero-headline', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.hero-eyebrow', {
        yPercent: 30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '40% top',
          scrub: 1,
        },
      });

      /* Moments Masonry Gallery */
      const momTitle = document.querySelector('.moments-title');
      if (momTitle && momTitle.children.length > 0) {
        gsap.from(momTitle.children, {
          y: 60,
          opacity: 0,
          stagger: 0.12,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: momTitle,
            start: 'top 85%',
          },
        });
      }

      const momSub = document.querySelector('.moments-sub');
      if (momSub) {
        gsap.from(momSub, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: momSub,
            start: 'top 88%',
          },
        });
      }

      const cols = document.querySelectorAll('.moments-col');
      cols.forEach((col, colIdx) => {
        const items = col.querySelectorAll('.m-item');
        items.forEach((item, itemIdx) => {
          const overlay = item.querySelector('.m-overlay');
          const img = item.querySelector('.m-img');

          if (overlay && img) {
            gsap.set(overlay, { scaleY: 1, transformOrigin: 'top' });
            gsap.set(img, { scale: 1.12 });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: item,
                start: 'top 88%',
              },
              delay: colIdx * 0.15 + itemIdx * 0.08,
            });

            tl.to(overlay, {
              scaleY: 0,
              duration: 0.9,
              ease: 'power4.inOut',
            }).to(
              img,
              {
                scale: 1.05,
                duration: 0.9,
                ease: 'power4.out',
              },
              '<'
            );
          }
        });
      });

      /* Footer */
      gsap.from('.site-footer', {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [isLoaded], scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <Loader onLoaded={() => setIsLoaded(true)} />
      <CustomCursor />
      <Header onNavClick={handleSmoothScroll} />
      <main>
        <Hero onCtaClick={handleSmoothScroll} />
        <About />
        <WorkSection />
        <Marquee />
        <Moments />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
