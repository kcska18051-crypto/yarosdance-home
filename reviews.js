(() => {
  const section = document.getElementById('rec552081958');
  const track = section.querySelector('.t958__slidecontainer');
  const total = track.querySelectorAll('.t958__item').length;
  if (total < 2) return;
  const nav = document.createElement('div');
  nav.className = 'yd-review-nav';
  const count = document.createElement('span');
  count.setAttribute('aria-live','polite');
  count.setAttribute('aria-atomic','true');
  const pages = document.createElement('div');
  pages.className = 'yd-review-pages';
  const dots = Array.from({length: total}, (_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Отзыв ' + (i + 1) + ' из ' + total);
    dot.setAttribute('aria-controls', track.id);
    dot.onclick = () => {
      if (typeof window.t958_slide !== 'function') return;
      const distance = i - Number(track.dataset.slidePos);
      for (let step = 0; step < Math.abs(distance); step++)
        window.t958_slide(section, distance > 0 ? 'right' : 'left');
    };
    pages.append(dot);
    return dot;
  });
  count.className = 'yd-review-status';
  function update() {
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === Number(track.dataset.slidePos))));
    count.textContent = (Number(track.dataset.slidePos) + 1) + ' РёР· ' + total;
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
  nav.append(arrow('left','РџСЂРµРґС‹РґСѓС‰РёР№ РѕС‚Р·С‹РІ'),pages,count,arrow('right','РЎР»РµРґСѓСЋС‰РёР№ РѕС‚Р·С‹РІ'));
  section.querySelector('.t958__gallery').after(nav);
  new MutationObserver(update).observe(track,{attributes:true,attributeFilter:['data-slide-pos']});
  update();
})();
