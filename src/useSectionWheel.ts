import { useEffect } from 'react';

export function useSectionWheel() {
  useEffect(() => {
    const enabled = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
    const panels = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    const header = document.querySelector<HTMLElement>('.site-header');
    let lastWheel = -Infinity;
    let lockedUntil = -Infinity;
    let paging = false;

    function onWheel(event: WheelEvent) {
      if (!enabled.matches || !event.cancelable || event.defaultPrevented || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;

      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (paging && (gap < 140 || now < lockedUntil)) {
        event.preventDefault();
        return;
      }
      paging = false;

      const viewportTop = header?.getBoundingClientRect().bottom ?? 0;
      const bounds = panels.map((panel) => panel.getBoundingClientRect());
      const index = bounds.findIndex(({ top, bottom }) => top <= viewportTop + 2 && bottom > viewportTop + 2);
      if (index < 0) return;

      const forward = event.deltaY > 0;
      const current = bounds[index];
      // Let oversized panels scroll naturally until the reader reaches the edge.
      if (forward ? current.bottom > window.innerHeight + 2 : current.top < viewportTop - 2) return;

      const next = bounds[index + (forward ? 1 : -1)];
      if (!next) return;

      event.preventDefault();
      paging = true;
      lockedUntil = now + 420;
      const target = forward ? next.top - viewportTop : Math.max(next.top - viewportTop, next.bottom - window.innerHeight);
      window.scrollBy({ top: target, behavior: 'smooth' });
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);
}
