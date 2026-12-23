(() => {
  const root = document.querySelector('.yd-reviews');
  const get = selector => root.querySelector(selector);
  const cards = [...root.querySelectorAll('.yd-card')];
  const stage = get('.yd-stage'), more = get('.yd-more'), dialog = get('dialog');
  let index = 0, start;
  const dots = cards.map((card,i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Отзыв ' + (i+1) + ' из ' + cards.length);
    dot.onclick = () => show(i);
    get('.yd-dots').append(dot);
    return dot;
  });
  function measure(){
    const copy = cards[index].querySelector('.yd-copy');
    more.hidden = copy.scrollHeight <= copy.clientHeight + 1;
  }
  function show(n){
    const direction = Math.sign(n-index);
    index = (n+cards.length)%cards.length;
    cards.forEach((card,i) => {
      card.hidden = i!==index;
      dots[i].setAttribute('aria-current', String(i===index));
    });
    get('[aria-live]').textContent = (index+1)+' из '+cards.length;
    measure();
    if(direction && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      cards[index].animate([{opacity:.25,transform:'translateX('+direction*16+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:210,easing:'ease-out'});
  }
  get('.yd-prev').onclick = () => show(index-1);
  get('.yd-next').onclick = () => show(index+1);
  root.addEventListener('keydown', e => {
    if(dialog.open || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const movingFocus = e.target.closest('.yd-dots');
    show(index+(e.key==='ArrowRight'?1:-1));
    if(movingFocus || e.target===more) dots[index].focus({preventScroll:true});
  });
  stage.addEventListener('touchstart', e => start=e.touches.length===1?e.touches[0]:null,{passive:true});
  stage.addEventListener('touchend', e => {
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>45 && Math.abs(dx)>1.4*Math.abs(dy)) show(index-Math.sign(dx));
  },{passive:true});
  more.onclick = () => {
    get('.yd-full').innerHTML = cards[index].innerHTML;
    dialog.showModal();
    dialog.scrollTop=0;
  };
  get('.yd-close button').onclick = () => dialog.close();
  dialog.onclick = e => {
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
  };
  show(0);
  new ResizeObserver(measure).observe(stage);
  document.fonts.ready.then(measure);
})();
