import { describe, it, expect } from 'vitest';
import { renderMarkdown } from './markdown';

describe('renderMarkdown — sanitization & GFM features', () => {
  const payloads = [
    '<img src=x onerror="alert(1)">',
    '[click me](javascript:alert(1))',
    '![x](data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==)',
    '<script>alert(1)</script>',
    '<div "><img src=x onerror=alert(1)>">',
    '<iframe src="javascript:alert(1)"></iframe>',
  ];

  for (const payload of payloads) {
    it(`neutralizes: ${payload.slice(0, 40)}`, () => {
      const html = renderMarkdown(payload);
      expect(html).not.toMatch(/onerror\s*=/i);
      expect(html).not.toMatch(/<script/i);
      expect(html).not.toMatch(/<iframe/i);
      expect(html).not.toMatch(/javascript:/i);
    });
  }

  it('only emits tags the renderer itself produces', () => {
    const html = renderMarkdown('# Title\n\nSome *text* with `code`.\n\n```python\ndef f(x):\n    return x + 1\n```');
    const tags = [...html.matchAll(/<\/?([a-z0-9]+)/gi)].map((m) => m[1].toLowerCase());
    const allowed = new Set([
      'h1', 'h2', 'h3', 'p', 'em', 'strong', 'code', 'pre', 'span',
      'a', 'ul', 'ol', 'li', 'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img', 'hr',
    ]);
    for (const tag of tags) expect(allowed.has(tag)).toBe(true);
  });

  it('rejects a non-whitelisted URL scheme on links', () => {
    const html = renderMarkdown('[x](ftp://evil.example/payload)');
    expect(html).toContain('href="#"');
  });

  it('allows a normal https link with rel=noopener', () => {
    const html = renderMarkdown('[docs](https://example.com)');
    expect(html).toContain('href="https://example.com"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('target="_blank"');
  });

  it('rewrites relative image paths and repo file links when base URLs are supplied', () => {
    const opts = {
      rawBaseUrl: 'https://raw.githubusercontent.com/fenilmodi823/diablex/HEAD/',
      repoBlobUrl: 'https://github.com/fenilmodi823/diablex/blob/HEAD/',
    };
    const md = '![Dashboard](docs/screenshot.png)\n\nSee [Run Guide](./RUN.md) and [Live](https://example.com).';
    const html = renderMarkdown(md, opts);
    expect(html).toContain('src="https://raw.githubusercontent.com/fenilmodi823/diablex/HEAD/docs/screenshot.png"');
    expect(html).toContain('href="https://github.com/fenilmodi823/diablex/blob/HEAD/RUN.md"');
    expect(html).toContain('href="https://example.com"');
  });

  it('renders linked badges and GFM tables cleanly', () => {
    const md = '[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)\n\n| A | B |\n| --- | --- |\n| 1 | 2 |';
    const html = renderMarkdown(md);
    expect(html).toContain('<a href="https://react.dev/"');
    expect(html).toContain('<img alt="React" src="https://img.shields.io/badge/React-19-blue.svg" loading="lazy">');
    expect(html).toContain('<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>');
  });

  it('highlights fenced code blocks without unescaping HTML', () => {
    const md = '```python\n# safe <script>\ndef run(n):\n    return "ok" if n > 0 else None\n```';
    const html = renderMarkdown(md);
    expect(html).toContain('<code class="lang-python">');
    expect(html).toContain('<span class="tok-cm"># safe &lt;script&gt;</span>');
    expect(html).toContain('<span class="tok-kw">def</span>');
    expect(html).toContain('<span class="tok-str">&quot;ok&quot;</span>');
    expect(html).toContain('<span class="tok-num">0</span>');
    expect(html).not.toContain('<script>');
  });
});
