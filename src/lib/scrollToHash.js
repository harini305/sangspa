/** Scroll so the section's heading row sits right under the header (CSS scroll-margin/padding do the offset). */
export function scrollToHash(hash, behavior = 'smooth') {
  if (!hash || hash === '#') return false;
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : behavior });
  return true;
}
