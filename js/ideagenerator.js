/* Idea generator: a rule on the big screen, a countdown, then the next rule. */
(function () {
  /* SETTINGS */
  var API = 'https://idea-starter-app.netlify.app/.netlify/functions/generate-card';
  var AI_EVERY = 4;   // every 4th card is written by AI, in the visitor's language; 0 = never. Fewer AI cards = lower Gemini cost.

  var SUSPENSE = 3;   // seconds the wheel spins before each new twist; 0 = no wheel

  var MAX = 3;        // longest round in minutes

  var CARDS = window.IDEA_CARDS;   // js/idea-cards.js
  /* Slide colours: background, text, three motif colours */
  var LOOKS = [
    ['#b5aae6', '#1c1915', ['#ffffff', '#f2d98c', '#c9ecc0']],
    ['#f2d98c', '#1c1915', ['#c8408e', '#ffffff', '#6d5bd0']],
    ['#201d19', '#f6f1e9', ['#e48fc4', '#b5aae6', '#f2d98c']],
    ['#c9ecc0', '#1c1915', ['#6d5bd0', '#ffffff', '#c8408e']],
    ['#e48fc4', '#1c1915', ['#ffffff', '#f2d98c', '#201d19']]
  ];

  var PICS = {};   // card text -> picture file, from js/idea-images.js
  (window.IDEA_IMAGES || []).forEach(function (f) { PICS[f.replace(/\.\w+$/, '')] = '/images/ideas/' + f; });
  function picOf(c) { return c && !c.ai && PICS[CARDS[c.i][0][0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')]; }

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), text = $('rule-text'), marks = $('marks'), motif = $('motif');
  var deck = [], pics = [], pending = null, shown = [], from = 0, floor = 0, at = -1, ai = null, asking = false;
  var playing = false, mins = 1, left = 60000, whole = 60000, last = 0, sound = false, audio, lock, idle;
  var I = window.IDEA_LANG, lang = function () { return I.current; };
  for (var m = 0; m < 60; m++) marks.appendChild(document.createElement('i'));

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function draw() {   // no card repeats until all have been shown; cards with a picture take every 4th place while they last
    if (!deck.length && !pics.length) {
      var all = shuffle(CARDS.map(function (_, i) { return i; }));
      pics = all.filter(function (i) { return picOf({ i: i }); });
      deck = all.filter(function (i) { return !picOf({ i: i }); });
    }
    var usePic = pics.length && (!deck.length || (shown.length + 1) % 4 === 2);
    return { i: (usePic ? pics : deck).pop() };
  }
  function askAI() {   // fetched ahead of time, so the room never waits; on any error the deck simply goes on
    if (!AI_EVERY || asking || (ai && ai.lang === lang())) return;
    asking = true;
    var want = lang();
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 20000);
    fetch(API + '?lang=' + want, { signal: c.signal, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        var s = String(d.cardText || '').trim().replace(/^["'“”]+|["'“”.]+$/g, '');
        if (s && s.length < 90 && (d.lang || 'en') === want) ai = { ai: s, q: String(d.question || '').trim().slice(0, 80), lang: want };   // an answer in another language is never shown
      }).catch(function () {}).then(function () { clearTimeout(t); asking = false; });
  }
  function paintMotif() {
    var W = 1600, H = 900, L = LOOKS[at % LOOKS.length][2], out = '';
    for (var g = 0; g < (innerWidth < 900 ? 4 : 6); g++) {   // narrow screens: top marks only
      var top = g < 4, x = top ? 700 + g * 215 + Math.random() * 80 : 1180 + (g - 4) * 190 + Math.random() * 60;
      var y = top ? 110 + Math.random() * 130 : 650 + Math.random() * 40, n = 3 + Math.floor(Math.random() * 4);
      out += '<g fill="' + L[g % 3] + '" transform="translate(' + x + ' ' + y + ') rotate(-22) scale(2.6)">';
      for (var k = 0; k < n; k++) out += '<path d="M' + k * 11 + ' 5l5-5h9l-5 5z"/>';
      out += '</g>';
    }
    motif.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    motif.innerHTML = out;
  }
  function fit() {   // one calm size for every twist; only a long text on a small screen gets smaller
    var room = $('words').clientHeight * ($('hint').hidden ? .7 : .58), wide = text.parentNode.clientWidth, lo = 26, hi = Math.max(46, Math.min(innerWidth * .076, innerHeight * .13));
    text.style.fontSize = hi + 'px';
    if (text.scrollHeight <= room && text.scrollWidth <= wide) return;
    while (hi - lo > 1) {
      var mid = (lo + hi) / 2; text.style.fontSize = mid + 'px';
      if (text.scrollHeight <= room && text.scrollWidth <= wide) lo = mid; else hi = mid;
    }
    text.style.fontSize = lo + 'px';
  }
  function words(c) { return c.ai || CARDS[c.i][0][I.codes.indexOf(lang())] || CARDS[c.i][0][0]; }
  function line(c) { return (c.ai ? '' : I.t('This round, every idea must') + ' ') + words(c); }
  function history() {   // everything shown so far, newest first
    var list = $('past-list'); list.textContent = '';
    var none = shown.length <= from;                      // the section always stays, only its content changes
    $('past-empty').hidden = !none; list.hidden = $('copy-all').hidden = $('clear-all').hidden = none;
    shown.slice(from).reverse().forEach(function (c) {
      var li = document.createElement('li'); li.textContent = words(c); if (c.ai) li.lang = c.lang; list.appendChild(li);
    });
  }
  function copyText(s, a, b) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(s).then(function () {
      $(a).hidden = true; $(b).hidden = false; setTimeout(function () { $(a).hidden = false; $(b).hidden = true; }, 1800);
    }, function () {});
  }
  /* The question stays out of sight, so that it does not steer anybody's thinking. The facilitator shows it when a group is stuck. */
  var tipped = null;
  function tip(on) {
    tipped = on ? shown[at] : null;
    $('hint').style.visibility = on ? 'visible' : 'hidden';   // the space is kept, so the twist does not jump
    $('tip').hidden = at < 0 || $('hint').hidden; $('t-a').hidden = !!on; $('t-b').hidden = !on;
  }
  function render() {
    var c = shown[at];
    if (c) {
      if (c.ai && c.lang !== lang()) c = shown[at] = draw();   // an AI card exists only in the language it was written in
      var k = LOOKS[at % LOOKS.length];
      stage.style.setProperty('--s', k[0]); stage.style.setProperty('--t', k[1]);
      stage.classList.toggle('dark', k[0] === '#201d19');
      $('lead-intro').hidden = true; $('lead-rule').hidden = !!c.ai; $('lead-ai').hidden = !c.ai;
      text.textContent = words(c);
      var q = c.ai ? c.q : CARDS[c.i][1][I.codes.indexOf(lang())]; $('hint').textContent = q || ''; $('hint').hidden = !q; tip(c === tipped);
      var pic = picOf(c);
      stage.classList.toggle('has-pic', !!pic); $('pic').hidden = !pic;
      if (pic && $('pic').getAttribute('src') !== pic) $('pic').src = pic;
      history();
    }
    fit();
  }
  function pick() {   // decides the next card before the wheel starts, so its picture has time to load
    var n = shown.length + 1, useAI = AI_EVERY && ai && ai.lang === lang() && n % AI_EVERY === 0;
    var c = useAI ? ai : draw(), p = picOf(c);
    if (useAI) ai = null;
    if (p) new Image().src = p;
    return c;
  }
  /* Suspense: a wheel made of the timer marks takes the place of the twist and counts 3-2-1. The page around it stays. */
  var waiting = 0, began = 0;
  function next() {
    if (waiting) { reveal(); return; }                                   // a second press skips the wheel
    if (!SUSPENSE || at < shown.length - 1) { advance(); return; }       // slides already seen come back at once
    if (pending && pending.ai && pending.lang !== lang()) pending = null;
    pending = pending || pick();
    var tint = at < 0 ? ['#6d5bd0', '#e48fc4', '#f2d98c'] : LOOKS[at % LOOKS.length][2], ring = '';
    for (var k = 0; k < 60; k++) ring += '<path fill="' + tint[k % 3] + '" transform="rotate(' + k * 6 + ')" d="M-.6-97h5L1-81h-5z"/>';
    $('ring').innerHTML = '<g style="animation-duration:' + SUSPENSE + 's">' + ring + '</g>';
    if (at >= 0) tip(false);                                             // the hint leaves together with its twist
    stage.classList.add('spin'); began = performance.now();
    count(SUSPENSE);
  }
  function count(n) {
    if (!n) { reveal(); return; }
    var b = document.createElement('b'); b.textContent = n;              // a fresh element restarts the pop animation
    $('count').textContent = ''; $('count').appendChild(b);
    tone(330 + (SUSPENSE - n) * 60, 0, .12);
    waiting = setTimeout(function () { count(n - 1); }, 1000);
  }
  function stop() { clearTimeout(waiting); waiting = 0; stage.classList.remove('spin'); }
  function reveal() { stop(); advance(); tone(660, 0, .5); tone(880, .18, .5); }
  function advance() {
    if (at === shown.length - 1) {
      shown.push(pending || pick()); pending = null;
      if (AI_EVERY && shown.length % AI_EVERY === AI_EVERY - 2) askAI();
    }
    at++; left = whole = mins * 60000; last = performance.now(); paintMotif(); render(); buttons(); tick();
  }
  function prev() {
    if (waiting) { stop(); tick(); return; }   // back = cancel the wheel
    if (at > floor) { at--; left = whole = mins * 60000; paintMotif(); render(); tick(); }
  }
  function tone(f, wait, len) {
    if (!sound || !audio) return;
    var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + wait;
    o.frequency.value = f; g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + len);
  }
  function tick() {
    var now = performance.now();
    if (playing && !waiting && at >= 0) left -= now - last;
    last = now;
    if (playing && !waiting && left <= 0) { left = 0; next(); }
    var on = waiting ? Math.round(60 * (now - began) / (SUSPENSE * 1000)) : Math.ceil(60 * left / whole);   // the timer refills while the wheel spins
    var sec = Math.ceil((waiting ? mins * 60000 : left) / 1000), show = Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2);
    if ($('clock').textContent !== show) $('clock').textContent = show;
    $('more').disabled = !!waiting || left > MAX * 60000 - 1000;
    $('less').hidden = at >= 0 || mins < 2;
    for (var i = 0; i < 60; i++) marks.children[i].className = i < on ? '' : 'off';
  }
  setInterval(tick, 200);

  function awake() {   // keeps the projector laptop from going to sleep
    if (playing && navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').then(function (l) { if (lock) lock.release(); lock = l; if (!playing) { l.release(); lock = null; } }, function () {});
    else if (!playing && lock) { lock.release(); lock = null; }
  }
  document.addEventListener('visibilitychange', awake);
  function play(on) {
    playing = on; last = performance.now();
    if (on && at < 0 && !waiting) next();
    buttons(); awake(); wake();
  }
  function buttons() {
    $('b-start').hidden = playing || at >= 0; $('b-go').hidden = playing || at < 0; $('b-pause').hidden = !playing;
    $('next').hidden = at < 0;
    stage.classList.toggle('paused', !playing && at >= 0);
    stage.classList.toggle('on', at >= 0);
  }
  $('susp').addEventListener('click', function () { if (waiting) reveal(); });
  function wake() {
    stage.classList.remove('idle'); clearTimeout(idle);
    if (playing) idle = setTimeout(function () { stage.classList.add('idle'); }, 3000);
  }
  stage.addEventListener('pointermove', wake);
  stage.addEventListener('pointerdown', wake);
  stage.addEventListener('focusin', wake);

  function full() {
    if (document.fullscreenElement) document.exitFullscreen(); else if (stage.requestFullscreen) stage.requestFullscreen().catch(function () {});
  }
  if (!stage.requestFullscreen) $('full').hidden = true;
  document.addEventListener('fullscreenchange', function () {
    var f = !!document.fullscreenElement; $('f-in').hidden = f; $('f-out').hidden = !f; fit();
  });
  $('play').addEventListener('click', function () { play(!playing); });
  $('next').addEventListener('click', next);
  $('tip').addEventListener('click', function () { if (!waiting) tip(!tipped); });
  $('full').addEventListener('click', full);
  /* + 1 min: before the start it sets the length of every round, during a round it extends only that round. Never over MAX. */
  function more() {
    if (waiting) return;
    if (at < 0) { mins = Math.min(MAX, mins + 1); left = whole = mins * 60000; }
    else { var add = Math.min(60000, MAX * 60000 - left); if (add > 0) { left += add; whole = Math.max(whole + add, left); } }
    tick();
  }
  $('more').addEventListener('click', more);
  $('less').addEventListener('click', function () { if (at < 0 && mins > 1) { mins--; left = whole = mins * 60000; tick(); if (mins === 1) $('more').focus(); } });
  $('sound').addEventListener('click', function () {
    sound = !sound; $('s-off').hidden = sound; $('s-on').hidden = !sound; this.setAttribute('aria-pressed', sound);
    if (sound) { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); tone(660, 0, .5); }
  });
  $('share').addEventListener('click', function () {
    copyText('https://aheadstudio.lv/ideagenerator/' + (lang() === 'en' ? '' : lang() + '/'), 'l-a', 'l-b');
  });
  /* Clear all: asks once more on the button itself, because the list cannot be brought back. The twist on screen stays. */
  var sure = 0;
  function calm() { clearTimeout(sure); sure = 0; $('cl-a').hidden = false; $('cl-b').hidden = true; }
  $('clear-all').addEventListener('click', function () {
    if (!sure) { $('cl-a').hidden = true; $('cl-b').hidden = false; sure = setTimeout(calm, 4000); return; }
    calm(); shown.length = at + 1; from = shown.length; floor = at; history();
  });
  $('copy-all').addEventListener('click', function () { copyText(shown.slice(from).map(line).join('\n'), 'ca-a', 'ca-b'); });
  document.addEventListener('keydown', function (e) {
    if (/^(SELECT|TEXTAREA|INPUT)$/.test(e.target.tagName)) return;   // typing must not start or skip rounds
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var btn = e.target.closest && e.target.closest('button,a');
    if (e.key === ' ' && !btn) { e.preventDefault(); play(!playing); }
    else if ((e.key === 'ArrowRight' || e.key === 'PageDown') && (at >= 0 || waiting)) { e.preventDefault(); next(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'PageUp') && at >= 0) { e.preventDefault(); prev(); }
    else if (e.key.toLowerCase() === 'f') full();
    else if (e.key === '+' || e.key === '=') more();
    else if (e.key.toLowerCase() === 'h' && at >= 0 && !waiting && !$('hint').hidden) tip(!tipped);
  });
  I.onchange = function () { render(); if (AI_EVERY && at >= 0) askAI(); };
  window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  at = 0; paintMotif(); at = -1; fit(); tick();
})();
