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
})();
