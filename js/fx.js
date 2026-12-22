/** fx.js — small visual effects. All of them switch off for visitors who prefer reduced motion. */

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Fades sections in as they scroll into view. */
export function initReveal() {
  const items = [...document.querySelectorAll('.reveal')];
  if (!('IntersectionObserver' in window) || reducedMotion()) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}

/** Thin bar at the top that fills as the page is read. */
export function initScrollProgress(bar) {
  if (!bar || reducedMotion()) return;
  const update = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, root.scrollTop / max) : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
