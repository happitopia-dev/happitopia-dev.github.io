(() => {
  const english = document.getElementById('english-content');
  if (!english) return;
  english.remove();
  const japanese = document.createDocumentFragment();
  for (const node of document.body.childNodes) japanese.append(node.cloneNode(true));
  const meta = document.querySelector('meta[name="description"]');
  const initial = { title: document.title, description: meta?.content ?? '' };
  const key = 'happitopia-language';
  let language = 'ja';

  function showLanguage(next, restoreFocus = false) {
    const oldY = window.scrollY;
    if (next !== language) {
      const isEnglish = next === 'en';
      document.body.replaceChildren((isEnglish ? english.content : japanese).cloneNode(true));
      document.documentElement.lang = next;
      document.title = isEnglish ? english.dataset.title : initial.title;
      if (meta) meta.content = isEnglish ? english.dataset.description : initial.description;
      language = next;
    }
    const button = document.querySelector('[data-language-switch]');
    button.hidden = false;
    if (restoreFocus) {
      window.scrollTo({ top: oldY, behavior: 'instant' });
      button.focus({ preventScroll: true });
    } else if (location.hash.length > 1 && next === 'en') {
      try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {}
    }
  }

  try { showLanguage(localStorage.getItem(key) === 'en' ? 'en' : 'ja'); }
  catch { showLanguage('ja'); }
  document.body.addEventListener('click', (event) => {
    if (!event.target.closest('[data-language-switch]')) return;
    const next = language === 'en' ? 'ja' : 'en';
    try { localStorage.setItem(key, next); } catch {}
    showLanguage(next, true);
  });
})();
