/* سرمد — حماية المحتوى من النسخ والطباعة + علامة مائية (منطقتان) */
(function () {
  var FIELD = 'input, textarea, select, [contenteditable], [contenteditable="true"], [contenteditable=""]';
  function inField(el) {
    try { return !!(el && el.closest && el.closest(FIELD)); } catch (e) { return false; }
  }
  function block(e) { if (inField(e.target)) return; e.preventDefault(); return false; }
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(function (t) {
    document.addEventListener(t, block, true);
  });
  document.addEventListener('keydown', function (e) {
    if (inField(e.target)) return;
    if (!(e.ctrlKey || e.metaKey)) return;
    var k = (e.key || '').toLowerCase();
    if (k === 'c' || k === 'x' || k === 's' || k === 'u' || k === 'a' || k === 'p') { e.preventDefault(); return false; }
  }, true);

  function make(id) {
    var d = document.createElement('div');
    d.id = id;
    d.setAttribute('aria-hidden', 'true');
    var t = document.createElement('span');
    t.textContent = 'سرمد';
    d.appendChild(t);
    document.body.appendChild(d);
    return { box: d, mark: t };
  }

  function place(box, mark, w, h) {
    if (w < 80 || h < 120) { box.style.display = 'none'; return; }
    box.style.display = '';
    box.style.width = w + 'px';
    box.style.height = h + 'px';
    mark.style.fontSize = Math.round(Math.sqrt(w * w + h * h) * 0.26) + 'px';
    var ang = -Math.atan2(h, w) * 180 / Math.PI - 2;
    mark.style.transform = 'translate(-50%,-50%) rotate(' + ang.toFixed(2) + 'deg)';
  }

  function build() {
    if (document.getElementById('sr-wm') || document.getElementById('sr-wm-hero')) return;
    var hero = make('sr-wm-hero');   /* الغلاف + اللوجو: .10 */
    var main = make('sr-wm');        /* المحتوى: .07 */

    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var cover = document.querySelector('.sr-scover') || document.querySelector('.sr-hero');
      var heroH = cover ? Math.round(cover.getBoundingClientRect().bottom + (window.pageYOffset || 0)) : 0;
      if (heroH > 120) { hero.box.style.top = '0px'; hero.box.style.left = '0px'; place(hero.box, hero.mark, w, heroH); }
      else { hero.box.style.display = 'none'; }

      var band = document.querySelector('.sr-band') || document.querySelector('main') || document.body;
      var head = document.querySelector('.sr-head') || document.querySelector('header');
      var top = head ? Math.max(0, Math.round(head.getBoundingClientRect().bottom)) : 0;
      var br = band.getBoundingClientRect();
      var left = Math.max(0, Math.round(br.left));
      var width = Math.min(Math.round(br.width), w - left);
      var visTop = Math.max(top, Math.round(br.top));
      var visBottom = Math.min(h, Math.round(br.bottom));
      main.box.style.left = left + 'px';
      main.box.style.top = visTop + 'px';
      var bh = h - top;
      if (visBottom - visTop < 140 || width < 80) { main.box.style.display = 'none'; return; }
      main.box.style.display = '';
      main.box.style.width = width + 'px';
      main.box.style.height = (visBottom - visTop) + 'px';
      main.mark.style.fontSize = Math.round(Math.sqrt(width * width + bh * bh) * 0.26) + 'px';
      var ang = -Math.atan2(bh, width) * 180 / Math.PI - 2;
      main.mark.style.transform = 'translate(-50%,-50%) rotate(' + ang.toFixed(2) + 'deg)';
    }
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', fit, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
