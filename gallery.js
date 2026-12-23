(() => {
  const track = document.querySelector('.t418__slidecontainer');
  const gallery = track.closest('.t418__gallery');
  const slides = track.querySelectorAll('.t418__item');
  const total = slides.length;
  const nav = document.createElement('div');
  nav.className = 'yd-review-nav';
  nav.setAttribute('role', 'group');
  nav.setAttribute('aria-label', 'Фотографии филиала');
  const pages = document.createElement('div');
  pages.className = 'yd-review-pages';
  const status = document.createElement('span');
  status.className = 'yd-review-status';
  status.setAttribute('aria-live', 'polite');

  function show(index) {
    const next = (index + total) % total;
    track.dataset.slidePos = next;
    track.style.transitionDuration = matchMedia('(prefers-reduced-motion: reduce)').matches ? '0s' : '.3s';
    track.style.transform = 'translateX(' + (-slides[0].offsetWidth * next) + 'px)';
    window.t_lazyload_update?.();
  }
  const move = step => show(Number(track.dataset.slidePos) + step);
  function button(label, action, className = '') {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = className;
    el.setAttribute('aria-label', label);
    el.setAttribute('aria-controls', track.id);
    el.onclick = action;
    return el;
  }
  const dots = Array.from(slides, (_, i) =>
    button('Фото ' + (i + 1) + ' из ' + total, () => show(i)));
  pages.append(...dots);
  nav.append(button('Предыдущее фото', () => move(-1), 'yd-review-left'),
    pages, status, button('Следующее фото', () => move(1), 'yd-review-right'));
  gallery.after(nav);
  function update() {
    const current = Number(track.dataset.slidePos);
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    status.textContent = dots[current].getAttribute('aria-label');
  }
  // Keep the dots in sync with clicks on the original Tilda photo controls.
  new MutationObserver(update).observe(track, {attributeFilter: ['data-slide-pos']});
  update();
  new ResizeObserver(() => show(Number(track.dataset.slidePos))).observe(slides[0]);
  nav.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    move(e.key === 'ArrowLeft' ? -1 : 1);
    if (pages.contains(e.target)) dots[Number(track.dataset.slidePos)].focus();
  });

  let start;
  gallery.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  gallery.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 35 || Math.abs(dx) <= Math.abs(dy)) return;
    e.preventDefault();
    move(dx < 0 ? 1 : -1);
  }, {passive:false});
})();
