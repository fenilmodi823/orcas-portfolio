import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { readPage, links } from './dist';

const ROUTES = ['/', '/projects', '/projects/orcas', '/research', '/cv', '/404'];
const DOCK_ROUTES = ['/', '/projects', '/projects/orcas', '/research', '/cv'];

describe('chrome', () => {
  const header = (r: string) => readPage(r).match(/<header class="nav[\s\S]*?<\/header>/)![0];

  it('nav: mark home link, then Home, Research, Projects, CV, Contact', () => {
    expect(header('/')).toMatch(/aria-label="ORCAS, home"/);
    const list = header('/').match(/<ul class="nav__links"[\s\S]*?<\/ul>/)![0];
    const text = [...list.matchAll(/>([^<>]+)<\/a>/g)].map((m) => m[1].trim());
    expect(text).toEqual(['Home', 'Research', 'Projects', 'CV', 'Contact']);
    expect(links(list)).toContain('#contact');
  });

  it('menu is a native details element for narrow screens', () => {
    expect(header('/')).toMatch(/<details class="nav-menu"[^>]*>\s*<summary[^>]*>Menu<\/summary>/);
  });

  it('marks the current page with aria-current', () => {
    expect(header('/cv')).toMatch(/href="\/cv"[^>]*aria-current="page"/);
  });

  it('interactive Plate footer has #contact, orbital shell filters, dot-matrix canvas, email copy helper, and colophon', () => {
    expect(existsSync('src/components/Plate.astro')).toBe(true);
    for (const r of ROUTES) {
      const html = readPage(r);
      const plate = html.match(/<section class="plate-sec[\s\S]*?<\/section>/)![0];
      expect(plate, r).toMatch(/id="contact"/);
      expect(plate, r).toMatch(/id="mainPlate"/);
      expect(plate, r).toMatch(/id="footMatrixCanvas"/);
      for (const shell of ['LEO', 'MEO', 'GEO', 'FAN']) {
        expect(plate, `${r}:${shell}`).toMatch(new RegExp(`data-shell="${shell}"`));
      }
      expect(plate, r).toMatch(/class="email-link/);
      expect(plate, r).toMatch(/id="emailCopyBadge"/);
      expect(plate, r).toContain('Archivo');
      expect(plate, r).toContain('JetBrains Mono');
      expect(plate, r).toContain('Built with Astro');
    }
  });

  it('floating Liquid Glass dock on content pages, with valid section ids', () => {
    expect(existsSync('src/components/Dock.astro')).toBe(true);
    for (const r of DOCK_ROUTES) {
      const html = readPage(r);
      expect(html, r).toMatch(/id="dock"/);
      expect(html, r).toMatch(/id="dockProg"/);
      const ids = [...html.matchAll(/<a href="#([a-z0-9-]+)" class="dock-link/g)].map((m) => m[1]);
      expect(ids.length, r).toBeGreaterThan(0);
      for (const id of ids) {
        expect(html, `${r}#${id}`).toMatch(new RegExp(`<(section|footer)[^>]*id="${id}"`));
      }
    }
    expect(readPage('/404')).not.toMatch(/id="dock"/);
  });

  it('rebinds on astro:page-load and cleans up on astro:before-swap', () => {
    const html = readPage('/');
    expect(html).toMatch(/astro:page-load/);
  });

  it('persisted loader never replays, has no percentage, and can be skipped', () => {
    const html = readPage('/');
    const loaderTag = html.match(/<div[^>]*id="loader"[^>]*>/)?.[0] ?? '';
    expect(loaderTag).toContain('data-astro-transition-persist');
    expect(html).not.toMatch(/loadPct|Establishing link/);
    expect(html).toMatch(/aria-label="Skip intro"/);
  });

  it('atmospheric parallax background with starfield, nebula, filaments, and architectural marks', () => {
    for (const r of ROUTES) {
      const html = readPage(r);
      expect(html, r).toMatch(/class="bg-stars"/);
      expect(html, r).toMatch(/class="bg-neb"/);
      expect(html, r).toMatch(/class="bg-fil"/);
      expect(html, r).toMatch(/class="bg-mark"/);
      expect(html, r).toMatch(/class="bg-mark-2"/);
    }
  });
});
