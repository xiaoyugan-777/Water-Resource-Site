(() => {
  const guide = document.querySelector('#tool-faq');
  const form = guide.querySelector('form');
  const input = form.querySelector('input');
  const label = guide.querySelector('[role=status]');
  const defaultTitle = label.textContent;
  const groups = [...guide.querySelectorAll('.guide-questions details')];
  const stopWords = new Set('a an is are i my in me to do does how what where can the for which and find use has with about near of'.split(' '));
  const words = text => text.toLowerCase().normalize('NFD')
    .replace(/[ʻ‘’'\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || [];
  const index = groups.map(group => ({
    group,
    topic: words(group.querySelector('summary').textContent + ' ' + group.dataset.terms),
    items: [...group.querySelectorAll('a')].map(link => ({
      link, terms: words(link.textContent + ' ' + (link.dataset.keywords || ''))
    }))
  }));

  function search() {
    const query = words(input.value).filter(word => !stopWords.has(word));
    let count = 0;
    let firstMatch;
    for (const {group, topic, items} of index) {
      // A topic keyword can match the group, but specific terms narrow it to individual answers.
      const filters = query.map(word => {
        const matches = terms => terms.some(term => term.startsWith(word));
        if (!items.some(item => matches(item.terms)) && matches(topic)) return () => true;
        return item => matches(item.terms);
      });
      const results = items.filter(item => filters.every(filter => filter(item)));
      items.forEach(item => item.link.hidden = !results.includes(item));
      group.hidden = !results.length;
      group.open = false;
      if (results.length && !firstMatch) firstMatch = group;
      count += results.length;
    }
    if (!query.length) {
      label.textContent = defaultTitle;
      return;
    }
    if (firstMatch) {
      firstMatch.open = true;
      firstMatch.querySelector('.faq-links').scrollTop = 0;
    }
    label.textContent = count ? count + (count === 1 ? ' matching question' : ' matching questions')
      : 'No matches. Try “rainfall”, “erosion” or “USGS”.';
  }
  form.addEventListener('submit', event => { event.preventDefault(); search(); });
  input.addEventListener('input', search);
})();
