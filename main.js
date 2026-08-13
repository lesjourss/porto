/**
 * Porto v3 — GSAP Vertical Card Stacking Architecture
 *
 * Animations:
 * 1. Loader → page unveil
 * 2. Hero → staggered word-slide reveal
 * 3. Work → GSAP 3D Vertical Card Deck Stacking (scale, opacity, depth)
 * 4. About → SplitType text reveal & stat counters
 * 5. Capabilities → staggered list slide
 * 6. Contact → scrub-reveal headline
 * 7. Custom cursor + Lenis smooth scroll
 * 8. Moments → masonry image reveal with clip-path & stagger
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────
   1. LENIS SMOOTH SCROLL
────────────────────────────────────────────── */
const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ──────────────────────────────────────────────
   2. CUSTOM CURSOR
────────────────────────────────────────────── */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

if (dot && ring && window.matchMedia('(hover: hover)').matches) {
  let mx = 0, my = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    gsap.set(dot, { x: mx, y: my });
  });

  gsap.ticker.add(() => {
    gsap.to(ring, {
      x: mx,
      y: my,
      duration: 0.55,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  });

  const hoverTargets = document.querySelectorAll('a, button, .cap-item, .p-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hovering'));
  });
}

/* ──────────────────────────────────────────────
   3. PAGE LOADER & INITIAL STATE
────────────────────────────────────────────── */
document.body.classList.add('is-loading');

// Immediately hide reveal elements behind loader to prevent visual flash
gsap.set(['.site-header', '.eyebrow-line', '.eyebrow-text', '.headline-word', '.hero-sub', '.cta-link', '.hero-number'], {
  opacity: 0,
});

const loaderObj = { n: 0 };
const loaderTl = gsap.timeline();

loaderTl.to(loaderObj, {
  n: 100,
  duration: 1.5,
  ease: 'power2.inOut',
  onUpdate() {
    const el = document.getElementById('loader-num');
    if (el) el.textContent = Math.round(loaderObj.n);
  },
});

loaderTl.to('#loader-bar', {
  scaleX: 1,
  duration: 1.5,
  ease: 'power2.inOut',
}, 0);

// Trigger animation initialization BEFORE curtain lifts
loaderTl.add(() => {
  document.body.classList.remove('is-loading');
  initAnimations();
});

// Lift curtain seamlessly alongside initial reveal
loaderTl.to('#loader', {
  yPercent: -100,
  duration: 0.85,
  ease: 'power4.inOut',
});

/* ──────────────────────────────────────────────
   4. MAIN ANIMATIONS
────────────────────────────────────────────── */
function initAnimations() {

  /* ── 4a. HERO REVEAL ── */
  gsap.fromTo('.eyebrow-line', 
    { scaleX: 0, opacity: 1, transformOrigin: 'left center' }, 
    { scaleX: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
  );

  gsap.fromTo('.eyebrow-text', 
    { opacity: 0, x: 20 }, 
    { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.25 }
  );

  const words = gsap.utils.toArray('.headline-word');
  gsap.fromTo(words, 
    { opacity: 0, yPercent: 110 }, 
    { opacity: 1, yPercent: 0, duration: 1.0, ease: 'power4.out', stagger: 0.12, delay: 0.15 }
  );

  gsap.fromTo(['.hero-sub', '.cta-link'], 
    { opacity: 0, y: 24 }, 
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.4 }
  );

  gsap.fromTo('.hero-number', 
    { opacity: 0 }, 
    { opacity: 1, duration: 0.6, delay: 0.6 }
  );

  /* ── 4b. NAV ── */
  gsap.fromTo('.site-header', 
    { opacity: 0, y: -10 }, 
    { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.3 }
  );

  /* ── 4c. GSAP VERTICAL 3D CARD STACK ── */
  const cards = gsap.utils.toArray('.p-card');
  cards.forEach((card, index) => {
    // Only apply scale-down to cards that are covered by subsequent cards
    if (index < cards.length - 1) {
      const nextCard = cards[index + 1];

      gsap.to(card, {
        scale: 0.92,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: nextCard,
          start: 'top 85%',
          end: 'top 120px',
          scrub: true,
        },
      });
    }
  });

  /* ── 4d. ABOUT TEXT REVEAL ── */
  const aboutTitle = document.querySelector('.about-title');
  if (aboutTitle) {
    const split = new SplitType(aboutTitle, { types: 'words' });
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

  /* ── 4e. ABOUT STAT COUNTERS ── */
  document.querySelectorAll('.astat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter() {
        gsap.to({ n: 0 }, {
          n: target,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate() {
            el.textContent = Math.floor(this.targets()[0].n);
          },
        });
      },
    });
  });

  /* ── 4f. CAPABILITIES LIST ── */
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

  /* ── 4g. ABOUT BIG NUMBER PARALLAX ── */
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

  /* ── 4h. CONTACT HEADLINE SCRUB REVEAL ── */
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

  /* ── 4i. CONTACT BOTTOM ── */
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

  /* ── 4j. SECTION LABELS ── */
  gsap.utils.toArray('.section-label').forEach(el => {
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

  /* ── 4k. ABOUT BODY TEXT ── */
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



  /* ── 4m. FOOTER ── */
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
}

/* ──────────────────────────────────────────────
   5. SMOOTH ANCHOR SCROLL
────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) lenis.scrollTo(target, { offset: -64, duration: 1.4 });
  });
});

/* ──────────────────────────────────────────────
   6. MAGNETIC NAV LINKS
────────────────────────────────────────────── */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mousemove', e => {
    const rect = link.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
    gsap.to(link, { x, y, duration: 0.3, ease: 'power2.out' });
  });
  link.addEventListener('mouseleave', () => {
    gsap.to(link, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});

/* ──────────────────────────────────────────────
   7. HERO SCROLL PARALLAX
────────────────────────────────────────────── */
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

/* ──────────────────────────────────────────────
   8. MOMENTS MASONRY GALLERY
────────────────────────────────────────────── */
(function initMoments() {
  const section = document.getElementById('moments-section');
  if (!section) return;

  // Header text reveal
  const momTitle = section.querySelector('.moments-title');
  if (momTitle) {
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

  const momSub = section.querySelector('.moments-sub');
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

  // Each column enters with staggered delay
  const cols = section.querySelectorAll('.moments-col');
  cols.forEach((col, colIdx) => {
    const items = col.querySelectorAll('.m-item');

    items.forEach((item, itemIdx) => {
      const overlay = item.querySelector('.m-overlay');
      const img = item.querySelector('.m-img');

      // Set initial states
      gsap.set(overlay, { scaleY: 1, transformOrigin: 'top' });
      gsap.set(img, { scale: 1.12 });

      // Timeline: overlay wipes up, image scales to normal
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
    });
  });
})();
