/* スタコレ サイト：表示のふわっと出し・メニューを閉じる */
(function () {
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
  // 外側を押したら「くわしく」とスマホのメニューを閉じる
  document.addEventListener('click', function (ev) {
    document.querySelectorAll('details.dd[open], details.mnav[open]').forEach(function (d) {
      if (!d.contains(ev.target)) d.removeAttribute('open');
    });
  });
  // メニュー内のリンクを押したら閉じる
  document.querySelectorAll('.mnav-m a, .dd-m a').forEach(function (a) {
    a.addEventListener('click', function () {
      var d = a.closest('details'); if (d) d.removeAttribute('open');
    });
  });
})();
