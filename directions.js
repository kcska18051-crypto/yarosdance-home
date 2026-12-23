const params = new URLSearchParams(location.search);
const audiences = {
  child: ['для детей', 'Выберите стиль для ребёнка и познакомьтесь с тренером на пробном занятии. Поможем подобрать группу по возрасту и уровню подготовки.'],
  teen: ['для подростков', 'Попробуй разные движения, найди свой стиль и познакомься с ребятами, которые любят танцевать.'],
  adult: ['для взрослых', 'Начать можно в любом возрасте. Выберите стиль и приходите на пробное занятие, даже если раньше не танцевали.']
};
const category = Object.hasOwn(audiences,params.get('category')) ? params.get('category') : 'adult';
const [audience,intro] = audiences[category];
const heading = 'Танцы ' + audience + ' в Ярославле';
document.title = heading + ' | ЯросДанс';
document.querySelector('h1').textContent = heading;
document.querySelector('#audience-intro').textContent = intro;
const names = ['Хип-хоп','Брейкинг','Хаус','Дэнсхолл','Современная хореография'];
const programs = [
 ['Лови ритм всем телом. В хип-хопе мягкий кач сочетается с резкими акцентами и свободной импровизацией.', 'Попробуй поймать пульс музыки, добавить шаги и собрать их в короткую связку.'],
 ['От шагов стоя до движений на полу. В брейкинге важны чувство ритма, сила и контроль тела.', 'Начать можно с простых шагов в ритм, переноса веса и безопасных переходов на пол под руководством тренера.'],
 ['Лёгкие шаги, быстрые смены направления и пружинящие движения корпуса под хаус-музыку.', 'Попробуй перенести вес с ноги на ногу в ритм музыки и соединить несколько шагов в одну комбинацию.'],
 ['Танцевальный стиль с Ямайки. Узнаваемые шаги и движения корпуса следуют за акцентами музыки.', 'Попробуй базовый шаг, добавь движение плеч и соедини их под музыку.'],
 ['Исследуй, как меняется движение от дыхания, паузы и переноса веса. Здесь важны и плавные переходы, и контрасты.', 'Начать можно с баланса, мягких наклонов и переходов между движениями в разном темпе.']
];

const formBox = document.querySelector('#form');
const styles = document.querySelector('#styles');
const buttons = names.map((name,i)=>{
  const button=document.createElement('button');
  button.textContent=name;
  button.setAttribute('aria-controls','style-name selection');
  button.onclick=()=>selectStyle(i);
  styles.append(button);
  return button;
});
function selectStyle(i){
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  const name=names[i];
  const [description,lesson]=programs[i];
  document.querySelector('#description').textContent=description;
  document.querySelector('#lesson').textContent=lesson;
  document.querySelector('#group').textContent=name+' '+audience;
  document.querySelector('#shoes').textContent=i===0?'Для хип-хопа подойдут удобные кроссовки.':'Уточни у администратора, какая обувь подойдёт для занятия.';
  document.querySelector('#style-name').textContent=name;
  document.querySelector('#style-photo').textContent='Фото или видео занятия · '+name;
  document.querySelector('#selection').textContent=name+' '+audience;
  formBox.dataset.category=category;
  formBox.dataset.style=name;
  formBox.dispatchEvent(new Event('stylechange'));
}
selectStyle(Math.max(0,names.indexOf(params.get('style'))));
const primary=document.querySelector('#direction-signup');
const bar=document.querySelector('.trial-bar');
const bottom=document.querySelector('.end-book');
primary.onclick=()=>document.querySelector('#choose').scrollIntoView();
document.querySelectorAll('[data-book]').forEach(button=>{
  button.onclick=()=>formBox.scrollIntoView({block:'start'});
});
function pin(){
  const r=formBox.getBoundingClientRect();
  bar.hidden=primary.getBoundingClientRect().bottom>0 || (r.top<=100 && r.bottom>0) || bottom.getBoundingClientRect().top<innerHeight-30;
}
window.addEventListener('scroll',pin,{passive:true});
window.addEventListener('resize',pin);
pin();

// Placeholder cards, one per sample style until the school supplies profiles.
function setupCoaches() {
  const region = document.querySelector('.coach-carousel');
  const track = region.querySelector('#coach-track');
  const viewport = track.parentElement;
  const pages = region.querySelector('.yd-review-pages');
  const status = region.querySelector('.yd-review-status');
  let current = 0;
  const total = names.length;
  const wrap = n => (n + total) % total;
  const cards = names.map((style, i) => {
    const card = document.createElement('figure');
    card.innerHTML = '<div class="coach-image" aria-hidden="true">Фото</div><figcaption><strong>Фамилия Имя</strong></figcaption>';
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
