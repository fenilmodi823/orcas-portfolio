import { describe, it, expect } from 'vitest';
import { readPage, links } from './dist';

const ROUTES = ['/', '/projects', '/projects/orcas', '/research', '/cv', '/404'];

describe('kept through the redesign', () => {
  it.each(ROUTES)('%s builds', (route) => {
    expect(readPage(route)).toContain('<html lang="en"');
  });

  it('keeps every outbound link the site had', () => {
    const all = ROUTES.flatMap((r) => links(readPage(r)));
    for (const href of [
      'https://orcas-simulation.vercel.app/',
      'https://github.com/fenilmodi823',
      'https://www.linkedin.com/in/fenilmodi823/',
      'mailto:fenilmmodi@gmail.com',
      'https://doi.org/10.1109/ICSSIT69151.2026.11656410',
      'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
      'https://github.com/fenilmodi823/diablex-core',
      'https://github.com/fenilmodi823/University',
    ]) expect(all, href).toContain(href);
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
