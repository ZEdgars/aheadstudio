/* Small interface behaviours: footer year, back-to-top button, "Copy Email" button. */
(function () {
  document.getElementById('y').textContent = new Date().getFullYear();

  var up = document.querySelector('.totop');
  var foot = document.getElementById('footer');
  function toggleUp() {
    up.classList.toggle('show', window.scrollY > 500);
    up.classList.toggle('on-dark', foot.getBoundingClientRect().top < window.innerHeight - 40);
  }
  window.addEventListener('scroll', toggleUp, { passive: true }); toggleUp();
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var node = b.querySelector('span').firstChild;
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () { node.nodeValue = AHEAD.t('Copied!'); setTimeout(function () { node.nodeValue = AHEAD.t('Copy Email'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); } else { fallback(); }
      function fallback() {
        var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(t);
      }
    });
  });

  /* Projects: Service Design / UX Design tabs. */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    selectTab(tabs[0]);   // without JavaScript both groups simply show one under the other
  }
})();
