import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function files(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.(astro|css|ts)$/.test(f) && !f.endsWith('.test.ts')) out.push(p);
  }
  return out;
}
const SRC = files('src');
const read = (p: string) => readFileSync(p, 'utf8');

describe('the design token system', () => {
  it('tokens.css is the simulation copy, with its source line', () => {
    const t = read('src/styles/tokens.css');
    expect(t.split(/\r?\n/)[0]).toMatch(/^\/\* Copied from orcas\/frontend\/src\/styles\/tokens\.css at [0-9a-f]{7,40}\. Edit there, then copy\. \*\/$/);
    expect(t).toContain('--orca-cyan: #00e5ff;');
    expect(t).toContain('--font-text: "Archivo Variable"');
    expect(t).toContain('--glass-fill:');
    expect(t).toContain('--glass-blur:');
  });

  it('no colour literal outside tokens.css', () => {
    for (const f of SRC.filter((f) => !f.endsWith('tokens.css'))) {
      const scrubbed = read(f).replace(/href\s*[:=]\s*['"]#[^'"]+['"]/g, '');
      expect(scrubbed, f).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d/);
    }
  });

  it('no Plus Jakarta, no legacy token names, no transition: all', () => {
    for (const f of SRC) {
      const s = read(f);
      expect(s, f).not.toMatch(/Plus Jakarta/);
      expect(s, f).not.toMatch(/var\(--(cyan|cyan-lift|cyan-deep|text|text-xlo|line|line-hi|glass-sat|r-[a-z]+|t-fast|t-base|t-slow|void-2|void-3)\)/);
      expect(s, f).not.toMatch(/transition:\s*all/);
    }
  });

  it('labels are never tracked capitals', () => {
    for (const f of SRC) expect(read(f), f).not.toMatch(/text-transform:\s*uppercase/);
  });

  it('serves Archivo and drops Plus Jakarta', () => {
    expect(existsSync('public/fonts/archivo-latin-wdth-normal.woff2')).toBe(true);
    expect(existsSync('public/fonts/plus-jakarta-sans-variable.woff2')).toBe(false);
  });
});
