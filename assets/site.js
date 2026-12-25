/* AliReza Khishvand — site behaviour. No dependencies. */
(function () {
  'use strict';

  var doc = document;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Tidy the address bar after an index.html link (keeps file:// previews working) */
  if (/^https?:$/.test(location.protocol) && /\/index\.html$/.test(location.pathname)) {
    history.replaceState(null, '', location.pathname.slice(0, -10) + location.search + location.hash);
  }

  /* Header hairline once the page has scrolled */
  var header = doc.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile menu */
  var menuBtn = doc.querySelector('.menu-btn');
  var nav = doc.getElementById('site-nav');
  var scrim = doc.querySelector('.scrim');
  if (menuBtn && nav) {
    var setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
      if (scrim) scrim.classList.toggle('is-open', open);
    };
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', function () { setMenu(false); });
  }

  /* Blocks below the fold rise in once. Anything already on screen is left alone,
     so nothing is ever hidden if this script fails to load. */
  var blocks = doc.querySelectorAll('[data-reveal]');
  if (blocks.length && !reduced && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal-in');
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    blocks.forEach(function (block) {
      if (block.getBoundingClientRect().top > window.innerHeight) {
        block.classList.add('reveal-wait');
        seen.observe(block);
      }
    });
  }

  /* Videos load only when asked for */
  doc.addEventListener('click', function (event) {
    var button = event.target.closest('.video-btn');
    if (!button) return;
    var frame = button.parentElement;
    var player = doc.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(button.dataset.video) + '?autoplay=1&rel=0';
    player.title = button.dataset.title || 'Video';
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    player.allowFullscreen = true;
    frame.classList.add('is-loading');
    player.addEventListener('load', function () { frame.classList.remove('is-loading'); });
    button.remove();
    frame.appendChild(player);
    player.focus();
  });

  /* Copy the email address, then confirm on the button itself */
  doc.querySelectorAll('[data-copy]').forEach(function (button) {
    var label = button.querySelector('[data-label]');
    var idle = label ? label.textContent : '';
    var timer;
    var confirm = function (text) {
      button.classList.add('is-done');
      if (label) label.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(function () {
        button.classList.remove('is-done');
        if (label) label.textContent = idle;
      }, 2000);
    };
    button.addEventListener('click', function () {
      var text = button.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { confirm('Copied'); },
          function () { selectAddress(); }
        );
      } else {
        selectAddress();
      }
    });
    function selectAddress() {
      /* Clipboard blocked: select the visible address so it can be copied by hand */
      var target = doc.querySelector('.contact-mail');
      if (!target) return;
      var range = doc.createRange();
      range.selectNodeContents(target);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      confirm('Selected, press Ctrl+C');
    }
  });
})();
