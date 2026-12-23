(() => {
  const hero = document.querySelector('#rec548490078');
  const slot = hero.querySelector('[data-elem-id="1674223885709"]');
  const offer = '<strong>Первое пробное занятие — бесплатно!</strong><button type="button" class="trial-open" aria-haspopup="dialog">Хочу на пробное занятие</button>';
  const banner = document.createElement('div');
  banner.className = 'trial-banner';
  banner.innerHTML = offer;
  slot.replaceChildren(banner);
  const bar = document.createElement('div');
  bar.className = 'trial-bar';
  bar.hidden = true;
  bar.innerHTML = '<div class="trial-row">'+offer+'</div>';
  const phone = document.querySelector('a[href^="tel:"]');
  if (phone) {
    const link = document.createElement('a');
    link.href = phone.href;
    link.textContent = '66-23-53';
    link.setAttribute('aria-label','Позвонить в ЯросДанс');
    bar.append(link);
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'trial-dialog';
  dialog.setAttribute('aria-labelledby','trial-title');
  dialog.innerHTML = `
    <button type="button" class="trial-close" aria-label="Закрыть">×</button>
    <h2 id="trial-title">Запись на бесплатное пробное занятие</h2>
    <p>Познакомься с преподавателем и попробуй новое направление.</p>
    <p class="trial-note">Это демонстрационная форма. Данные не сохраняются и не отправляются.</p>
    <form autocomplete="off">
      <label>Имя<input type="text" required maxlength="80" placeholder="Имя ученика"></label>
      <label>Телефон<input type="tel" required maxlength="22" placeholder="+7 (___) ___-__-__"></label>
      <button class="trial-open" type="submit">Хочу на занятие</button>
    </form>
    <p role="status" hidden>Проверка пройдена. Это демонстрация, заявка не отправлена.</p>`;
  document.body.append(bar,dialog);
  const form = dialog.querySelector('form');
  const status = dialog.querySelector('[role=status]');
  const [student, tel] = form.querySelectorAll('input');
  for (const button of [banner,bar].map(e=>e.querySelector('button'))) button.onclick=()=>{
    dialog.showModal();
    dialog.scrollTop=0;
  };
  dialog.querySelector('.trial-close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    const b=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom))dialog.close();
  };
  dialog.onclose=()=>{
    form.reset();
    student.setCustomValidity('');
    tel.setCustomValidity('');
    form.hidden=false;
    status.hidden=true;
  };
  student.oninput=()=>student.setCustomValidity(student.value.trim()?'':'Укажи имя');
  tel.oninput=()=>tel.setCustomValidity(/^(?:[78])?\d{10}$/.test(tel.value.replace(/[\s()+-]/g,''))?'':'Проверь номер телефона');
  window.addEventListener('submit',e=>{
    if(e.target!==form)return;
    e.preventDefault();
    e.stopImmediatePropagation();
    form.hidden=true;
    status.hidden=false;
    dialog.querySelector('.trial-close').focus();
  },true);
  const menu=document.querySelector('.tmenu-mobile_positionfixed');
  function refresh(){
    const top=menu && menu.offsetWidth ? Math.max(0,menu.getBoundingClientRect().bottom):0;
    bar.hidden=banner.getBoundingClientRect().bottom>top;
    bar.style.top=top+'px';
    document.documentElement.style.scrollPaddingTop=(top+bar.offsetHeight+8)+'px';
  }
  window.addEventListener('scroll',refresh,{passive:true});
  window.addEventListener('resize',refresh);
  new ResizeObserver(refresh).observe(hero);
  refresh();
})();
