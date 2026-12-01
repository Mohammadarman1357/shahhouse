import { SITE } from '@/data/site';

// There is no booking backend, so "reserve" opens the visitor's mail client.
export function reserveByEmail() {
  if (typeof window === 'undefined') return;
  const subject = encodeURIComponent('Table reservation');
  const body = encodeURIComponent('Hi shahhouse,\n\nI would like to book a table for ___ people on ___ at ___.\n');
  window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${body}`;
}
