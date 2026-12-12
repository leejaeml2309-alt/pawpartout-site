/* Light YouTube embed: nothing is requested from YouTube until the visitor clicks play. */
(function () {
  document.querySelectorAll('.ev-video-facade').forEach(function (box) {
    box.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1';
      f.title = '2025 Best in Show AKC National Championship | Presented by Royal Canin';
      f.loading = 'lazy';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      box.replaceWith(f);
    }, { once: true });
  });
})();
