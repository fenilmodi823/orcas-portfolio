import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { readPage, links } from './dist';

const ROUTES = ['/', '/projects', '/projects/orcas', '/research', '/cv', '/404'];

describe('chrome', () => {
  const header = (r: string) => readPage(r).match(/<header class="nav[\s\S]*?<\/header>/)![0];

  it('nav: mark home link, then Research, Projects, CV, Email', () => {
    expect(header('/')).toMatch(/aria-label="ORCAS, home"/);
    const list = header('/').match(/<ul class="nav__links"[\s\S]*?<\/ul>/)![0];
    const text = [...list.matchAll(/>([^<>]+)<\/a>/g)].map((m) => m[1].trim());
    expect(text).toEqual(['Research', 'Projects', 'CV', 'Email']);
    expect(links(list)).toContain('mailto:fenilmmodi@gmail.com');
  });

  it('menu is a native details element for narrow screens', () => {
    expect(header('/')).toMatch(/<details class="nav-menu"[^>]*>\s*<summary[^>]*>Menu<\/summary>/);
  });

  it('marks the current page with aria-current', () => {
    expect(header('/cv')).toMatch(/href="\/cv"[^>]*aria-current="page"/);
  });

  it('footer has #contact, the email copy helper, the index columns and the colophon', () => {
    for (const r of ROUTES) {
      const f = readPage(r).match(/<footer[\s\S]*?<\/footer>/)![0];
      expect(f, r).toMatch(/id="contact"/);
      expect(f, r).toMatch(/class="email-link/);
      expect(f, r).toContain('Archivo');
      expect(f, r).toContain('JetBrains Mono');
      expect(f, r).toContain('Built with Astro');
    }
  });

  it('contents list on the long pages only, with the page section ids', () => {
    expect(readPage('/')).toMatch(/<nav class="contents" aria-label="On this page"/);
    expect(readPage('/cv')).toMatch(/<nav class="contents"/);
    expect(readPage('/projects/orcas')).toMatch(/<nav class="contents"/);
    expect(readPage('/research')).not.toMatch(/<nav class="contents"/);
    const ids = [...readPage('/').matchAll(/<a href="#([a-z0-9-]+)" class="contents__link"/g)].map((m) => m[1]);
    for (const id of ids) expect(readPage('/'), id).toMatch(new RegExp(`<(section|footer)[^>]*id="${id}"`));
  });

  it('rebinds on astro:page-load', () => {
    expect(readPage('/')).toMatch(/astro:page-load/);
  });

  it('dock and plate are gone', () => {
    expect(existsSync('src/components/Dock.astro')).toBe(false);
    expect(existsSync('src/components/Plate.astro')).toBe(false);
    for (const r of ROUTES) expect(readPage(r), r).not.toMatch(/id="dock"|id="mainPlate"|footMatrixCanvas/);
  });

  it('persisted loader never replays, has no percentage, and can be skipped', () => {
    const html = readPage('/');
    const loaderTag = html.match(/<div[^>]*id="loader"[^>]*>/)?.[0] ?? '';
    expect(loaderTag).toContain('data-astro-transition-persist');
    expect(html).not.toMatch(/loadPct|Establishing link/);
    expect(html).toMatch(/aria-label="Skip intro"/);
  });

  it('one static star layer, no orca watermark', () => {
    const html = readPage('/');
    expect(html).not.toMatch(/bg-mark|bg-neb|bg-fil/);
    expect(html).toMatch(/class="bg-stars"/);
  });
});
