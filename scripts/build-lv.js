/* Builds the Latvian pages from the English ones (the single source) + js/lang-lv.js:
     index.html      -> lv/index.html
     logo/index.html -> lv/logo/index.html
   Run: npm run build  (or: node scripts/build-lv.js). Edit texts only in the English pages and js/lang-lv.js. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { AHEAD: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/lang-lv.js'), 'utf8'), ctx);
const LV = ctx.AHEAD.lv;

const PAGES = [
  { src: 'index.html',      out: 'lv/index.html',      en: '/',      lv: '/lv/' },
  { src: 'logo/index.html', out: 'lv/logo/index.html', en: '/logo/', lv: '/lv/logo/' },
];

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

function build(p) {
  let out = fs.readFileSync(path.join(root, p.src), 'utf8');
  const keep = [];
  // protect script / style / svg blocks and comments
  out = out.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, m => { keep.push(m); return `\u0000${keep.length - 1}\u0000`; });
  // text nodes (placeholders stay where they are)
  out = out.replace(/>([^<>]+)</g, (m, t) => '>' + t.split(/(\u0000\d+\u0000)/).map(part => /^\u0000\d+\u0000$/.test(part) ? part : tr(part, false)).join('') + '<');
  // attributes + meta
  out = out.replace(/\b(alt|aria-label|title)="([^"]*)"/g, (m, a, v) => `${a}="${tr(v, true)}"`);
  out = out.replace(/(<meta (?:name="description"|property="og:(?:title|description)") content=")([^"]*)(")/g, (m, a, v, b) => a + tr(v, true) + b);
  // language-specific head
  out = out.replace('<html lang="en">', '<html lang="lv">')
    .replace(`<link rel="canonical" href="https://aheadstudio.lv${p.en}">`, `<link rel="canonical" href="https://aheadstudio.lv${p.lv}">`)
    .replace(`<meta property="og:url" content="https://aheadstudio.lv${p.en}">`, `<meta property="og:url" content="https://aheadstudio.lv${p.lv}">`)
    .replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="lv_LV">')
    .replace('<meta property="og:locale:alternate" content="lv_LV">', '<meta property="og:locale:alternate" content="en_US">');
  // language switch: the Latvian link is the current one
  out = out.replace(/<div class="lang"[\s\S]*?<\/div>/, blk => blk.replace(/\saria-current="true"/g, '').replace(/(<a [^>]*data-lang="lv")/, '$1 aria-current="true"'));
  // internal links stay inside the Latvian version (the language switch itself is not touched)
  out = out.replace(/<a href="\/"(?![^>]*data-lang)/g, '<a href="/lv/"')
           .replace(/<a href="\/logo\/"(?![^>]*data-lang)/g, '<a href="/lv/logo/"')
           .replace(/href="\/#/g, 'href="/lv/#');
  out = out.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
  // assets become root-absolute because the page lives in a sub-folder
  out = out.replace(/\b(href|src)="(css|fonts|images|js)\//g, '$1="/$2/');
  fs.mkdirSync(path.dirname(path.join(root, p.out)), { recursive: true });
  fs.writeFileSync(path.join(root, p.out), out);
  console.log(p.out + ' written');
}
PAGES.forEach(build);
console.log(missing.size ? 'Not translated (' + missing.size + ', names are fine):\n - ' + [...missing].join('\n - ') : 'Every text has a Latvian version.');
