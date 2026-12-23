const age = document.querySelector('#age-choice');
const dance = document.querySelector('#dance-choice');
const url = new URL(location.href);
function restore(select, value) {
  if ([...select.options].some(option => option.value === value)) select.value = value;
}
restore(age, url.searchParams.get('category'));
restore(dance, url.searchParams.get('style'));
const programs = [
 ['Лови ритм всем телом. В хип-хопе мягкий кач сочетается с резкими акцентами и свободной импровизацией.', 'Попробуй поймать пульс музыки, добавить шаги и собрать их в короткую связку.'],
 ['От шагов стоя до движений на полу. В брейкинге важны чувство ритма, сила и контроль тела.', 'Начать можно с простых шагов в ритм, переноса веса и безопасных переходов на пол под руководством тренера.'],
 ['Лёгкие шаги, быстрые смены направления и пружинящие движения корпуса под хаус-музыку.', 'Попробуй перенести вес с ноги на ногу в ритм музыки и соединить несколько шагов в одну комбинацию.'],
 ['Танцевальный стиль с Ямайки. Узнаваемые шаги и движения корпуса следуют за акцентами музыки.', 'Попробуй базовый шаг, добавь движение плеч и соедини их под музыку.'],
 ['Исследуй, как меняется движение от дыхания, паузы и переноса веса. Здесь важны и плавные переходы, и контрасты.', 'Начать можно с баланса, мягких наклонов и переходов между движениями в разном темпе.']
];
const street = document.querySelector('#cover-photo').src;
const styles = document.querySelector('#styles');
const buttons = Array.from(dance.options, option => {
  const button = document.createElement('button');
  button.textContent = option.text;
  button.onclick = () => {
    dance.value = option.value;
    updateSelection();
    document.querySelector('.dance-cover').scrollIntoView({block:'start'});
  };
  styles.append(button);
  return button;
});
document.querySelector('#style-choice').style.display = 'none';
function updateSelection() {
  buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(dance.selectedIndex === i)));
  const audience = {child:'для детей', teen:'для подростков', adult:'для взрослых'}[age.value];
  const title = dance.value + ' ' + audience;
  const [description,lesson] = programs[dance.selectedIndex];
  document.querySelector('#description').textContent=description;
  document.querySelector('#lesson').textContent=lesson;
  document.querySelector('#group').textContent=title;
  document.querySelector('#shoes').textContent=dance.selectedIndex===0?'Для хип-хопа подойдут удобные кроссовки.':'Уточни у администратора, какая обувь подойдёт для занятия.';
  document.querySelector('#cover-photo').src=dance.selectedIndex===4?'https://static.tildacdn.com/tild6537-6165-4030-b162-653232353131/IMG_5200.PNG':street;
  document.querySelector('#style-name').textContent = title;
  document.querySelector('h1').classList.toggle('long',dance.selectedIndex===4);
  document.title = title + ' — ЯросДанс';
  url.searchParams.set('category', age.value);
  url.searchParams.set('style', dance.value);
  history.replaceState(null, '', url);
}
age.onchange = dance.onchange = updateSelection;
updateSelection();

const primary = document.querySelector('#direction-signup');
const bar = document.querySelector('.trial-bar');
const bottom = document.querySelector('.end-book');
document.querySelectorAll('[data-book]').forEach(button=>{
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>primary.click();
});
function pin(){
  bar.hidden=primary.getBoundingClientRect().bottom>0 || bottom.getBoundingClientRect().top<innerHeight-30;
}
window.addEventListener('scroll',pin,{passive:true});
window.addEventListener('resize',pin);
pin();
