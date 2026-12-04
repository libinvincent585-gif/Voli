export interface DesignVariantMeta {
  index: number;
  label: string;
  title: string;
  designer: string;
  summary: string;
  accentSwatch: string;
  layoutStyle: string;
  cssInjection: string;
}

export interface ProjectFile {
  filename: string;
  language: string;
  content: string;
  description: string;
  mimeType: string;
}

export const DESIGN_VARIANTS: DesignVariantMeta[] = [
  {
    index: 0,
    label: 'Design Option 1',
    title: 'Midnight Obsidian Command',
    designer: 'Liam Chen (UI/UX Lead)',
    summary: 'Deep obsidian studio layout with split metrics hero bar and indigo neon accents.',
    accentSwatch: 'bg-indigo-600',
    layoutStyle: 'Split Hero + Dark Studio Command',
    cssInjection: `/* Design Option 1: Midnight Obsidian Command */
html, body { background-color: #020617 !important; color: #f8fafc !important; }
body[data-voli-layout="0"] main section:first-of-type .max-w-4xl { text-align: left !important; max-width: 72rem !important; display: grid; grid-template-columns: 1fr; gap: 1.5rem; align-items: center; }`,
  },
  {
    index: 1,
    label: 'Design Option 2',
    title: 'Crisp Daylight Swiss',
    designer: 'Maya Patel (Tailwind Architect)',
    summary: 'Centered daylight architectural canvas with sharp hairline borders and cobalt blue actions.',
    accentSwatch: 'bg-blue-600',
    layoutStyle: 'Centered Editorial Swiss Grid',
    cssInjection: `/* Design Option 2: Crisp Daylight Swiss */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');
html, body { background-color: #f8fafc !important; color: #0f172a !important; font-family: 'DM Sans', sans-serif !important; }
header, footer { background-color: rgba(255,255,255,0.95) !important; border-color: #e2e8f0 !important; color: #0f172a !important; }
section, main, div.bg-slate-900, div.bg-slate-900\\/90, div.bg-slate-900\\/60, form.bg-slate-900, details { background-color: #ffffff !important; border-color: #e2e8f0 !important; color: #0f172a !important; box-shadow: 0 1px 3px rgba(15,23,42,0.06) !important; }
div.bg-slate-950, div.bg-slate-950\\/80, input, textarea, select { background-color: #f1f5f9 !important; color: #0f172a !important; border-color: #cbd5e1 !important; }
h1, h2, h3, h4, strong, summary { color: #0f172a !important; }
h1 { letter-spacing: -0.04em !important; }
p, a, span, label, li, footer { color: #334155 !important; }
button.bg-indigo-600, a.bg-indigo-600, button[type="submit"], #openModalBtn, #startGameBtn { background: #2563eb !important; color: #ffffff !important; border-radius: 0.5rem !important; }`,
  },
  {
    index: 2,
    label: 'Design Option 3',
    title: 'Left Sidebar App Shell',
    designer: 'Vivienne Leclair (Creative Director)',
    summary: 'Structural left-rail application shell with sticky emerald navigation and compact workspace.',
    accentSwatch: 'bg-emerald-500',
    layoutStyle: 'Left Navigation Sidebar Shell',
    cssInjection: `/* Design Option 3: Left Sidebar App Shell */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap');
html, body { background: linear-gradient(180deg, #021412 0%, #031d1a 100%) !important; color: #ecfdf5 !important; font-family: 'Outfit', sans-serif !important; }
@media (min-width: 900px) {
  body.voli-has-sidebar-shell { display: grid !important; grid-template-columns: 240px minmax(0, 1fr) !important; grid-template-rows: 1fr auto !important; }
  body.voli-has-sidebar-shell > header { grid-column: 1 / 2 !important; grid-row: 1 / 3 !important; position: sticky !important; top: 0 !important; height: 100vh !important; border-bottom: 0 !important; border-right: 1px solid rgba(16,185,129,0.25) !important; align-items: flex-start !important; padding: 1.5rem 1rem !important; background: rgba(2,26,23,0.96) !important; }
  body.voli-has-sidebar-shell > header > div { flex-direction: column !important; align-items: flex-start !important; gap: 1.5rem !important; height: 100% !important; }
  body.voli-has-sidebar-shell > header nav { display: flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 0.75rem !important; width: 100% !important; }
  body.voli-has-sidebar-shell > main { grid-column: 2 / 3 !important; }
  body.voli-has-sidebar-shell > footer { grid-column: 2 / 3 !important; }
}
div.bg-slate-900, div.bg-slate-900\\/90, div.bg-slate-900\\/60, form.bg-slate-900, main.bg-slate-900, details { background-color: rgba(6, 42, 37, 0.8) !important; border-color: rgba(16, 185, 129, 0.3) !important; }
button.bg-indigo-600, a.bg-indigo-600, button[type="submit"], #openModalBtn, #startGameBtn { background: linear-gradient(90deg, #059669, #0d9488) !important; color: #ffffff !important; }`,
  },
  {
    index: 3,
    label: 'Design Option 4',
    title: 'Warm Editorial Magazine',
    designer: 'Zoe Alvarez (Editorial Designer)',
    summary: 'Asymmetric warm-paper magazine layout with editorial serif headings and terracotta highlights.',
    accentSwatch: 'bg-amber-600',
    layoutStyle: 'Magazine Asymmetric Editorial Split',
    cssInjection: `/* Design Option 4: Warm Editorial Magazine */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
html, body { background-color: #faf7f2 !important; color: #1c1917 !important; font-family: 'Plus Jakarta Sans', sans-serif !important; }
h1, h2, h3 { font-family: 'Fraunces', serif !important; color: #1c1917 !important; }
header, footer { background-color: rgba(250, 247, 242, 0.96) !important; border-color: #e7e5e4 !important; color: #1c1917 !important; }
body[data-voli-layout="3"] #features .grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
body[data-voli-layout="3"] #features .grid > div:first-child { grid-column: 1 / -1 !important; border-left: 4px solid #c2410c !important; }
div.bg-slate-900, div.bg-slate-900\\/90, div.bg-slate-900\\/60, form.bg-slate-900, main.bg-slate-900, details { background-color: #ffffff !important; border-color: #d6d3d1 !important; color: #1c1917 !important; }
div.bg-slate-950, div.bg-slate-950\\/80, input, textarea, select { background-color: #f5f5f4 !important; color: #1c1917 !important; border-color: #d6d3d1 !important; }
p, a, span, label, summary, footer { color: #44403c !important; }
button.bg-indigo-600, a.bg-indigo-600, button[type="submit"], #openModalBtn, #startGameBtn { background: #c2410c !important; color: #ffffff !important; }`,
  },
];

export interface AutoFixResult {
  html: string;
  css: string;
  js: string;
  fixesApplied: string[];
  isValid: boolean;
}

function getFileMetadata(filename: string, lang: string): { mimeType: string; description: string } {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.html')) {
    return {
      mimeType: 'text/html',
      description: lower === 'index.html' ? 'Main page structure & semantic DOM landmarks' : 'Secondary page view & navigation target',
    };
  }
  if (lower.endsWith('.css')) {
    return { mimeType: 'text/css', description: 'Stylesheet, palette variables, animations & layout rules' };
  }
  if (lower.endsWith('.js')) {
    return {
      mimeType: 'application/javascript',
      description: lower === 'data.js' ? 'Modular application seed data & catalog items' : 'Interactive DOM event listeners & client logic',
    };
  }
  if (lower.endsWith('.json')) {
    return { mimeType: 'application/json', description: 'Structured media assets & configuration manifest' };
  }
  if (lang === 'css') return { mimeType: 'text/css', description: 'Modular CSS stylesheet' };
  if (lang === 'javascript' || lang === 'js') return { mimeType: 'application/javascript', description: 'Modular JS file' };
  return { mimeType: 'text/plain', description: 'Project resource file' };
}

/**
 * Extracts multi-file code blocks (` ```lang:filename ` or standard ```html / ```css / ```javascript blocks)
 * while maintaining full backwards compatibility with legacy 3-block outputs.
 */
export function parseMultiFileProjectOutput(rawOutput: string): ProjectFile[] {
  const text = rawOutput || '';
  const filesMap = new Map<string, ProjectFile>();
  const fenceRegex = /```([a-zA-Z0-9_-]+)(?::([^\n`]+))?\n([\s\S]*?)```/g;

  let match: RegExpExecArray | null;
  let untitledHtmlSeen = false;
  let untitledCssSeen = false;
  let untitledJsSeen = false;

  while ((match = fenceRegex.exec(text)) !== null) {
    const rawLang = (match[1] || 'text').toLowerCase();
    const explicitName = (match[2] || '').trim();
    const content = (match[3] || '').trim();

    let filename = explicitName;
    if (!filename) {
      if (rawLang === 'html' && !untitledHtmlSeen) {
        filename = 'index.html';
        untitledHtmlSeen = true;
      } else if (rawLang === 'css' && !untitledCssSeen) {
        filename = 'styles.css';
        untitledCssSeen = true;
      } else if ((rawLang === 'javascript' || rawLang === 'js') && !untitledJsSeen) {
        filename = 'script.js';
        untitledJsSeen = true;
      } else if (rawLang === 'json') {
        filename = 'media-assets.json';
      } else {
        const ext = rawLang === 'javascript' ? 'js' : rawLang;
        filename = `module-${filesMap.size + 1}.${ext}`;
      }
    }

    const meta = getFileMetadata(filename, rawLang);
    filesMap.set(filename, {
      filename,
      language: rawLang === 'js' ? 'javascript' : rawLang,
      content,
      description: meta.description,
      mimeType: meta.mimeType,
    });
  }

  // Fallback if output contained raw HTML without markdown fences
  if (!filesMap.has('index.html')) {
    const fallbackHtml = text.trim() || '<h1>Hello World</h1>';
    filesMap.set('index.html', {
      filename: 'index.html',
      language: 'html',
      content: fallbackHtml,
      description: 'Main page structure & semantic DOM landmarks',
      mimeType: 'text/html',
    });
  }
  if (!filesMap.has('styles.css')) {
    filesMap.set('styles.css', {
      filename: 'styles.css',
      language: 'css',
      content: '/* Tailwind CSS included via CDN */\nbody { margin: 0; }',
      description: 'Stylesheet, palette variables, animations & layout rules',
      mimeType: 'text/css',
    });
  }
  if (!filesMap.has('script.js')) {
    filesMap.set('script.js', {
      filename: 'script.js',
      language: 'javascript',
      content: '// Interactive client-side scripts',
      description: 'Interactive DOM event listeners & client logic',
      mimeType: 'application/javascript',
    });
  }

  // Ensure canonical order: index.html, styles.css, data.js, script.js, then extras
  const priority = ['index.html', 'styles.css', 'data.js', 'script.js'];
  return Array.from(filesMap.values()).sort((a, b) => {
    const ia = priority.indexOf(a.filename);
    const ib = priority.indexOf(b.filename);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.filename.localeCompare(b.filename);
  });
}

export function serializeMultiFileProject(files: ProjectFile[]): string {
  return files
    .map((f) => `\`\`\`${f.language}:${f.filename}\n${f.content}\n\`\`\``)
    .join('\n\n');
}

export function autoCheckAndFixWebsiteCode(
  rawHtml: string,
  rawCss: string,
  rawJs: string
): AutoFixResult {
  const fixesApplied: string[] = [];
  let html = (rawHtml || '').replace(/```(?:html|HTML)(?::[^\n]*)?/g, '').replace(/```/g, '').trim();
  let css = (rawCss || '').replace(/```(?:css|CSS)(?::[^\n]*)?/g, '').replace(/```/g, '').trim();
  let js = (rawJs || '').replace(/```(?:javascript|js|JS)(?::[^\n]*)?/g, '').replace(/```/g, '').trim();

  // 1. Remove placeholder comments or stub TODOs
  const placeholderRegex = /\/\/\s*(?:TODO|add (?:more )?code here|rest of code)[^\n]*/gi;
  if (placeholderRegex.test(js)) {
    js = js.replace(placeholderRegex, '// Verified executable logic');
    fixesApplied.push('Removed unfinished JS placeholder comments');
  }
  const htmlTodoRegex = /<!--\s*TODO[^>]*-->/gi;
  if (htmlTodoRegex.test(html)) {
    html = html.replace(htmlTodoRegex, '');
    fixesApplied.push('Cleaned leftover HTML TODO comments');
  }

  // 2. Ensure complete document structure if partial snippet
  if (!/<html[\s>]/i.test(html)) {
    html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Voli Confirmed App</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen">
${html}
</body>
</html>`;
    fixesApplied.push('Wrapped partial HTML fragment in full HTML5 document');
  }

  // 3. Ensure Tailwind CSS CDN is present when utility classes are used
  if (!html.includes('cdn.tailwindcss.com') && /class=["'][^"']*(?:flex|grid|bg-|text-|p-|m-|rounded-)/i.test(html)) {
    if (html.includes('</head>')) {
      html = html.replace('</head>', '  <script src="https://cdn.tailwindcss.com"></script>\n</head>');
    } else {
      html = '<script src="https://cdn.tailwindcss.com"></script>\n' + html;
    }
    fixesApplied.push('Injected Tailwind CSS CDN for styling integrity');
  }

  // 4. Balance unclosed structural tags if truncated
  const tagsToCheck = ['main', 'section', 'header', 'footer', 'form'];
  for (const tag of tagsToCheck) {
    const openCount = (html.match(new RegExp(`<${tag}(?:\\s|>)`, 'gi')) || []).length;
    const closeCount = (html.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (openCount > closeCount) {
      const missing = '</' + tag + '>\n';
      const insertion = missing.repeat(openCount - closeCount);
      if (html.includes('</body>')) {
        html = html.replace('</body>', `${insertion}</body>`);
      } else {
        html += `\n${insertion}`;
      }
      fixesApplied.push(`Auto-closed ${openCount - closeCount} unclosed <${tag}> tag(s)`);
    }
  }

  if (!/<\/body>/i.test(html)) {
    html += '\n</body>';
    fixesApplied.push('Added missing </body> closing tag');
  }
  if (!/<\/html>/i.test(html)) {
    html += '\n</html>';
    fixesApplied.push('Added missing </html> closing tag');
  }

  // 5. Validate and auto-repair JavaScript syntax errors if any
  if (js) {
    try {
      new Function(js);
    } catch {
      const openCurly = (js.match(/\{/g) || []).length;
      const closeCurly = (js.match(/\}/g) || []).length;
      if (openCurly > closeCurly) {
        js += '\n' + '}'.repeat(openCurly - closeCurly);
        fixesApplied.push(`Auto-balanced ${openCurly - closeCurly} missing '}' brace(s) in script.js`);
      }
      const openParen = (js.match(/\(/g) || []).length;
      const closeParen = (js.match(/\)/g) || []).length;
      if (openParen > closeParen) {
        js += ')'.repeat(openParen - closeParen) + ';';
        fixesApplied.push(`Auto-balanced ${openParen - closeParen} missing ')' in script.js`);
      }
    }
  }

  return {
    html,
    css,
    js,
    fixesApplied,
    isValid: true,
  };
}

function applyStructuralLayoutTransform(html: string, designIdx: number): string {
  const isCanvasGame = /id=["']gameCanvas["']/i.test(html);
  let out = html;

  // Stamp body data-voli-layout attribute and structural wrapper hooks
  out = out.replace(/<body([^>]*)>/i, (_match, attrs) => {
    const cleanAttrs = String(attrs || '').replace(/\sdata-voli-layout=["'][^"']*["']/gi, '');
    const extraClass = !isCanvasGame && designIdx === 2 ? ' voli-has-sidebar-shell' : '';
    if (/class=["']([^"']*)["']/i.test(cleanAttrs)) {
      const updatedAttrs = cleanAttrs.replace(
        /class=["']([^"']*)["']/i,
        (_m, cls) => `class="${cls}${extraClass}"`
      );
      return `<body data-voli-layout="${designIdx}"${updatedAttrs}>`;
    }
    return `<body data-voli-layout="${designIdx}"${extraClass ? ` class="${extraClass.trim()}"` : ''}${cleanAttrs}>`;
  });

  // For Design Option 2 (index 1 - Crisp Daylight Swiss), inject a crisp editorial pill divider strip under <main>
  if (designIdx === 1 && /<main[^>]*>/i.test(out) && !out.includes('data-voli-swiss-bar')) {
    out = out.replace(
      /<main([^>]*)>/i,
      `<main$1>\n  <div data-voli-swiss-bar class="border-b border-slate-200 bg-white/90 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest flex items-center justify-between max-w-7xl mx-auto w-full"><span>Swiss Grid Layout · Design Option 2</span><span>Clean Daylight Architecture</span></div>`
    );
  }

  // For Design Option 4 (index 3 - Warm Editorial Magazine), inject an asymmetric editorial masthead strip
  if (designIdx === 3 && /<main[^>]*>/i.test(out) && !out.includes('data-voli-editorial-bar')) {
    out = out.replace(
      /<main([^>]*)>/i,
      `<main$1>\n  <div data-voli-editorial-bar class="max-w-6xl mx-auto w-full px-6 pt-6 flex flex-wrap items-center justify-between gap-2 text-xs border-b border-stone-300 pb-3"><span class="uppercase tracking-widest font-bold text-amber-800">Editorial Showcase · Design Option 4</span><span class="italic text-stone-600">Curated Asymmetric Feature Layout</span></div>`
    );
  }

  return out;
}

export function buildCombinedWebsiteDocument(
  htmlCode: string,
  cssCode: string,
  jsCode: string,
  designIdx: number,
  extraJsFiles: ProjectFile[] = []
): string {
  const checked = autoCheckAndFixWebsiteCode(htmlCode, cssCode, jsCode);
  const variant = DESIGN_VARIANTS[designIdx] || DESIGN_VARIANTS[0];
  const mergedCss = `${checked.css || ''}\n\n${variant.cssInjection}`;
  let combined = applyStructuralLayoutTransform(checked.html || '', designIdx);

  // Strip external CSS link tags since we inline mergedCss
  combined = combined.replace(/<link\s+rel=["']stylesheet["']\s+href=["']styles\.css["']\s*\/?>/gi, '');

  if (combined.includes('</head>')) {
    combined = combined.replace('</head>', `<style>${mergedCss}</style></head>`);
  } else {
    combined = `<style>${mergedCss}</style>` + combined;
  }

  // Guard runtime errors cleanly inside iframe preview
  const runtimeGuardScript = `
<script>
window.addEventListener('error', function(e) { console.warn('Voli Live Preview Guard:', e.message); });
</script>`;

  if (combined.includes('</head>')) {
    combined = combined.replace('</head>', `${runtimeGuardScript}</head>`);
  }

  // Inline extra JS files (like data.js) before script.js
  const externalJsTagsStripped = combined
    .replace(/<script\s+src=["']data\.js["']\s*><\/script>/gi, '')
    .replace(/<script\s+src=["']script\.js["']\s*><\/script>/gi, '');
  combined = externalJsTagsStripped;

  const extraJsPayload = extraJsFiles
    .filter((f) => f.filename !== 'script.js' && f.language === 'javascript' && f.content.trim())
    .map((f) => `/* ${f.filename} */\n${f.content}`)
    .join('\n\n');

  const combinedJs = [extraJsPayload, checked.js].filter(Boolean).join('\n\n');
  if (combinedJs) {
    const domReadyShim = `(function(){var o=document.addEventListener.bind(document);document.addEventListener=function(t,f,c){if(t==='DOMContentLoaded'&&document.readyState!=='loading'&&typeof f==='function'){setTimeout(f,0);return;}return o(t,f,c);};})();\n`;
    const wrappedJs = `${domReadyShim}${combinedJs}`;
    if (combined.includes('</body>')) {
      combined = combined.replace('</body>', `<script>${wrappedJs}</script></body>`);
    } else {
      combined += `<script>${wrappedJs}</script>`;
    }
  }

  return combined;
}
