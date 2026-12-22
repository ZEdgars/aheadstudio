/* Google Analytics / Google Tag Manager with consent. Loads only after the visitor clicks "Accept".
   The ID is set in js/config.js and can be either a GA4 Measurement ID (G-XXXXXXXXXX)
   or a Google Tag Manager container ID (GTM-XXXXXXX). With the placeholder ID nothing runs. */
(function () {
  var GA_ID = (window.AHEAD && AHEAD.config && AHEAD.config.gaId) || '';
  var IS_GTM = /^GTM-[A-Z0-9]{4,}$/.test(GA_ID);
  if (!(IS_GTM || /^G-[A-Z0-9]{6,}$/.test(GA_ID)) || GA_ID === 'G-XXXXXXXXXX') return;
  var KEY = 'ahead-consent', box = document.getElementById('consent'), open = document.getElementById('consent-open'), loaded = false;
  function load() {
    if (loaded) return; loaded = true; window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    if (IS_GTM) {
      dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtm.js?id=' + GA_ID; document.head.appendChild(g);
      return;
    }
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
    var t = document.createElement('script'); t.async = true; t.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(t);
  }
  function wipe() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + location.hostname;
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname.replace(/^www\./, '');
      }
    });
  }
  function show() { box.hidden = false; document.body.classList.add('consent-open'); }
  function hide() { box.hidden = true; document.body.classList.remove('consent-open'); }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  open.hidden = false;
  if (saved === 'yes') load(); else if (saved !== 'no') show();
  document.getElementById('consent-yes').addEventListener('click', function () { save('yes'); hide(); load(); });
  document.getElementById('consent-no').addEventListener('click', function () {
    save('no'); hide(); wipe();
    if (IS_GTM && loaded) location.reload();   // a loaded GTM container cannot be unloaded, so reload without it
  });
  open.addEventListener('click', show);
})();
