import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');

/** Built HTML for a route ("/", "/cv", "/projects/orcas", "/404"). Fails loudly if `astro build` hasn't run. */
export function readPage(route: string): string {
  const file = route === '/404' ? join(DIST, '404.html') : join(DIST, route, 'index.html');
  if (!existsSync(file)) throw new Error(`${file} missing: run "npm run build" first (npm run verify does)`);
  return readFileSync(file, 'utf8');
}

/** Every href in a page, in document order. */
export function links(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
}
