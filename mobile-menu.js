(() => {
  const home = !!document.getElementById('directions');
  const local = hash => home ? hash : './' + hash;
  const team = document.getElementById('team') ? '#team' : 'teachers.html';
  const form = document.querySelector('.yd-contact') ? '#form' : './#form';
  const phone = document.querySelector('a[href^="tel:"]').href;
  const header = document.querySelector('.school-head nav');
  if (header) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'yd-burger';
    toggle.setAttribute('aria-label','Навигационное меню');
    header.append(toggle);
  }
  const menu = document.createElement('dialog');
  menu.className = 'yd-mobile-menu';
  menu.id = 'mobile-navigation';
  menu.setAttribute('aria-label','Меню сайта');
  const timetable = document.getElementById('timetable')
    ? '<a href="#timetable">Расписание</a>'
    : `<details><summary>Расписание</summary>
         <p>Время занятий зависит от группы и филиала. Уточни его у администратора по телефону <a href="${phone}">66-23-53</a> или <a href="${form}">оставь заявку</a>.</p>
       </details>`;
  menu.innerHTML = `
    <div class="yd-mobile-top">
      <a href="${phone}">66-23-53</a>
      <button type="button" aria-label="Закрыть меню">×</button>
    </div>
    <nav aria-label="Разделы сайта">
      <a href="./">Главная</a>
      <a href="${local('#directions')}">Направления</a>
      <a href="${team}">Тренеры</a>
      <a href="${local('#branches')}">Филиалы</a>
      ${timetable}
      <details><summary>Цены</summary><p>Первое занятие бесплатно. Абонемент на 12 занятий по 60 минут — 5 000 ₽, по 90 минут — 5 500 ₽. Оплата в филиале.</p></details>
      <a href="${local('#contacts')}">Контакты</a>
      <a class="yd-mobile-signup" href="${form}">Записаться на занятие</a>
    </nav>`;
  document.body.append(menu);
  const toggles = document.querySelectorAll('.tmenu-mobile .t-menuburger,.yd-burger');
  toggles.forEach(button => {
    button.setAttribute('aria-controls',menu.id);
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-expanded','false');
  });
  // Intercept the existing Tilda trigger before it opens its legacy list.
  document.addEventListener('click', event => {
    const trigger = event.target.closest('.tmenu-mobile .t-menuburger,.yd-burger');
    if (!trigger) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    trigger.setAttribute('aria-expanded','true');
    menu.showModal();
    menu.scrollTop = 0;
  }, true);
  menu.addEventListener('click', event => {
    if (event.target === menu && event.clientY >= menu.getBoundingClientRect().bottom) menu.close();
    const link = event.target.closest('a');
    if (event.target.closest('button') || link) menu.close();
    if (!link || !link.hash || link.pathname !== location.pathname || link.search !== location.search) return;
    const id = link.hash.slice(1);
    const target = document.getElementById(id) || document.getElementsByName(id)[0];
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    target.scrollIntoView({block:'start'});
  });
  menu.addEventListener('close', () => {
    toggles.forEach(button => button.setAttribute('aria-expanded','false'));
    menu.querySelectorAll('details').forEach(item=>item.open=false);
  });
  window.addEventListener('resize', () => {
    if (menu.open && !Array.from(toggles).some(button => button.offsetWidth)) menu.close();
  });
})();
