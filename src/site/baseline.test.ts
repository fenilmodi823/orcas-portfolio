import { describe, it, expect } from 'vitest';
import { readPage, links } from './dist';

const ROUTES = ['/', '/projects', '/projects/orcas', '/research', '/cv', '/404'];

describe('kept through the redesign', () => {
  it.each(ROUTES)('%s builds', (route) => {
    expect(readPage(route)).toContain('<html lang="en"');
  });

  it('keeps every canonical outbound link and excludes Instagram', () => {
    const all = ROUTES.flatMap((r) => links(readPage(r)));
    for (const href of [
      'https://orcas-simulation.vercel.app/',
      'https://github.com/fenilmodi823',
      'https://www.linkedin.com/in/fenilmodi823/',
      'https://orcid.org/0009-0006-3359-8792',
      'mailto:fenilmmodi@gmail.com',
      'https://doi.org/10.1109/ICSSIT69151.2026.11656410',
      'https://github.com/fenilmodi823/diablex',
      'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
      'https://github.com/fenilmodi823/Space-Science',
    ]) expect(all, href).toContain(href);
    expect(all.join(' ')).not.toContain('instagram.com');
  });

  it('keeps #contact and the email link on every page', () => {
    for (const r of ROUTES) {
      const html = readPage(r);
      expect(html, r).toMatch(/id="contact"/);
      expect(html, r).toMatch(/class="[^"]*email-link/);
    }
  });

  it('keeps the JSON-LD', () => {
    expect(readPage('/')).toContain('"@type":"Person"');
    expect(readPage('/research')).toContain('"@type":"ScholarlyArticle"');
  });
});
