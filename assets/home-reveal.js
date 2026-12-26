// Progressive one-shot scroll reveals for the landing page.
// Elements stay visible by default for SSR, no-JS, and reduced-motion visitors.

const REVEAL_GROUPS = [
  { selector: '.landing-mission .landing-section-head > *', step: 70, max: 210 },
  { selector: '.landing-community > .landing-section-head > *', step: 70, max: 140 },
  { selector: '.landing-chapter-copy > :is(h2, h3, p)', step: 75, max: 150 },
  { selector: '.landing-feature-descriptions > div', step: 75, max: 225 },
  { selector: '.landing-chapter > .landing-app-window', base: 100, step: 0, max: 100 },
  { selector: '.landing-cooking-previews > *', base: 90, step: 85, max: 175 },
  { selector: '.landing-mobile-previews', base: 100, step: 0, max: 100 },
  { selector: '.landing-feature-previews > .landing-app-window', base: 90, step: 80, mod: 2, max: 170 },
  { selector: '.landing-trust .landing-section-head > *', step: 70, max: 140 },
  { selector: '.landing-trust-grid > article', step: 90, max: 180 },
  { selector: '.landing-journal-invite > div > *', step: 70, max: 210 },
];

function collectTargets(root) {
  const seen = new Set();
  const targets = [];
  const narrow = window.matchMedia('(max-width: 760px)').matches;

  for (const group of REVEAL_GROUPS) {
    const nodes = root.querySelectorAll(group.selector);
    const byParent = new Map();
    for (const node of nodes) {
      if (seen.has(node)) continue;
      seen.add(node);
      const parent = node.parentElement || root;
      const index = byParent.get(parent) ?? 0;
      byParent.set(parent, index + 1);

      const effectiveIndex = group.mod ? index % group.mod : index;
      const base = narrow ? 0 : (group.base ?? 0);
      const step = narrow && group.selector.includes('trust-grid') ? 0 : (group.step ?? 0);
      const delay = Math.min(base + effectiveIndex * step, group.max ?? 240);
      targets.push({ node, delay });
    }
  }
  return targets;
}

export function observeLandingReveal(root) {
  if (!root || typeof window === 'undefined' || !window.IntersectionObserver) {
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) {
    return null;
  }

  const pending = new Set();
  const viewportCutoff = window.innerHeight;

  for (const { node, delay } of collectTargets(root)) {
    const rect = node.getBoundingClientRect();
    if (rect.top < viewportCutoff) {
      continue;
    }
    if (delay > 0) {
      node.style.setProperty('--reveal-delay', `${delay}ms`);
    }
    node.dataset.reveal = 'pending';
    pending.add(node);
  }

  if (pending.size === 0) {
    return null;
  }

  const cleanup = () => {
    reducedMotion.removeEventListener('change', onMotionChange);
    observer.disconnect();
  };

  const reveal = node => {
    if (!pending.delete(node)) return;
    node.dataset.reveal = 'visible';
    observer.unobserve(node);
    if (pending.size === 0) {
      cleanup();
    }
  };

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          reveal(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
  );

  for (const node of pending) {
    observer.observe(node);
  }

  function onMotionChange() {
    if (!reducedMotion.matches) return;
    for (const node of Array.from(pending)) {
      reveal(node);
    }
  }
  reducedMotion.addEventListener('change', onMotionChange);

  return {
    dispose() {
      cleanup();
      for (const node of pending) {
        delete node.dataset.reveal;
        node.style.removeProperty('--reveal-delay');
      }
      pending.clear();
    },
  };
}

export function disposeLandingReveal(handle) {
  if (handle && typeof handle.dispose === 'function') {
    handle.dispose();
  }
}
