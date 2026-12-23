(() => {
  const section = document.getElementById('rec552081958');
  const track = section.querySelector('.t958__slidecontainer');
  const frame = section.querySelector('.t958__slider');
  const total = track.querySelectorAll('.t958__item').length;
  if (total < 2) return;
  const nav = document.createElement('div');
  nav.className = 'yd-review-nav';
  const count = document.createElement('span');
  count.setAttribute('aria-live','polite');
  count.setAttribute('aria-atomic','true');
  function update() {
    count.textContent = (Number(track.dataset.slidePos) + 1) + ' из ' + total;
  }
  function arrow(direction,label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'yd-review-' + direction;
    button.setAttribute('aria-controls',track.id);
    button.setAttribute('aria-label',label);
    button.onclick = event => {
      event.stopPropagation();
      if (typeof window.t958_slide === 'function') window.t958_slide(section,direction);
    };
    return button;
  }
  nav.append(arrow('left','Предыдущий отзыв'),count,arrow('right','Следующий отзыв'));
  section.querySelector('.t958__gallery').after(nav);
  function align() {
    const box = frame.getBoundingClientRect();
    const parent = nav.getBoundingClientRect();
    nav.style.setProperty('--review-center', (box.top + box.height / 2 - parent.top) + 'px');
    nav.style.setProperty('--review-offset', (box.width / 2 - 20) + 'px');
  }
  new MutationObserver(update).observe(track,{attributes:true,attributeFilter:['data-slide-pos']});
  new ResizeObserver(align).observe(frame);
  update();
  align();
})();
