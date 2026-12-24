import { describe, it, expect } from 'vitest';
import { readPage } from './dist';
import { SKILLS } from '../data/skills';

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

describe('/projects (spec §6.3, §6.6, §9.1 #6)', () => {
  it('is an index list with exact 4 Selected Work cards: ORCAS, Diablex, Quantum-Enhanced AES, Space-Science', () => {
    const idx = readPage('/projects').match(/<ol class="work-index"[\s\S]*?<\/ol>/)![0];
    const iOrcas = idx.indexOf('/projects/orcas');
    const iDiablex = idx.indexOf('https://github.com/fenilmodi823/diablex');
    const iQuantum = idx.indexOf('https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption');
    const iSpace = idx.indexOf('https://github.com/fenilmodi823/Space-Science');
    expect(iOrcas).toBeGreaterThan(-1);
    expect(iOrcas).toBeLessThan(iDiablex);
    expect(iDiablex).toBeLessThan(iQuantum);
    expect(iQuantum).toBeLessThan(iSpace);
    expect(idx).not.toContain('orcas-portfolio');
    expect(idx).not.toContain('University');
    expect(idx).toContain('data-repo-name="orcas"');
  });

  it('skills carry no scores, dots or bars', () => {
    const page = readPage('/projects');
    expect(page).not.toMatch(/skill-(dot|bar|level)|data-level|aria-valuenow/);
    for (const g of SKILLS) for (const i of g.items) expect(Object.keys(i).sort()).toEqual(i.where ? ['name', 'where'] : ['name']);
  });

  it('applies the renames, merges and additions', () => {
    const names = SKILLS.flatMap((g) => g.items.map((i) => i.name));
    for (const n of ['JPL ephemerides (DE421 SPK, Horizons)', 'Collision probability under uncertainty (P_c, maximum P_c)', 'scikit-learn (Random Forest, feature engineering, grouped validation)', 'Astro', 'Testing (pytest, Vitest, golden-file tests)', 'PostgreSQL', 'GLSL shaders', 'Vercel static deployment']) expect(names, n).toContain(n);
    for (const n of ['TensorFlow & PyTorch', 'LSTM / time-series forecasting', 'C / C++', 'Java', 'Tailwind CSS', 'D3 & Chart.js', 'Matplotlib & Seaborn', 'PyVista & Cartopy', 'Jupyter & LaTeX', 'AWS & GCP & Linux']) expect(names, n).toContain(n);
    for (const n of ['Skyfield & SPICE kernels', 'Monte Carlo & uncertainty quantification', 'Random Forest & ensembles', 'Feature engineering', 'scikit-learn']) expect(names, n).not.toContain(n);
  });

  it('marks prototype-only work as such and never cites the plotting script', () => {
    const s = strip(readPage('/projects'));
    expect(s).not.toContain('generate_ml_plots');
    const pv = SKILLS.flatMap((g) => g.items).find((i) => i.name === 'PyVista & Cartopy')!;
    expect(pv.where).toBe('2025 prototype');
  });

  it('keeps the repo grid and its README overlay', () => {
    const p = readPage('/projects');
    expect(p).toMatch(/id="readme-overlay"/);
    expect(p).toMatch(/id="repositories"/);
  });
});
