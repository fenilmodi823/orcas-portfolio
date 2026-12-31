import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readPage, links } from './dist';

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const readPageWithCss = (route: string) => {
  const html = readPage(route);
  const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)]
    .map((m) => readFileSync(join('dist', m[1].replace(/^\//, '')), 'utf8'))
    .join('\n');
  return `${html}\n${css}`;
};

describe('the other pages', () => {
  it('pdf links resolve to files that exist', () => {
    const pdfs = links(readPage('/cv')).filter((h) => h.endsWith('.pdf'));
    expect(pdfs).toEqual(['/files/Fenil_Modi_Resume.pdf', '/files/Fenil_Modi_CV.pdf']);
    for (const p of pdfs) expect(existsSync(`public${p}`), p).toBe(true);
  });

  it('cv has print styles hiding interactive chrome', () => {
    const cv = readPage('/cv');
    expect(cv).toMatch(/@media print/);
    expect(cv).toMatch(/\.plate-sec/);
    expect(cv).toMatch(/\.dock/);
  });

  it('phones get the capture link, wider screens the click-to-load window on / and /projects/orcas', () => {
    for (const route of ['/', '/projects/orcas']) {
      const page = readPageWithCss(route);
      expect(page, route).toMatch(/id="simLaunch"/);
      expect(page, route).toMatch(/class="sim-phone"[^>]*href="https:\/\/orcas-simulation\.vercel\.app\/"/);
      expect(page, route).toMatch(/@media \((max-width: ?47\.99rem|width ?<= ?47\.99rem)\)[^}]*\.sim-stage[^}]*display: ?none/);
      expect(page, route).not.toContain('Best on a desktop browser');
    }
  });

  it('keeps the as-published labels on the case study', () => {
    expect(strip(readPage('/projects/orcas'))).toMatch(/as published/i);
  });

  it('research: the publication record as a definition list, wording unchanged', () => {
    const r = readPage('/research');
    expect(r).toMatch(/<dl class="record"/);
    const s = strip(r);
    for (const v of ['10.1109/ICSSIT69151.2026.11656410', '11656410', '1957', '1962']) expect(s, v).toContain(v);
    expect(s).not.toMatch(/sole author/i);
  });

  it('phases are current and no longer claim 3D models or scheduled refresh are unbuilt', () => {
    const text = strip(readPage('/projects/orcas'));
    expect(text).toContain('spacecraft beyond Earth orbit');
    expect(text).toContain('44 NASA 3D models');
    expect(text).toContain('03:00 UTC');
    expect(text).not.toContain('Spacecraft are next');
    expect(text).not.toContain('3D model pipeline is not started');
    expect(text).not.toContain('Still to come: 3D satellite models');
  });

  it('404: one line and two links', () => {
    const n = readPage('/404').match(/<main[\s\S]*<\/main>/)![0];
    expect(links(n)).toEqual(['/', 'https://orcas-simulation.vercel.app/']);
  });
});
