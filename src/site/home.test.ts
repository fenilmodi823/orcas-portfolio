import { describe, it, expect } from 'vitest';
import { readPage, links } from './dist';

const home = () => readPage('/');
const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([),.;:])/g, '$1');

describe('home', () => {
  it('hero: five-word head, concise lead, actions, and live UTC telemetry readout', () => {
    const hero = home().match(/<section class="hero[\s\S]*?<\/section>/)![0];
    expect(strip(hero.match(/<h1[\s\S]*?<\/h1>/)![0]).trim()).toBe('Systems that watch the sky');
    expect(strip(hero)).toContain('I build ORCAS, software that measures collision risk as probability.');
    const actions = hero.match(/<div class="hero-actions"[\s\S]*?<\/div>/)![0];
    expect(links(actions)).toEqual(['https://orcas-simulation.vercel.app/', '#orcas', 'mailto:fenilmmodi@gmail.com', '/cv']);
    expect(actions).toMatch(/class="btn btn-primary[^"]*"[^>]*>Open the simulation/);
    expect(hero).toMatch(/id="utcClock"/);
    expect(strip(hero)).toContain('Published on IEEE Xplore');
  });

  it('hero picture is a real capture with a factual caption', () => {
    const hero = home().match(/<section class="hero[\s\S]*?<\/section>/)![0];
    expect(hero).toMatch(/<picture[^>]*>[\s\S]*type="image\/webp"/);
    expect(hero).toMatch(/<figcaption/);
  });

  it('embeds the interactive ORCAS simulation preview window directly on the home page', () => {
    const orcas = home().match(/<section class="section wrap" id="orcas"[\s\S]*?<\/section>/)![0];
    expect(orcas).toMatch(/id="simLaunch"/);
    expect(orcas).toMatch(/id="simStage"/);
    expect(orcas).toMatch(/class="sim-phone"[^>]*href="https:\/\/orcas-simulation\.vercel\.app\/"/);
  });

  it('10 February 2009: the figures, exactly', () => {
    const s = strip(home());
    for (const v of ['584 m', '698.0 m', '11.7 km/s', '11.647 km/s', '16:55:59.796 UTC']) expect(s, v).toContain(v);
    expect(s).toContain("From the data published before the collision, its maximum collision probability for that pass is above NASA's threshold for action.");
    expect(s).not.toContain('would have flagged that collision as critical');
  });

  it('why distance is not enough: approved honest wording', () => {
    const s = strip(home());
    expect(s).toContain('the highest collision probability that uncertainty allows (maximum P c), for every pair it screens');
    expect(s).toContain('The distance they predicted was wrong by more than half a kilometre, and nothing in it said how wrong it might be.');
    expect(s).not.toMatch(/machine learning to compute that risk|a real probability of collision/);
    expect(s).not.toContain("They weren't wrong about the distance");
  });

  it('proofs: CARA match and a dated screening figure', () => {
    const s = strip(home());
    expect(s).toContain('12 / 12 NASA CARA reference cases matched, worst relative difference 1.115 × 10⁻⁴');
    expect(s).toMatch(/[\d,]+ objects screened in the run completed \d{1,2} [A-Z][a-z]+ 20\d\d/);
  });

  it('rest of the work lists Diablex, Quantum-Enhanced AES, and Space-Science wired to the in-app README overlay', () => {
    const page = home();
    expect(page).toMatch(/id="readme-overlay"/);
    expect(page).toMatch(/id="ovGhLink"/);
    const idx = page.match(/<ol class="work-index"[\s\S]*?<\/ol>/)![0];
    expect(links(idx)).toEqual([
      'https://github.com/fenilmodi823/diablex',
      'https://github.com/fenilmodi823/Quantum-Enhanced-AES-Encryption',
      'https://github.com/fenilmodi823/Space-Science',
    ]);
    expect(idx).toContain('data-readme-repo="diablex"');
    expect(idx).toContain('data-readme-repo="Quantum-Enhanced-AES-Encryption"');
    expect(idx).toContain('data-readme-repo="Space-Science"');
    expect(idx).not.toContain('University');
    expect(page).not.toContain('instagram.com');
    expect(page).toContain('https://orcid.org/0009-0006-3359-8792');
  });
});
