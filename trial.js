(() => {
  const hero = document.querySelector('#rec548490078');
  const branchButton = document.querySelector('.branch-trial');
  const offer = '<strong>Первое пробное занятие — бесплатно!</strong><button type="button" class="trial-open" aria-haspopup="dialog">Хочу на пробное занятие</button>';
  if (hero) {
    const slot = hero.querySelector('[data-elem-id="1674223885709"]');
    const banner = document.createElement('div');
    banner.className = 'trial-banner';
    banner.innerHTML = offer;
    slot.replaceChildren(banner);
  }
  if (hero || branchButton) {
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
    document.body.append(bar);
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'trial-dialog';
  dialog.setAttribute('aria-labelledby','trial-title');
  dialog.innerHTML = `
    <button type="button" class="trial-close" aria-label="Закрыть">×</button>
    <h2 id="trial-title">Запись на бесплатное пробное занятие</h2>
    <p>Познакомься с преподавателем и попробуй новое направление.</p>
    <div class="yd-modal-contact"></div>`;
  document.body.append(dialog);
  const inline = document.querySelector('.yd-contact');
  const signup = (host, prefix) => {
    host.innerHTML = `
      <form class="yd-signup" autocomplete="off" novalidate>
        <div class="yd-fields">
          <label class="yd-category">Кто будет заниматься? *
            <select required name="category" aria-describedby="${prefix}-category">
              <option value="" disabled selected>Выберите категорию</option>
              <option value="child">Ребёнок</option>
              <option value="teen">Подросток</option>
              <option value="adult">Взрослый</option>
            </select>
            <span id="${prefix}-category" role="alert"></span>
          </label>
          <label>Имя ученика *<input required type="text" maxlength="80" aria-describedby="${prefix}-name"><span id="${prefix}-name" role="alert"></span></label>
          <label>Телефон для связи *<input required type="tel" maxlength="24" placeholder="+7 (___) ___-__-__" aria-describedby="${prefix}-phone"><span id="${prefix}-phone" role="alert"></span></label>
        </div>
        <label class="yd-check"><input type="checkbox" required aria-describedby="${prefix}-consent"><span>Даю <a href="docs/personal-data.pdf" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">согласие на обработку персональных данных</a> для связи по заявке в соответствии с <a href="docs/privacy.pdf" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">политикой конфиденциальности</a>. *</span></label>
        <span id="${prefix}-consent" role="alert"></span>
        <label class="yd-check"><input type="checkbox"><span>Даю <a href="docs/mailing.pdf" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">согласие на рекламную и информационную рассылку</a> <small>(необязательно)</small></span></label>
        <div class="yd-required">* Обязательные поля и согласие</div>
        <button class="trial-open" type="submit">Хочу на занятие</button>
      </form>
      <p class="yd-result" tabindex="-1" hidden>Форма заполнена. Это демонстрация, заявка не отправлена.</p>`;
    const form = host.querySelector('form');
    if (inline.dataset.branch) prefillBranch(form);
    const status = host.querySelector('.yd-result');
    const name = form.querySelector('input[type=text]');
    const phone = form.querySelector('input[type=tel]');
    const consent = form.querySelector('input[type=checkbox][required]');
    const category = form.querySelector('select');
    const checks = new Map([
      [category, () => category.value ? '' : 'Выбери, кто будет заниматься'],
      [name, () => name.value.trim() ? '' : 'Укажи имя ученика'],
      [phone, () => /^(?:[78])?\d{10}$/.test(phone.value.replace(/[\s()+-]/g,'')) ? '' : 'Укажи телефон с кодом города или оператора'],
      [consent, () => consent.checked ? '' : 'Подтверди согласие на обработку данных']
    ]);
    function validate(input) {
      const message = checks.get(input)();
      document.getElementById(input.getAttribute('aria-describedby')).textContent=message;
      input.setAttribute('aria-invalid',String(Boolean(message)));
      return !message;
    }
    for (const field of checks.keys()) field.oninput=()=>{
      if(field.getAttribute('aria-invalid')==='true')validate(field);
    };
    window.addEventListener('submit', e=>{
      if(e.target!==form)return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const errors = [...checks.keys()].filter(field=>!validate(field));
      if(errors.length){
        errors[0].focus({preventScroll:true});
        errors[0].scrollIntoView({block:'center'});
        return;
      }
      form.hidden=true;
      status.hidden=false;
      status.focus();
    },true);
    return () => {
      form.reset();
      for(const field of checks.keys())field.removeAttribute('aria-invalid');
      host.querySelectorAll('[role=alert]').forEach(el=>el.textContent='');
      form.hidden=false;
      status.hidden=true;
    };
  };
  function fitInlineForm() {
    const board=inline.closest('.t396__artboard');
    const intro=board.querySelector('[data-elem-id="1481028460033"]');
    const photo=board.querySelector('[data-elem-id="1605036128383"], [data-elem-id="1792361321792000001"]');
    function fitForm(){
      const y=intro.offsetTop+intro.offsetHeight+28;
      inline.style.setProperty('top',y+'px','important');
      const end=Math.max(y+inline.offsetHeight,photo.offsetTop+photo.offsetHeight);
      board.style.setProperty('height',(end+52)+'px','important');
    }
    const fitObserver=new ResizeObserver(fitForm);
    [inline,intro,photo].forEach(el=>fitObserver.observe(el));
    window.addEventListener('resize',fitForm);
    window.addEventListener('load',fitForm);
    fitForm();
  }

  function prefillBranch(form) {
    const branch = document.createElement('input');
    branch.type = 'hidden';
    branch.name = 'branch';
    branch.value = inline.dataset.branch;
    const summary = document.createElement('div');
    summary.className = 'yd-branch';
    const title = document.createElement('strong');
    title.textContent = 'Филиал «' + branch.value + '»';
    summary.append(title, inline.dataset.address);
    form.prepend(summary, branch);
  }

  function bindDirection(host, reset, modal) {
    const form = host.querySelector('form');
    const category = form.querySelector('[name=category]');
    category.closest('label').hidden = true;
    const box = inline.closest('#form');
    if (modal) {
      const tabs = [...document.querySelectorAll('#styles button')];
      const label = document.createElement('label');
      label.textContent = 'Направление';
      const select = document.createElement('select');
      tabs.forEach(tab => select.add(new Option(tab.textContent, tab.textContent)));
      select.onchange = () => tabs[select.selectedIndex].click();
      label.append(select);
      form.querySelector('.yd-fields').prepend(label);
      select.name = 'style';
      dialog.querySelector('p').textContent = document.querySelector('h1').textContent;
    } else {
      const style = document.createElement('input');
      style.type = 'hidden';
      style.name = 'style';
      form.append(style);
    }
    const sync = () => {
      if (form.hidden) reset();
      category.value = box.dataset.category;
      form.elements.namedItem('style').value = box.dataset.style;
    };
    box.addEventListener('stylechange',sync);
    sync();
    return sync;
  }

  if (inline.dataset.branch) {
    signup(inline, 'branch');
    const anchor = document.createElement('span');
    anchor.id = 'form';
    inline.prepend(anchor);
    fitInlineForm();
  } else if (!hero) {
    bindDirection(inline, signup(inline,'detail'), false);
  }
  const resetModal=signup(dialog.querySelector('.yd-modal-contact'),'modal');
  const syncDirection = !hero && !branchButton
    ? bindDirection(dialog.querySelector('.yd-modal-contact'), resetModal, true)
    : null;
  document.querySelectorAll('.trial-banner button,.trial-bar button,.branch-trial,[data-book]').forEach(button=>{
    button.onclick=()=>{
      syncDirection?.();
      dialog.showModal();
      dialog.scrollTop=0;
    };
  });
  dialog.querySelector('.trial-close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    const b=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom))dialog.close();
  };
  dialog.onclose=resetModal;
  if (syncDirection) return;

  if (hero) {
    signup(inline,'main');
    fitInlineForm();
  }
  const banner = branchButton || hero.querySelector('.trial-banner');
  const bar = document.querySelector('.trial-bar');
  const menus = document.querySelectorAll(branchButton
    ? '.tmenu-mobile_positionfixed,.t456__positionfixed'
    : '.tmenu-mobile_positionfixed');
  function refresh(){
    const top = Math.max(0, ...Array.from(menus, menu => menu.offsetWidth ? menu.getBoundingClientRect().bottom : 0));
    bar.hidden=banner.getBoundingClientRect().bottom>top;
    bar.style.top=top+'px';
    document.documentElement.style.scrollPaddingTop=(top+bar.offsetHeight+8)+'px';
  }
  window.addEventListener('scroll',refresh,{passive:true});
  window.addEventListener('resize',refresh);
  const observer = new ResizeObserver(refresh);
  observer.observe(hero || branchButton);
  menus.forEach(menu => observer.observe(menu));
  window.addEventListener('load', refresh);
  refresh();
})();

