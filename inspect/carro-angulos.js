(() => {
  const show = document.querySelector('[data-vehicle-demo]');
  if (!show) return;
  const controls = show.querySelector('.in-car-controls');
  const buttons = [...controls.querySelectorAll('[data-car-angle]')];
  const panels = [...show.querySelectorAll('[data-car-view]')];
  const status = show.querySelector('[data-car-status]');
  function select(index) {
    const panel = panels[index];
    const count = Number(panel.dataset.viewCount);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    panels.forEach((item, i) => { item.hidden = i !== index; });
    status.textContent = panel.dataset.viewLabel + ' · ' + (count === 1 ? '1 avaria ilustrada' : count + ' avarias ilustradas');
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      select(next);
      buttons[next].focus();
    });
  });
  select(0);
  controls.hidden = false;
  status.hidden = false;
})();