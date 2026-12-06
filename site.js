(function () {
  // Photo viewer
  var photos = [].slice.call(document.querySelectorAll('.ph')), dlg = document.getElementById('viewer'), at = 0;
  function shown() { return photos.filter(function (p) { return !p.hidden; }); }
  function show(i) {
    var l = shown(); at = (i + l.length) % l.length;
    var im = l[at].querySelector('img'), big = dlg.querySelector('img');
    big.src = im.src; big.alt = im.alt;
    dlg.querySelector('.bar p').textContent = l[at].querySelector('span').textContent;
  }
  if (dlg) {
    photos.forEach(function (p) { p.addEventListener('click', function () { show(shown().indexOf(p)); dlg.showModal(); }); });
    dlg.querySelector('.x').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.prev').addEventListener('click', function () { show(at - 1); });
    dlg.querySelector('.next').addEventListener('click', function () { show(at + 1); });
    dlg.querySelector('figure').addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }
  // Filters on the work page
  var chips = [].slice.call(document.querySelectorAll('.chips button'));
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      photos.forEach(function (p) { p.hidden = c.dataset.f !== 'all' && p.dataset.t !== c.dataset.f; });
    });
  });
  // Analytics: taps to call or text, and form sends
  function ev(n) { if (window.gtag) window.gtag('event', n, { page_path: location.pathname }); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="sms:"]');
    if (a) ev(a.href.indexOf('tel:') === 0 ? 'phone_tap' : 'text_tap');
  });
  document.addEventListener('submit', function () { ev('contact_form_sent'); });
})();
