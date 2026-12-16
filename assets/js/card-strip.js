(() => {
  const strip = document.querySelector('#topics .toolkit-grid, .program-cards');
  if (!strip) return;
  const controls = document.createElement('div');
  controls.className = 'strip-controls';
  const step = () => strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  for (const direction of [-1, 1]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', direction < 0 ? 'Previous cards' : 'Next cards');
    button.textContent = direction < 0 ? '←' : '→';
    button.onclick = () => strip.scrollBy({
      left: direction * step(),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
    controls.append(button);
  }
  strip.after(controls);
  function update() {
    controls.firstChild.disabled = strip.scrollLeft <= 1;
    controls.lastChild.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
    controls.hidden = strip.scrollWidth <= strip.clientWidth;
  }
  strip.addEventListener('scroll', update);
  new ResizeObserver(update).observe(strip);
  update();
  for (const card of strip.children) {
    function place() {
      const left = card.offsetLeft - strip.firstElementChild.offsetLeft - strip.scrollLeft;
      const expanded = Math.max(step(), Math.min(560, Math.max(340, innerWidth * .32)));
      const shift = Math.max(-left, Math.min(0, strip.clientWidth - left - expanded));
      card.style.setProperty('--shift', shift + 'px');
    }
    card.addEventListener('pointerenter', place);
    card.addEventListener('focus', place);
  }
})();
