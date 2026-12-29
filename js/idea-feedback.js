/* Thumbs up and an optional comment. Both go to the Netlify function feedback.js, nothing is shown publicly. */
(function () {
  var API = 'https://idea-starter-app.netlify.app/.netlify/functions/feedback', KEY = 'ahead-idea-thumb';
  var $ = function (id) { return document.getElementById(id); }, thumb = $('fb-thumb'), form = $('fb-form'), busy = false;
  function send(kind, comment, done) {
    if (busy) return;
    busy = true; $('fb-err').hidden = true;
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 15000);
    fetch(API, { method: 'POST', signal: c.signal, body: new URLSearchParams({ kind: kind, comment: comment, lang: window.IDEA_LANG.current, website: $('fb-trap').value }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
      .catch(function () { $('fb-err').hidden = false; })
      .then(function () { clearTimeout(t); busy = false; });
  }
  function thanks() {
    thumb.classList.add('on'); thumb.disabled = true;
    $('fb-a').hidden = true; $('fb-b').hidden = false;
  }
  thumb.addEventListener('click', function () {
    send('thumb', '', function () { try { localStorage.setItem(KEY, '1'); } catch (e) {} thanks(); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = $('fb-text').value.trim();
    if (text) send('comment', text, function () { form.hidden = true; $('fb-text').value = ''; $('fb-ok').hidden = false; });
  });
  try { if (localStorage.getItem(KEY)) thanks(); } catch (e) {}   // one thumb per browser, but a comment is always welcome
})();
