// Holds the single Lenis instance so any component can scroll or pause it
// without prop drilling.
let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

export function scrollToId(id, offset = 0) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, { offset, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
