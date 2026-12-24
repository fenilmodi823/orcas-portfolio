import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const SRC_DIR = resolve(process.cwd(), 'src');
const TOKENS_PATH = join(SRC_DIR, 'styles', 'tokens.css');
const BASE_PATH = join(SRC_DIR, 'styles', 'base.css');
const SIBLING_TOKENS_PATH = resolve(process.cwd(), '../orcas/frontend/src/styles/tokens.css');

const RUNTIME_CSS_VARS = new Set([
  '--mark-op',
  '--mark-blur',
  '--len',
  '--tilt',
  '--tiltX',
  '--tiltY',
  '--orca-body',
  '--orca-mark',
]);

function collectStyleSources(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return collectStyleSources(full);
    return /\.(css|astro)$/.test(full) ? [full] : [];
  });
}

function readNormalized(filePath: string): string {
  return readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
}

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function extractAstroStyles(content: string): string[] {
  return [...content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
}

function extractDefinedVars(text: string): Set<string> {
  const vars = new Set<string>();
  for (const m of text.matchAll(/(?:^|[{;\s`'"])(--[a-zA-Z0-9_-]+)\s*:/gm)) {
    vars.add(m[1]);
  }
  for (const m of text.matchAll(/setProperty\(\s*['"](--[a-zA-Z0-9_-]+)['"]/g)) {
    vars.add(m[1]);
  }
  return vars;
}

function extractRuleBlock(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`, 'm');
  return css.match(re)?.[1] ?? '';
}

function lineCount(content: string): number {
  const trimmed = content.endsWith('\n') ? content.slice(0, -1) : content;
  return trimmed.length === 0 ? 0 : trimmed.split('\n').length;
}

const styleFiles = collectStyleSources(SRC_DIR);
const globalVars = new Set([
  ...extractDefinedVars(stripComments(readNormalized(TOKENS_PATH))),
  ...extractDefinedVars(stripComments(readNormalized(BASE_PATH))),
]);

describe('cross-site UI surface contract (Design.md & Rules.md)', () => {
  it('keeps src/styles/tokens.css verbatim with orcas/frontend/src/styles/tokens.css after header comment', () => {
    const portfolio = readNormalized(TOKENS_PATH);
    const [header, ...rest] = portfolio.split('\n');
    expect(header).toMatch(/^\/\* Copied from orcas\/frontend\/src\/styles\/tokens\.css at [0-9a-f]{7,40}\. Edit there, then copy\. \*\/$/);
    if (existsSync(SIBLING_TOKENS_PATH)) {
      const sibling = readNormalized(SIBLING_TOKENS_PATH);
      expect(rest.join('\n')).toBe(sibling);
    }
  });

  it('defines every var(--...) in tokens.css, base.css, local file, or RUNTIME_CSS_VARS', () => {
    const violations: string[] = [];
    for (const file of styleFiles) {
      const raw = readNormalized(file);
      const cssBlocks = file.endsWith('.css') ? [raw] : extractAstroStyles(raw);
      if (cssBlocks.length === 0) continue;
      const localVars = extractDefinedVars(file.endsWith('.css') ? stripComments(raw) : raw);
      for (const block of cssBlocks) {
        const clean = stripComments(block);
        for (const m of clean.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) {
          const name = m[1];
          if (!globalVars.has(name) && !localVars.has(name) && !RUNTIME_CSS_VARS.has(name)) {
            violations.push(`${relative(SRC_DIR, file)}: undefined ${name}`);
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('uses var(--glass-blur) on every non-fallback backdrop-filter declaration', () => {
    const violations: string[] = [];
    for (const file of styleFiles) {
      const raw = readNormalized(file);
      const cssBlocks = file.endsWith('.css') ? [raw] : extractAstroStyles(raw);
      for (const block of cssBlocks) {
        const lines = stripComments(block).split('\n');
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!/backdrop-filter\s*:/.test(line)) continue;
          if (line.includes('@supports') || /backdrop-filter\s*:\s*none\b/.test(line)) continue;
          if (!line.includes('var(--glass-blur)')) {
            violations.push(`${relative(SRC_DIR, file)}:${i + 1}: ${line}`);
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('retires legacy --radius-xs and --radius-md outside tokens.css', () => {
    const violations: string[] = [];
    for (const file of styleFiles) {
      if (file === TOKENS_PATH) continue;
      const raw = readNormalized(file);
      const cssBlocks = file.endsWith('.css') ? [raw] : extractAstroStyles(raw);
      for (const block of cssBlocks) {
        const clean = stripComments(block);
        for (const legacy of ['--radius-xs', '--radius-md']) {
          if (clean.includes(legacy)) {
            violations.push(`${relative(SRC_DIR, file)}: uses legacy ${legacy}`);
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('forbids layout-thrashing transition: ... max-height rules', () => {
    const violations: string[] = [];
    const maxHeightTransitionRe = /\btransition\s*:[^;]*\bmax-height\b/i;
    for (const file of styleFiles) {
      const raw = readNormalized(file);
      const cssBlocks = file.endsWith('.css') ? [raw] : extractAstroStyles(raw);
      for (const block of cssBlocks) {
        const clean = stripComments(block);
        if (maxHeightTransitionRe.test(clean)) {
          violations.push(`${relative(SRC_DIR, file)}: animates max-height`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  describe('concentric Liquid Glass chrome hierarchy', () => {
    it('base.css .btn uses --radius-control and var(--focus-ring)', () => {
      const css = stripComments(readNormalized(BASE_PATH));
      const btn = extractRuleBlock(css, '.btn');
      expect(btn).toContain('border-radius: var(--radius-control)');
      expect(btn).not.toContain('--radius-pill');
      expect(extractRuleBlock(css, '.btn:focus-visible')).toContain('var(--focus-ring)');
    });

    it('nav.css uses concentric --radius-cell bar around --radius-control controls and glass tokens', () => {
      const navCssPath = join(SRC_DIR, 'styles', 'nav.css');
      expect(existsSync(navCssPath)).toBe(true);
      const css = stripComments(readNormalized(navCssPath));
      expect(css).not.toContain('--radius-pill');

      const bar = extractRuleBlock(css, '.nav__links');
      expect(bar).toContain('var(--glass-fill)');
      expect(bar).toContain('var(--glass-blur)');
      expect(bar).toContain('var(--glass-edge)');
      expect(bar).toContain('border-radius: var(--radius-cell)');

      expect(extractRuleBlock(css, '.nav__links a')).toContain('border-radius: var(--radius-control)');
      expect(extractRuleBlock(css, '.nav-menu summary')).toContain('border-radius: var(--radius-control)');
      const menu = extractRuleBlock(css, '.nav-menu ul');
      expect(menu).toContain('var(--glass-fill-raised)');
      expect(menu).toContain('border-radius: var(--radius-panel)');
      expect(css).toContain('var(--focus-ring)');
    });

    it('dock.css uses --radius-panel glass, CSS Grid disclosure, and var(--focus-ring)', () => {
      const dockCssPath = join(SRC_DIR, 'styles', 'dock.css');
      expect(existsSync(dockCssPath)).toBe(true);
      const css = stripComments(readNormalized(dockCssPath));

      const dock = extractRuleBlock(css, '.dock');
      expect(dock).toContain('var(--glass-fill)');
      expect(dock).toContain('var(--glass-blur)');
      expect(dock).toContain('var(--glass-edge)');
      expect(dock).toContain('border-radius: var(--radius-panel)');

      const panel = extractRuleBlock(css, '.dock-panel');
      expect(panel).toContain('display: grid');
      expect(panel).toContain('grid-template-rows: 0fr');
      expect(extractRuleBlock(css, '.dock.open .dock-panel')).toContain('grid-template-rows: 1fr');
      expect(css).toContain('var(--focus-ring)');
    });

    it('simulation-preview.css uses --radius-panel outer glass and --radius-control interactive controls', () => {
      const simCssPath = join(SRC_DIR, 'styles', 'simulation-preview.css');
      expect(existsSync(simCssPath)).toBe(true);
      const css = stripComments(readNormalized(simCssPath));

      const sim = extractRuleBlock(css, '.sim');
      expect(sim).toContain('var(--glass-fill)');
      expect(sim).toContain('var(--glass-blur)');
      expect(sim).toContain('var(--glass-edge)');
      expect(sim).toContain('border-radius: var(--radius-panel)');

      expect(extractRuleBlock(css, '.sim-reset')).toContain('border-radius: var(--radius-control)');
      expect(extractRuleBlock(css, '.sim-phone')).toContain('border-radius: var(--radius-control)');
      expect(extractRuleBlock(css, '.sim-hint')).toContain('border-radius: var(--radius-control)');
      expect(extractRuleBlock(css, '.sim-dot')).toContain('border-radius: var(--radius-pill)');
      expect(extractRuleBlock(css, '.sim-pill')).toContain('border-radius: var(--radius-pill)');
      expect(css).toContain('var(--focus-ring)');
    });

    it('keeps all stylesheets and harmonized chrome components at or below 250 lines', () => {
      const targets = [
        'styles/base.css',
        'styles/doc.css',
        'styles/home.css',
        'styles/nav.css',
        'styles/dock.css',
        'styles/overlay.css',
        'styles/work-index.css',
        'styles/simulation-preview.css',
        'components/Nav.astro',
        'components/Dock.astro',
        'components/Overlay.astro',
        'components/WorkIndex.astro',
        'components/SimulationPreview.astro',
      ];
      const violations: string[] = [];
      for (const rel of targets) {
        const full = join(SRC_DIR, rel);
        if (!existsSync(full)) {
          violations.push(`${rel}: missing`);
          continue;
        }
        const count = lineCount(readNormalized(full));
        if (count > 250) violations.push(`${rel}: ${count} lines (> 250)`);
      }
      expect(violations).toEqual([]);
    });
  });
});
