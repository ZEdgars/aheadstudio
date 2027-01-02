/* Builds lv/index.html (Latvian page) from index.html (English, the single source) + js/lang-lv.js.
   Run: npm run build  (or: node scripts/build-lv.js). Edit texts in index.html and js/lang-lv.js only. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ctx = { AHEAD: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/lang-lv.js'), 'utf8'), ctx);
const LV = ctx.AHEAD.lv;

const dec = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&rarr;/g, '→').replace(/&nbsp;/g, '\u00a0');
const enc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encAttr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const missing = new Set();
const tr = (raw, isAttr) => {
  const d = dec(raw), k = d.trim();
  if (!k) return raw;
  if (LV[k]) { const r = d.replace(k, LV[k]); return isAttr ? encAttr(r) : enc(r); }
  if (/[A-Za-z]{3}/.test(k)) missing.add(k);
  return raw;
};

// protect script / style / svg blocks and comments
const keep = [];
let out = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, m => { keep.push(m); return `\u0000${keep.length - 1}\u0000`; });

// text nodes
out = out.replace(/>([^<>]+)</g, (m, t) => '>' + t.split(/(\u0000\d+\u0000)/).map(part => /^\u0000\d+\u0000$/.test(part) ? part : tr(part, false)).join('') + '<');
// attributes
out = out.replace(/\b(alt|aria-label|title)="([^"]*)"/g, (m, a, v) => `${a}="${tr(v, true)}"`);
// title + meta
out = out.replace(/(<meta (?:name="description"|property="og:(?:title|description)") content=")([^"]*)(")/g, (m, a, v, b) => a + tr(v, true) + b);

// language-specific head
out = out.replace('<html lang="en">', '<html lang="lv">')
  .replace('<link rel="canonical" href="https://aheadstudio.lv/">', '<link rel="canonical" href="https://aheadstudio.lv/lv/">')
  .replace('<meta property="og:url" content="https://aheadstudio.lv/">', '<meta property="og:url" content="https://aheadstudio.lv/lv/">')
  .replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="lv_LV">')
  .replace('<meta property="og:locale:alternate" content="lv_LV">', '<meta property="og:locale:alternate" content="en_US">');
// current language in the switch
out = out.replace(/(<a href="\/lv\/"[^>]*?)\saria-current="true"/, '$1').replace(/(<a href="\/"[^>]*?data-lang="en"[^>]*?)>/, '$1>');
out = out.replace(/<a href="\/lv\/" data-lang="lv"([^>]*)>/, '<a href="/lv/" data-lang="lv" aria-current="true"$1>')
         .replace(/<a href="\/" data-lang="en"([^>]*?) aria-current="true"([^>]*)>/, '<a href="/" data-lang="en"$1$2>');
out = out.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
// assets become root-absolute because the page lives in /lv/
out = out.replace(/\b(href|src)="(css|fonts|images|js)\//g, '$1="/$2/');

fs.mkdirSync(path.join(root, 'lv'), { recursive: true });
fs.writeFileSync(path.join(root, 'lv/index.html'), out);
console.log('lv/index.html written.' + (missing.size ? ' Not translated (' + missing.size + '):\n - ' + [...missing].join('\n - ') : ' Every text has a Latvian version.'));
