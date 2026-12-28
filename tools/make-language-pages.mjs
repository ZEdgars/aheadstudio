/* Makes a real page for every language from ideagenerator/index.html and js/idea-lang.js,
   so that Google can find the tool in Latvian, Spanish and so on. Run `npm run pages` after every change to those two files.
   Do not edit ideagenerator/lv/, es/ ... by hand: they are overwritten. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const CODES = ['lv', 'es', 'fr', 'de', 'pt', 'it'], LOCALE = { lv: 'lv_LV', es: 'es_ES', fr: 'fr_FR', de: 'de_DE', pt: 'pt_BR', it: 'it_IT' };
const BASE = 'https://aheadstudio.lv/ideagenerator/';
const js = readFileSync('js/idea-lang.js', 'utf8');
const TEXT = new Function('return {' + js.slice(js.indexOf('var TEXT = {') + 12, js.indexOf('\n  };')) + '}')();
const html = readFileSync('ideagenerator/index.html', 'utf8');
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
CODES.forEach((c, i) => {
  const t = k => (TEXT[k] ? TEXT[k][i] : k);
  let raw = false, menu = false;
  const out = html.split(/(<!--[\s\S]*?-->|<[^>]+>)/).map(part => {
    if (part.startsWith('<')) {
      if (/^<(script|style)\b/.test(part)) raw = true; else if (/^<\/(script|style)>/.test(part)) raw = false;
      if (/^<select/.test(part)) menu = true; else if (/^<\/select>/.test(part)) menu = false;
      return part.replace(/(aria-label|content)="([^"]*)"/g, (m, a, v) => (TEXT[v] ? a + '="' + esc(t(v)) + '"' : m));
    }
    const k = part.trim();
    return raw || menu || !TEXT[k] ? part : part.replace(k, () => esc(t(k)).replace(/&quot;/g, '"'));
  }).join('')
    .replace('<html lang="en">', `<html lang="${c === 'pt' ? 'pt-BR' : c}" data-page="${c}">`)
    .replace(`rel="canonical" href="${BASE}"`, `rel="canonical" href="${BASE}${c}/"`)
    .replace(`property="og:url" content="${BASE}"`, `property="og:url" content="${BASE}${c}/"`)
    .replace('property="og:locale" content="en_US"', `property="og:locale" content="${LOCALE[c]}"`)
    .replace(`value="${c}"`, `value="${c}" selected`);
  mkdirSync('ideagenerator/' + c, { recursive: true });
  writeFileSync(`ideagenerator/${c}/index.html`, out);
});
console.log('made', CODES.join(', '));
