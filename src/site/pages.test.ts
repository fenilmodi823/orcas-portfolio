import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { readPage, links } from './dist';

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

describe('the other pages (spec §6.3)', () => {
  it('pdf links resolve to files that exist', () => {
    const pdfs = links(readPage('/cv')).filter((h) => h.endsWith('.pdf'));
    expect(pdfs).toEqual(['/files/Fenil_Modi_Resume.pdf', '/files/Fenil_Modi_CV.pdf']);
    for (const p of pdfs) expect(existsSync(`public${p}`), p).toBe(true);
  });

  it('cv has print styles', () => {
    expect(readPage('/cv')).toMatch(/@media print/);
  });

  it('phones get the capture link, wider screens the click-to-load window', () => {
    const o = readPage('/projects/orcas');
    expect(o).toMatch(/id="simLaunch"/);
    expect(o).toMatch(/class="sim-phone"[^>]*href="https:\/\/orcas-simulation\.vercel\.app\/"/);
    expect(o).toMatch(/@media \((max-width: ?47\.99rem|width ?<= ?47\.99rem)\)[^}]*\.sim-stage[^}]*display: ?none/);
    expect(o).not.toContain('Best on a desktop browser');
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

  it('phases are current', () => {
    expect(strip(readPage('/projects/orcas'))).toContain('spacecraft beyond Earth orbit');
    expect(strip(readPage('/projects/orcas'))).not.toContain('Spacecraft are next');
  });

  it('404: one line and two links', () => {
    const n = readPage('/404').match(/<main[\s\S]*<\/main>/)![0];
    expect(links(n)).toEqual(['/', 'https://orcas-simulation.vercel.app/']);
  });
});
