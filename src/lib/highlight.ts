/**
 * Lightweight, zero-dependency syntax highlighter for already-HTML-escaped code.
 * Emits only `<span class="tok-*">` elements styled via `tokens.css` variables.
 */

const PY_KW =
  /\b(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b/g;

const JS_KW =
  /\b(?:as|async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|interface|let|new|null|of|readonly|return|static|super|switch|this|throw|true|try|type|typeof|undefined|var|void|while|yield)\b/g;

const SH_KW =
  /\b(?:cd|cp|curl|docker|echo|export|fi|for|git|if|in|mkdir|node|npm|npx|pip|python|python3|rm|set|then|uv|vite|jupyter)\b/g;

const LANG_MAP: Record<string, 'py' | 'js' | 'sh' | 'json'> = {
  py: 'py',
  python: 'py',
  js: 'js',
  jsx: 'js',
  ts: 'js',
  tsx: 'js',
  javascript: 'js',
  typescript: 'js',
  sh: 'sh',
  bash: 'sh',
  shell: 'sh',
  zsh: 'sh',
  powershell: 'sh',
  ps1: 'sh',
  pwsh: 'sh',
  json: 'json',
};

/** Highlight an already-escaped (`esc()`) code string safely using token placeholders. */
export function highlightCode(escapedCode: string, rawLang: string): string {
  const kind = LANG_MAP[rawLang.trim().toLowerCase()];
  if (!kind) return escapedCode;

  const tokens: string[] = [];
  const stash = (cls: string, text: string) => {
    const idx = tokens.length;
    tokens.push(`<span class="tok-${cls}">${text}</span>`);
    return `\0T${idx}\0`;
  };

  let s = escapedCode;

  // 1. Comments (single-line)
  if (kind === 'py' || kind === 'sh') {
    s = s.replace(/(^|\s)(#[^\n]*)/gm, (_m, lead: string, cm: string) => lead + stash('cm', cm));
  } else if (kind === 'js') {
    s = s.replace(/(\/\/[^\n]*)/g, (cm) => stash('cm', cm));
  }

  // 2. Quoted strings (already HTML-escaped: &quot;...&quot; or '...')
  s = s.replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|'(?:\\.|[^'\n])*?')/g, (str) =>
    stash('str', str),
  );

  // 3. Keywords
  if (kind === 'py') {
    s = s.replace(PY_KW, (kw) => stash('kw', kw));
  } else if (kind === 'js') {
    s = s.replace(JS_KW, (kw) => stash('kw', kw));
  } else if (kind === 'sh') {
    s = s.replace(SH_KW, (kw) => stash('kw', kw));
  } else if (kind === 'json') {
    s = s.replace(/\b(?:true|false|null)\b/g, (kw) => stash('kw', kw));
  }

  // 4. Numbers
  s = s.replace(/\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/gi, (num) => stash('num', num));

  return s.replace(/\0T(\d+)\0/g, (_m, i: string) => tokens[Number(i)]);
}
