const age = document.querySelector('#age-choice');
const dance = document.querySelector('#dance-choice');
const url = new URL(location.href);
function restore(select, value) {
  if ([...select.options].some(option => option.value === value)) select.value = value;
}
restore(age, url.searchParams.get('category'));
restore(dance, url.searchParams.get('style'));
const styles = document.querySelector('#styles');
const buttons = Array.from(dance.options, option => {
  const button = document.createElement('button');
  button.textContent = option.text;
  button.onclick = () => {
    dance.value = option.value;
    updateSelection();
  };
  styles.append(button);
  return button;
});
document.querySelector('#style-choice').style.display = 'none';
function updateSelection() {
  buttons.forEach((button,i) => button.setAttribute('aria-pressed',String(dance.selectedIndex === i)));
  const audience = {child:'для детей', teen:'для подростков', adult:'для взрослых'}[age.value];
  const title = dance.value + ' ' + audience;
  document.querySelector('h1').textContent = 'Направления ' + audience;
  document.querySelector('#style-name').textContent = title;
  document.title = title + ' — ЯросДанс';
  url.searchParams.set('category', age.value);
  url.searchParams.set('style', dance.value);
  history.replaceState(null, '', url);
}
age.onchange = dance.onchange = updateSelection;
updateSelection();
