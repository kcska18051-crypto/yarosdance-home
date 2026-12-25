(() => {
// Each category includes groups whose age range intersects 5–12, 13–17 or 18+.
const teachers = [
  {"name":"Мария Станкевич","style":"HIP-HOP","groups":["child"],"branch":["leningradskiy"],"photo":"coach-1"},
  {"name":"Ольга Пузыренко","style":"Современный танец","groups":["child"],"branch":["leningradskiy"],"photo":"coach-2"},
  {"name":"Анастасия Херувимова","style":"HIP-HOP","groups":["child"],"branch":["leningradskiy","trufanova"],"photo":"coach-3"},
  {"name":"Екатерина Емеличева","style":"HIP-HOP","groups":["child","teen"],"branch":["leningradskiy","frunze"],"photo":"coach-4"},
  {"name":"Алеся Семёнова","style":"HIP-HOP","groups":["child","teen"],"branch":["leningradskiy","frunze"],"photo":"coach-5"},
  {"name":"Никита Тур","style":"Современный танец","groups":["child","teen"],"branch":["leningradskiy","frunze"],"photo":"coach-6"},
  {"name":"Алина Уляшева","style":"HIP-HOP","groups":["child","teen"],"branch":["leningradskiy","trufanova"],"photo":"coach-7"},
  {"name":"Дмитрий Симановский","style":"HIP-HOP, ELECTRO","groups":["teen","adult"],"branch":["leningradskiy","avrora"],"photo":"coach-8"},
  {"name":"Дмитрий Сумароков","style":"Современный танец, уличные стили","groups":["teen","adult"],"branch":["leningradskiy","central"],"photo":"coach-9"},
  {"name":"Анастасия Круглова","style":"HIP-HOP","groups":["child"],"branch":["trufanova"],"photo":"coach-10"},
  {"name":"Юлия Курбанова","style":"Современный танец","groups":["child","teen","adult"],"branch":["trufanova"],"photo":"coach-11"},
  {"name":"Вероника Растрепина","style":"HIP-HOP","groups":["child","teen","adult"],"branch":["trufanova"],"photo":"coach-12"},
  {"name":"Екатерина Скворцова","style":"HIP-HOP","groups":["child"],"branch":["trufanova"],"photo":"coach-13"},
  {"name":"Анна Макова","style":"HIP-HOP","groups":["child","teen"],"branch":["trufanova"],"photo":"coach-14"},
  {"name":"Валерия Коломийцева","style":"Современный танец, HIP-HOP","groups":["child","teen","adult"],"branch":["trufanova","central"],"photo":"coach-15"},
  {"name":"Лилия Виноградова","style":"HIP-HOP, Современный танец","groups":["child"],"branch":["avrora","frunze"],"photo":"coach-16"},
  {"name":"Аполлинария Фёдорова","style":"HIP-HOP","groups":["child","teen"],"branch":["avrora"],"photo":"coach-17"},
  {"name":"Валерия Маслова","style":"HIP-HOP","groups":["child","teen","adult"],"branch":["avrora"],"photo":"coach-18"},
  {"name":"Тая Климушкина","style":"HIP-HOP","groups":["child"],"branch":["avrora"],"photo":"coach-19"},
  {"name":"Елена Демичева","style":"Современный танец","groups":["child"],"branch":["avrora"],"photo":"coach-20"},
  {"name":"Анастасия Ясинская","style":"HIP-HOP","groups":["teen","adult"],"branch":["avrora"],"photo":"coach-21"},
  {"name":"Анжелика Банёва","style":"Современный танец","groups":["child","teen","adult"],"branch":["avrora","central"],"photo":"coach-22"},
  {"name":"Ирина Матюшенкова","style":"HIP-HOP","groups":["child","teen"],"branch":["central"],"photo":"coach-23"},
  {"name":"Яна Яковлева","style":"HIP-HOP","groups":["child"],"branch":["central"],"photo":"coach-24"},
  {"name":"Екатерина Баранова","style":"HIP-HOP","groups":["child","teen"],"branch":["central"],"photo":"coach-25"},
  {"name":"Диана Соколова","style":"HIP-HOP","groups":["child","teen"],"branch":["central","frunze"],"photo":"coach-26"},
  {"name":"Анастасия Антонова","style":"HIP-HOP","groups":["teen","adult"],"branch":["central"],"photo":"coach-27"},
  {"name":"Варвара Пролеева","style":"Мягкая сила + растяжка","groups":["teen","adult"],"branch":["central"],"photo":"coach-28"},
  {"name":"Виктория Шерстобоева","style":"Современный танец","groups":["teen"],"branch":["frunze"],"photo":"coach-29"}
];
function setupCoaches() {
  const region = document.querySelector('.coach-carousel');
  const group = document.querySelector('.dance-cover')?.dataset.category;
  const profiles = teachers.filter(t=>region.dataset.branch
    ? t.branch.includes(region.dataset.branch)
    : !group || t.groups.includes(group));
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
    card.innerHTML = '<img class="coach-image" width="1200" height="840" loading="lazy" decoding="async" alt="" draggable="false"><figcaption><strong></strong></figcaption>';
    card.querySelector('img').src='assets/school/'+profiles[i].photo+'.webp';
    card.querySelector('strong').textContent = profiles[i].name;
    card.querySelector('figcaption').append(style);
    card.setAttribute('aria-label', (i+1)+' из '+total);
    return card;
  });
  const dots = names.map((style, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Показать карточку '+(i+1)+' — '+profiles[i].name);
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
    const first = Math.max(0,Math.min(current-2,total-5));
    dots.forEach((dot,i)=>dot.hidden = i<first || i>=first+5);
    region.querySelector('.yd-review-nav').hidden = total<=visible;
    status.textContent = (current+1)+' из '+total+' · '+profiles[current].name;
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
    if (!delta || Math.abs(delta)>1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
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
