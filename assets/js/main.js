// ===== Header: đổ bóng khi cuộn =====
(function () {
  var header = document.querySelector('header');
  if (!header) return;
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ===== Mobile menu toggle (slide + đóng khi bấm link) =====
(function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;

  function open() { nav.classList.remove('hidden'); nav.classList.add('animate-in'); btn.setAttribute('aria-expanded', 'true'); }
  function close() { nav.classList.add('hidden'); nav.classList.remove('animate-in'); btn.setAttribute('aria-expanded', 'false'); }

  btn.addEventListener('click', function () {
    if (nav.classList.contains('hidden')) open(); else close();
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
})();

// ===== Scroll reveal =====
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// ===== Nút gọi nổi trên mobile (tự chèn vào mọi trang) =====
(function () {
  if (document.querySelector('.fab-call')) return;
  var a = document.createElement('a');
  a.href = 'tel:0911566869';
  a.className = 'fab-call';
  a.setAttribute('aria-label', 'Gọi đặt bàn 091 156 68 69');
  a.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z"/></svg> Gọi đặt bàn';
  document.body.appendChild(a);
})();

// ===== Năm hiện tại ở footer =====
(function () {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

// ===== Lọc ảnh Gallery theo mục =====
(function () {
  var btns = Array.prototype.slice.call(document.querySelectorAll('.gfilter'));
  var figs = Array.prototype.slice.call(document.querySelectorAll('[data-gallery] [data-cat]'));
  if (!btns.length || !figs.length) return;

  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      var f = b.getAttribute('data-filter');
      figs.forEach(function (fig) {
        var match = (f === 'all' || fig.getAttribute('data-cat') === f);
        fig.classList.toggle('hidden', !match);
      });
    });
  });
})();

// ===== Lightbox cho Gallery (lướt trong nhóm đang hiện) =====
(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('[data-gallery] img'));
  if (!imgs.length) return;

  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Xem ảnh phóng to');
  lb.innerHTML =
    '<div class="lb-count"></div>' +
    '<button class="lb-btn" aria-label="Đóng">&times;</button>' +
    '<button class="lb-nav lb-prev" aria-label="Ảnh trước">&#8249;</button>' +
    '<img class="lb-img" alt="" />' +
    '<button class="lb-nav lb-next" aria-label="Ảnh sau">&#8250;</button>' +
    '<div class="lb-cap"></div>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector('.lb-img');
  var lbCap = lb.querySelector('.lb-cap');
  var lbCount = lb.querySelector('.lb-count');
  var list = imgs, idx = 0;

  function visible() {
    return imgs.filter(function (im) {
      var f = im.closest('figure');
      return !f || !f.classList.contains('hidden');
    });
  }
  function show(i) {
    idx = (i + list.length) % list.length;
    var im = list[idx];
    lbImg.src = im.currentSrc || im.src;
    lbImg.alt = im.alt || '';
    lbCap.textContent = im.alt || '';
    lbCount.textContent = (idx + 1) + ' / ' + list.length;
  }
  function open(im) {
    list = visible();
    idx = list.indexOf(im);
    if (idx < 0) { list = imgs; idx = imgs.indexOf(im); }
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
    show(idx);
  }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }

  imgs.forEach(function (im) {
    im.addEventListener('click', function () { open(im); });
  });

  lb.querySelector('.lb-btn').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Vuốt trái/phải trên điện thoại
  var tx = 0, ty = 0, tt = 0;
  lb.addEventListener('touchstart', function (e) {
    var t = e.changedTouches[0];
    tx = t.clientX; ty = t.clientY; tt = Date.now();
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0];
    var dx = t.clientX - tx, dy = t.clientY - ty, dt = Date.now() - tt;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 600) {
      if (dx < 0) show(idx + 1); else show(idx - 1);
    }
  }, { passive: true });
})();

// ===== Booking form (demo) =====
(function () {
  var form = document.getElementById('bookingForm');
  if (!form) return;
  var msg = document.getElementById('formMsg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = {
      name: form.name.value, phone: form.phone.value, date: form.date.value,
      time: form.time.value, guests: form.guests.value, note: form.note.value
    };
    console.log('Đặt bàn (demo):', data);
    if (msg) {
      msg.textContent = 'Cảm ơn ' + data.name + '! Yêu cầu đặt bàn đã ghi nhận (demo). Quán sẽ gọi xác nhận sớm.';
      msg.className = 'text-sm text-center text-green-600';
      msg.classList.remove('hidden');
    }
    form.reset();
  });
})();
