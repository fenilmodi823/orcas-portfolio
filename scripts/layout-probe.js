// scripts/layout-probe.js — Stage B Portfolio layout probe (Task 0 Step 5).
// Paste into evaluate_script; returns acceptance numbers in CSS px.
() => {
  const W = innerWidth, H = innerHeight;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const min = coarse ? 44 : 24;
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const targets = [...document.querySelectorAll('a[href], button, summary, [role="button"]')].filter(vis);
  const small = targets
    .filter((el) => !el.closest('.doc p, .doc li, .prose')) // inline links in running text are exempt (WCAG 2.5.8)
    .map((el) => { const r = el.getBoundingClientRect(); return { t: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }; })
    .filter((r) => r.w < min || r.h < min);
  const overflow = [...document.querySelectorAll('main *')].filter(vis)
    .filter((el) => el.scrollWidth > el.clientWidth + 1 && !['auto', 'scroll'].includes(getComputedStyle(el).overflowX) && el.tagName !== 'PRE')
    .map((el) => el.className || el.tagName).slice(0, 10);
  const hero = document.querySelector('.hero');
  const fold = hero ? ['h1', '.hero-sentence', '.hero-actions'].map((s) => { const e = hero.querySelector(s); return e ? Math.round(e.getBoundingClientRect().bottom) : null; }) : null;
  return { W, H, coarse, hScroll: document.documentElement.scrollWidth > W, small, overflow, fold };
}
