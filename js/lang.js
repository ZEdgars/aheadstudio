/* EN / LV switch.
   Order of precedence for the starting language: ?lang=lv|en  >  saved choice (localStorage)  >  browser language  >  English. */
(function () {
  var LV = AHEAD.lv || {};
  var lang = 'en';
  function L(s) { return lang === 'lv' && LV[s] ? LV[s] : s; }
  AHEAD.t = L;   // translate helper for other scripts

  /* Walks all text nodes and the alt / aria-label / title attributes and swaps them for the Latvian
     version from js/lang-lv.js. English is the original text in index.html. */
  var origText = new WeakMap(), origAttr = new Map();
  var ATTRS = ['alt', 'aria-label', 'title'];
  var enTitle = document.title, metaDesc = document.querySelector('meta[name="description"]'), enDesc = metaDesc.content;
  function setLang(next, save) {
    lang = next;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var tag = n.parentElement && n.parentElement.tagName;
      if (!tag || tag === 'SCRIPT' || tag === 'STYLE') continue;
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      var o = origText.get(n), k = o.trim();
      n.nodeValue = (lang === 'lv' && LV[k]) ? o.replace(k, LV[k]) : o;
    }
    document.querySelectorAll('[alt],[aria-label],[title]').forEach(function (el) {
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var key = el.tagName + a, rec = origAttr.get(el) || {};
        if (!(a in rec)) { rec[a] = el.getAttribute(a); origAttr.set(el, rec); }
        el.setAttribute(a, (lang === 'lv' && LV[rec[a]]) ? LV[rec[a]] : rec[a]);
      });
    });
    document.documentElement.lang = lang;
    document.title = L(enTitle);
    metaDesc.content = L(enDesc);
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    if (save) { try { localStorage.setItem('ahead-lang', lang); } catch (e) {} }
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });
  (function () {
    var start = 'en', saved = null, q = /[?&]lang=(lv|en)/.exec(location.search);
    try { saved = localStorage.getItem('ahead-lang'); } catch (e) {}
    if (q) start = q[1];
    else if (saved === 'lv' || saved === 'en') start = saved;
    else if ((navigator.language || '').toLowerCase().indexOf('lv') === 0) start = 'lv';
    setLang(start, false);
  })();
})();
