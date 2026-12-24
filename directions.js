const params = new URLSearchParams(location.search);
const audiences = {
  child: ['для детей', '5–12 лет', 'Выберите стиль для ребёнка и познакомьтесь с тренером на пробном занятии. Поможем подобрать группу по возрасту и уровню подготовки.'],
  teen: ['для подростков', '13–17 лет', 'Попробуй разные движения, найди свой стиль и познакомься с ребятами, которые любят танцевать.'],
  adult: ['для взрослых', '17+', 'Выберите стиль и приходите на пробное занятие, даже если раньше не танцевали.']
};
const category = Object.hasOwn(audiences,params.get('category')) ? params.get('category') : 'adult';
const [audience,age,intro] = audiences[category];
const heading = 'Танцы ' + audience + ' в Ярославле';
document.title = heading + ' | ЯросДанс';
document.querySelector('h1').textContent = heading;
document.querySelector('#audience-intro').textContent = age + ' • ' + intro;
const stylesByAge = {
  child: ["Базовая расстанцовка","Современный танец","Уличные стили"],
  teen: ["Современный танец","Уличные стили"],
  adult: ["Современный танец","Уличные стили","Электро","GIRLY HIP-HOP","Растяжка","Здоровая спина"]
};
const names = stylesByAge[category];
const programs = {
  'Базовая расстанцовка': ['Ребёнок учится слышать ритм музыки и согласовывать движения рук и ног.', 'На первом занятии ребёнок пробует шаги под музыку и соединяет их в короткий танец.'],
  'Современный танец': ['В современном танце движения помогают передать настроение музыки. Плавные переходы здесь чередуются с резкими акцентами.', 'Попробуй перенести вес с одной ноги на другую, добавить поворот и повторить связку в разном темпе.'],
  'Уличные стили': ['В основе уличных стилей — ритм, базовые шаги и импровизация. Одно и то же движение можно исполнить по-разному.', 'Попробуй поймать ритм, разучить несколько шагов и соединить их под музыку.'],
  'Электро': ['В электро быстрые движения рук сочетаются с шагами и поворотами корпуса под электронную музыку.', 'Попробуй выполнить простые движения руками в медленном темпе, а затем добавить шаги.'],
  'GIRLY HIP-HOP': ['В GIRLY HIP-HOP ритмичные шаги хип-хопа сочетаются с пластикой корпуса и выразительными движениями рук.', 'Попробуй базовый шаг и добавь движения плечами и руками в такт музыке.'],
  'Растяжка': ['Занятия направлены на развитие гибкости и подвижности. Упражнения выполняют плавно, в комфортной амплитуде.', 'Познакомься с базовыми упражнениями на растяжку и подбери комфортную амплитуду движений.'],
  'Здоровая спина': ['На занятиях уделяют внимание подвижности спины, работе мышц корпуса и осанке.', 'Попробуй плавные движения для спины и плечевого пояса в спокойном темпе.']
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
  document.querySelector('#shoes').textContent='Уточни у администратора, какая обувь подойдёт для занятия.';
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
