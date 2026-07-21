(function () {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;

  btn.removeAttribute('hidden');

  var cookieBanner = document.getElementById('cookie-banner');
  var cookieAccept = document.getElementById('cookie-accept');

  function updateCookieOffset() {
    if (cookieBanner && !cookieBanner.hidden) {
      btn.classList.add('cookie-offset');
    } else {
      btn.classList.remove('cookie-offset');
    }
  }

  function checkScroll() {
    var scrolled = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var threshold = docHeight > 100 ? Math.min(300, docHeight * 0.3) : 300;
    if (scrolled > threshold) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (cookieAccept) {
    cookieAccept.addEventListener('click', function () {
      btn.classList.remove('cookie-offset');
    });
  }

  updateCookieOffset();
})();
