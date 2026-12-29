(function () {
  var doc = document, root = doc.documentElement;
  var all = function (q) { return Array.prototype.slice.call(doc.querySelectorAll(q)); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* Hero: every flow runs from an app, through the agent, to a recipient.
     Paths are measured from the page so they always end on the logo. */
  var hero = doc.querySelector('.hero'), svg = doc.querySelector('.flows'), mark = doc.querySelector('.mark');
  var NS = 'http://www.w3.org/2000/svg';
  var inbound = [], outbound = [], packets = [], frame = null, last = 0, turn = 0, onScreen = true;
  // [source, recipient] pairs. Recipients 0 and 2 are the prohibited ones.
  var script = [[0, 1], [1, 0], [2, 3], [3, 4], [4, 2], [5, 1], [1, 3], [0, 4]];

  function add(tag, attrs) {
    var el = doc.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    svg.appendChild(el);
    return el;
  }
  function centre(el, box) {
    var r = el.getBoundingClientRect();
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
  }
  function draw() {
    cancelAnimationFrame(frame);
    frame = null; packets = []; inbound = []; outbound = [];
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var src = all('.ctx.src li i'), dst = all('.ctx.dst li i');
    if (!src.length || !src[0].offsetParent) return;
    var box = hero.getBoundingClientRect(), m = mark.getBoundingClientRect();
    svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    var ax = m.left - box.left + m.width * 0.02, ay = m.top - box.top + m.height * 0.64;
    var bx = m.right - box.left - m.width * 0.01, by = m.top - box.top + m.height * 0.495;
    src.forEach(function (node, i) {
      var p = centre(node, box), ey = ay + (i - (src.length - 1) / 2) * 4, d = ax - p.x;
      inbound.push({ path: add('path', { d: 'M' + p.x + ' ' + p.y + 'C' + (p.x + d * 0.3) + ' ' + p.y + ' ' + (p.x + d * 0.24) + ' ' + ey + ' ' + ax + ' ' + ey }) });
    });
    dst.forEach(function (node, i) {
      var p = centre(node, box), ey = by + (i - (dst.length - 1) / 2) * 4, d = p.x - bx, li = node.parentNode, bad = li.classList.contains('no');
      outbound.push({ path: add('path', { 'class': bad ? 'leak' : '', d: 'M' + bx + ' ' + ey + 'C' + (p.x - d * 0.24) + ' ' + ey + ' ' + (p.x - d * 0.3) + ' ' + p.y + ' ' + p.x + ' ' + p.y }), li: li, bad: bad });
    });
    if (!still && onScreen) frame = requestAnimationFrame(tick);
  }
  function send(route, bad, then) {
    packets.push({ dot: add('circle', { 'class': bad ? 'pk bad' : 'pk', r: 4 }), path: route.path, len: route.path.getTotalLength(), t0: null, then: then });
  }
  function tick(now) {
    if (now - last > 1900 && inbound.length) {
      last = now;
      var pair = script[turn++ % script.length], out = outbound[pair[1]];
      send(inbound[pair[0]], false, function () {
        send(out, out.bad, function () {
          if (!out.bad) return;
          out.li.classList.add('hit');
          setTimeout(function () { out.li.classList.remove('hit'); }, 900);
        });
      });
    }
    var done = [];
    packets = packets.filter(function (p) {
      if (p.t0 === null) p.t0 = now;
      var t = Math.min((now - p.t0) / 1500, 1), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2;
      var pt = p.path.getPointAtLength(e * p.len);
      p.dot.setAttribute('cx', pt.x); p.dot.setAttribute('cy', pt.y);
      if (t < 1) return true;
      svg.removeChild(p.dot);
      if (p.then) done.push(p.then);
      return false;
    });
    done.forEach(function (fn) { fn(); });
    frame = requestAnimationFrame(tick);
  }
  var queued = null;
  function redraw() { cancelAnimationFrame(queued); queued = requestAnimationFrame(draw); }
  if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(hero); else window.addEventListener('resize', redraw);
  window.addEventListener('load', redraw);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(redraw);
  redraw();

  /* Copy the BibTeX entry. */
  var copy = doc.getElementById('copy');
  copy.addEventListener('click', function () {
    var text = doc.getElementById('bibtex').textContent;
    function ok() { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1500); }
    if (navigator.clipboard) { navigator.clipboard.writeText(text).then(ok); return; }
    var range = doc.createRange();
    range.selectNodeContents(doc.getElementById('bibtex'));
    var sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    if (doc.execCommand('copy')) ok();
  });

  if (!('IntersectionObserver' in window)) return;

  /* The flow animation rests while the hero is out of view. */
  new IntersectionObserver(function (es) {
    onScreen = es[0].isIntersecting;
    if (!onScreen) { cancelAnimationFrame(frame); frame = null; }
    else if (!frame && !still && inbound.length) frame = requestAnimationFrame(tick);
  }).observe(hero);

  /* Mark the section being read in the top bar. */
  var links = all('.links a');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('cur', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  all('main section[id]').forEach(function (s) { spy.observe(s); });

  /* Bars draw themselves the first time a chart is scrolled into view. */
  var charts = all('.grow');
  if (still) { charts.forEach(function (c) { c.classList.add('in'); }); return; }
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  charts.forEach(function (c) {
    var r = c.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) c.classList.add('in'); else seen.observe(c);
  });
})();
