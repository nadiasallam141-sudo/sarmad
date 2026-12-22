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

  function build() {
    if (document.getElementById('sr-wm') || document.getElementById('sr-wm-hero')) return;
    var hero = make('sr-wm-hero');   /* الغلاف + اللوجو: .10 */
    var main = make('sr-wm');        /* المحتوى: .07 */

    function fit() {
      var w = window.innerWidth, h = window.innerHeight;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var band = document.querySelector('.sr-band') || document.querySelector('main') || document.body;
      var br = band.getBoundingClientRect();
      var bandTop = Math.round(br.top + y);

      /* منطقة الغلاف + اللوجو */
      var cover = document.querySelector('.sr-scover') || document.querySelector('.sr-hero');
      var heroH = cover ? Math.round(cover.getBoundingClientRect().bottom + y) : bandTop;
      if (heroH > 120 && w > 80) {
        hero.box.style.display = '';
        hero.box.style.top = '0px';
        hero.box.style.left = '0px';
        hero.box.style.width = w + 'px';
        hero.box.style.height = heroH + 'px';
        hero.mark.style.fontSize = Math.round(Math.sqrt(w * w + heroH * heroH) * 0.26) + 'px';
        hero.mark.style.transform = 'translate(-50%,-50%) rotate(' + (-Math.atan2(heroH, w) * 180 / Math.PI - 2).toFixed(2) + 'deg)';
      } else { hero.box.style.display = 'none'; }

      /* منطقة المحتوى */
      var head = document.querySelector('.sr-head') || document.querySelector('header');
      var top = head ? Math.max(0, Math.round(head.getBoundingClientRect().bottom)) : 0;
      var left = Math.max(0, Math.round(br.left));
      var width = Math.min(Math.round(br.width), w - left);
      var visTop = Math.max(top, Math.round(br.top));
      var visBottom = Math.min(h, Math.round(br.bottom));
      main.box.style.left = left + 'px';
      main.box.style.top = visTop + 'px';
      if (visBottom - visTop < 140 || width < 80) { main.box.style.display = 'none'; return; }
      main.box.style.display = '';
      main.box.style.width = width + 'px';
      main.box.style.height = (visBottom - visTop) + 'px';
      var bh = h - top;
      main.mark.style.fontSize = Math.round(Math.sqrt(width * width + bh * bh) * 0.26) + 'px';
      main.mark.style.transform = 'translate(-50%,-50%) rotate(' + (-Math.atan2(bh, width) * 180 / Math.PI - 2).toFixed(2) + 'deg)';
    }

    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', fit, { passive: true });
    window.addEventListener('load', fit);
    setTimeout(fit, 300);
    setTimeout(fit, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
