(() => {
  const guide = document.querySelector('.hub-guide');
  const nav = document.querySelector('.nature-navigation');
  const sizeHero = () => guide.style.setProperty('--nav-height', nav.offsetHeight + 'px');
  sizeHero();
  new ResizeObserver(sizeHero).observe(nav);
})();

(() => {
  const form = document.querySelector('.start-form');
  if (!form) return;
  const input = form.elements.q;
  const panel = document.querySelector('.start-results');
  const status = panel.querySelector('[role=status]');
  const links = panel.querySelector('.start-links');
  const normalize = value => value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[ʻ‘’']/g, '').trim();
  const entries = [];
  function add(title, href, type, keywords = '') {
    entries.push({title, href, type, label: normalize(title), terms: normalize([title,type,keywords].join(' '))});
  }
  const faqs = document.querySelectorAll('.start-faq-list details');
  function revealFaq() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.start-faq-list details')) target.open = true;
  }
  for (const faq of faqs) {
    add(faq.querySelector('summary').textContent, '#' + faq.id, 'FAQ',
      faq.id === 'faq-monitoring' ? 'how to start monitoring evaluation m&e plan' : faq.querySelector('p').textContent);
  }
  window.addEventListener('hashchange', revealFaq);
  links.addEventListener('click', event => {
    const hash = event.target.closest('a')?.hash;
    if (hash?.startsWith('#faq-')) document.getElementById(hash.slice(1)).open = true;
  });
  revealFaq();
  add('Monthly rainfall in Hawaiʻi', './explore-hawaii.html?view=rainfall', 'Map', 'precipitation rain');
  add('Monthly mean temperature in Hawaiʻi', './explore-hawaii.html?view=temperature', 'Map', 'heat climate');
  add('Hawaiʻi restoration case studies', './case-studies.html', 'Map', 'projects islands');
  for (const a of document.querySelectorAll('.nav-features a')) {
    add(a.querySelector('span').textContent, a.getAttribute('href'), a.hash ? 'Role' : 'Page', a.querySelector('small').textContent);
  }
  if (typeof toolCatalog !== 'undefined') {
    for (const tool of toolCatalog) {
      const slug = normalize(tool.previousName || tool.name).replace(/[^a-z0-9]+/g,'-').replace(/-$/, '');
      add(tool.name, './tools-explorer.html#tool-' + slug, 'Tool', [tool.group,tool.question,tool.description,tool.owner].join(' '));
    }
  }
  const skip = new Set('how do does i my a an the what is are where can to in near me for find of and with'.split(' '));
  function render() {
    const query = normalize(input.value);
    links.replaceChildren();
    panel.hidden = !query;
    if (!query) return;
    const words = (query.match(/[a-z0-9]+/g) || []).filter(w => !skip.has(w));
    const results = entries.map(item => {
      let score = item.label.includes(query) ? 20 : 0;
      for (const w of words) {
        if (item.label.includes(w)) score += 5;
        else if (item.terms.includes(w)) score += 2;
        else return null;
      }
      return score ? {item,score} : null;
    }).filter(Boolean).sort((a,b) => b.score-a.score);
    status.textContent = results.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'No matches. Try “rainfall”, “flood” or “monitoring”.';
    for (const {item} of results) {
      const a = document.createElement('a');
      a.href = item.href;
      const type = document.createElement('small');
      type.textContent = item.type + ' ↗';
      a.append(item.title, type);
      links.append(a);
    }
    links.scrollTop = 0;
  }
  input.addEventListener('input',render);
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { input.value = ''; render(); }
    if (e.key === 'ArrowDown' && links.firstChild) { e.preventDefault(); links.firstChild.focus(); }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    render();
    if (links.children.length === 1) links.firstChild.click();
    else if (links.firstChild) links.firstChild.focus();
    else input.focus();
  });
  // Reuse the question directory's keywords and deep links.
  fetch('./tools.html').then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).then(html => {
    const doc = new DOMParser().parseFromString(html,'text/html');
    for (const a of doc.querySelectorAll('.faq-links a[data-keywords]')) {
      add(a.textContent.trim(), a.getAttribute('href'), 'Question', a.dataset.keywords + (a.href.includes('tools-flooding.html') ? ' flood risk' : ''));
    }
    if (input.value && !links.contains(document.activeElement)) render();
  }).catch(() => {
    add('Browse all questions', './tools.html#questions', 'Page', 'questions');
  });
})();
