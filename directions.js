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
const stylesByAge = {
  child: ['Хип-хоп', 'Брейкинг', 'Акробатика'],
  teen: ['Хип-хоп', 'Хаус', 'Дэнсхолл'],
  adult: ['Хип-хоп', 'Современная хореография']
};
const names = stylesByAge[category];
const programs = {
  'Хип-хоп': ['Лови ритм всем телом. В хип-хопе мягкий кач сочетается с резкими акцентами и свободной импровизацией.', 'Попробуй поймать пульс музыки, добавить шаги и собрать их в короткую связку.'],
  'Брейкинг': ['От шагов стоя до движений на полу. В брейкинге важны чувство ритма, сила и контроль тела.', 'Начать можно с простых шагов в ритм, переноса веса и безопасных переходов на пол под руководством тренера.'],
  'Хаус': ['Лёгкие шаги, быстрые смены направления и пружинящие движения корпуса под хаус-музыку.', 'Попробуй перенести вес с ноги на ногу в ритм музыки и соединить несколько шагов в одну комбинацию.'],
  'Дэнсхолл': ['Танцевальный стиль с Ямайки. Узнаваемые шаги и движения корпуса следуют за акцентами музыки.', 'Попробуй базовый шаг, добавь движение плеч и соедини их под музыку.'],
  'Современная хореография': ['Исследуй, как меняется движение от дыхания, паузы и переноса веса. Здесь важны и плавные переходы, и контрасты.', 'Начать можно с баланса, мягких наклонов и переходов между движениями в разном темпе.'],
  'Акробатика': ['На занятиях дети учатся держать равновесие, координировать движения и управлять телом.', 'После разминки ребёнок пробует простые упражнения на баланс и координацию под руководством тренера.']
};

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
  const [description,lesson]=programs[name];
  document.querySelector('#description').textContent=description;
  document.querySelector('#lesson').textContent=lesson;
  document.querySelector('#group').textContent=name+' '+audience;
  document.querySelector('#shoes').textContent=name==='Хип-хоп'?'Для хип-хопа подойдут удобные кроссовки.':'Уточни у администратора, какая обувь подойдёт для занятия.';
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
function pin(){
  const r=formBox.getBoundingClientRect();
  bar.hidden=primary.getBoundingClientRect().bottom>0 || (r.top<=100 && r.bottom>0) || bottom.getBoundingClientRect().top<innerHeight-30;
}
window.addEventListener('scroll',pin,{passive:true});
window.addEventListener('resize',pin);
pin();
