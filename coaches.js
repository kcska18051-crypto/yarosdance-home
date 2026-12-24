(() => {
const sampleStyles = ["Базовая расстанцовка","Современный танец","Уличные стили","Электро","GIRLY HIP-HOP","Растяжка","Здоровая спина"];
// Branch rosters are independent. Empty slots do not imply a confirmed style or teacher.
const branchRosters = {
  central: [], avrora: [], frunze: [], trufanova: [], leningradskiy: []
};
function setupCoaches() {
  const region = document.querySelector('.coach-carousel');
  const roster = branchRosters[region.dataset.branch];
  const pageStyles = Array.from(document.querySelectorAll('#styles button'), tab => tab.textContent);
  const profiles = roster
    ? (roster.length ? roster : Array.from({length: 5}, () => ({style: 'Направление'})))
    : Array.from({length: Math.max(5, pageStyles.length || sampleStyles.length)}, (_, i) => ({style: pageStyles.length ? pageStyles[i % pageStyles.length] : sampleStyles[i]}));
  const names = profiles.map(profile => profile.style);
  const track = region.querySelector('#coach-track');
  const viewport = track.parentElement;
  const pages = region.querySelector('.yd-review-pages');
  const status = region.querySelector('.yd-review-status');
  let current = 0;
  const total = names.length;
  const wrap = n => (n + total) % total;
  const cards = names.map((style, i) => {
    const card = document.createElement('figure');
    card.innerHTML = '<div class="coach-image" aria-hidden="true">Фото</div><figcaption><strong></strong></figcaption>';
    card.querySelector('strong').textContent = profiles[i].name || 'Фамилия Имя';
    card.querySelector('figcaption').append(style);
    card.setAttribute('aria-label', (i+1)+' из '+total);
    return card;
  });
  const dots = names.map((style, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Показать карточку '+(i+1)+' — '+style);
    dot.setAttribute('aria-controls', track.id);
    dot.onclick = () => {
      const diff = wrap(i-current);
      move(diff > total/2 ? diff-total : diff);
    };
    pages.append(dot);
    return dot;
  });
  function mark() {
    const visible = Math.round(viewport.clientWidth / track.firstElementChild.getBoundingClientRect().width);
    [...track.children].forEach((card,i)=>card.setAttribute('aria-hidden',String(i>=visible)));
    dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(current===i)));
    status.textContent = (current+1)+' из '+total+' · '+names[current];
  }
  function move(delta) {
    track.getAnimations().forEach(a=>a.cancel());
    const previous = current;
    current = wrap(current+delta);
    const start = delta>0 ? previous : current;
    track.replaceChildren(...cards.map((_,i)=>cards[wrap(start+i)]));
    if (total < 2) return mark();
    const step = track.children[1].offsetLeft-track.children[0].offsetLeft;
    const offset = Math.abs(delta)*step;
    const finish = () => {
      track.replaceChildren(...cards.map((_,i)=>cards[wrap(current+i)]));
      mark();
    };
    if (!delta || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    const animation = track.animate([
      {transform:'translateX('+(delta>0 ? 0 : -offset)+'px)'},
      {transform:'translateX('+(delta>0 ? -offset : 0)+'px)'}
    ],{duration:320,easing:'ease-out'});
    animation.onfinish = finish;
  }
  region.querySelector('.yd-review-left').onclick=()=>move(-1);
  region.querySelector('.yd-review-right').onclick=()=>move(1);
  region.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move(e.key==='ArrowRight'?1:-1);
    if(pages.contains(e.target)) dots[current].focus({preventScroll:true});
  };
  let start;
  viewport.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0) return;
    viewport.setPointerCapture(e.pointerId);
    start=e;
  };
  viewport.onpointercancel=()=>start=null;
  viewport.onpointerup=e=>{
    if(!start || e.pointerId!==start.pointerId) return;
    const x=e.clientX-start.clientX, y=e.clientY-start.clientY;
    start=null;
    if(Math.abs(x)>44 && Math.abs(x)>Math.abs(y)*1.4) move(x<0?1:-1);
  };
  move(0);
  new ResizeObserver(mark).observe(viewport);
}
setupCoaches();

})();
