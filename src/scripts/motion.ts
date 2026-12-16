/**
 * Site-wide motion: scroll reveals, count-up numbers, header state and the
 * mobile action bar. Content is fully visible without JavaScript; the `js`
 * class on <html> (set inline in the head) opts elements into animation.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Scroll reveal ---------- */
const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger] > *');

document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    (child as HTMLElement).style.setProperty('--reveal-delay', `${Math.min(i, 8) * 70}ms`);
  });
});

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealTargets.forEach((el) => io.observe(el));
}

/* ---------- Count-up numbers ---------- */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');

function runCounter(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals ?? 0);
  const duration = 1400;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

if (!reduceMotion && 'IntersectionObserver' in window) {
  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target as HTMLElement);
          countIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = (0).toFixed(Number(el.dataset.decimals ?? 0));
    countIO.observe(el);
  });
}

/* ---------- Header and mobile action bar react to scroll ---------- */
const header = document.querySelector('.header');
const actionBar = document.querySelector('.action-bar');
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  actionBar?.classList.toggle('is-visible', y > 420);
  ticking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true },
);
onScroll();
