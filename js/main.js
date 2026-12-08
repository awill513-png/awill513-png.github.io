/* Ashlyn Willis — portfolio scripts
   1. Mobile navigation toggle
   2. Lightbox for galleries + Instagram Story phones
   3. Click-to-play reels (no autoplay on load, no looping)
   4. Highlight current organization in the Creative Work index
   5. Footer year */

(function () {
  /* 1. Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        links.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* 2. Lightbox — any link with [data-lightbox="group-name"] opens here.
        Links point straight at the full-size image, so they still work without JS. */
  var items = document.querySelectorAll('[data-lightbox]');
  if (items.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Image viewer');
    dlg.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Close">&#10005;</button>' +
      '<button class="lightbox__prev" type="button" aria-label="Previous image">&#8592;</button>' +
      '<figure class="lightbox__fig"><img alt=""></figure>' +
      '<button class="lightbox__next" type="button" aria-label="Next image">&#8594;</button>' +
      '<p class="lightbox__count" aria-live="polite"></p>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('img');
    var count = dlg.querySelector('.lightbox__count');
    var group = [], index = 0, opener = null;

    function show(i) {
      index = (i + group.length) % group.length;
      var a = group[index];
      img.src = a.getAttribute('href');
      var thumb = a.querySelector('img');
      img.alt = thumb ? thumb.alt : '';
      count.textContent = (index + 1) + ' / ' + group.length;
    }
    items.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        opener = a;
        group = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox="' + a.dataset.lightbox + '"]'));
        if (group.length < 2) dlg.setAttribute('data-single', ''); else dlg.removeAttribute('data-single');
        show(group.indexOf(a));
        dlg.showModal();
      });
    });
    dlg.querySelector('.lightbox__close').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.lightbox__prev').addEventListener('click', function () { show(index - 1); });
    dlg.querySelector('.lightbox__next').addEventListener('click', function () { show(index + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lightbox__fig')) dlg.close(); });
    dlg.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus(); });
  }

  /* 3. Reels — shows a still poster until the visitor clicks.
        Only then is the YouTube player loaded (faster pages, no YouTube icons on load).
        rel=0 keeps suggestions to the same channel; loop is off. */
  document.querySelectorAll('.reel[data-video]').forEach(function (reel) {
    var btn = reel.querySelector('.reel__btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var id = reel.dataset.video;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&playsinline=1&modestbranding=1&loop=0';
      iframe.title = btn.getAttribute('aria-label') || 'Reel';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      reel.replaceChild(iframe, btn);
      iframe.focus();
    });
  });

  /* 4. Creative Work index — underline the organization currently on screen */
  var indexLinks = document.querySelectorAll('.org-index a');
  if (indexLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    indexLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          indexLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
          var a = map[en.target.id];
          if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* 5. Footer year */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
