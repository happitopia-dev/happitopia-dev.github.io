(() => {
  const template = document.getElementById('home-japanese');
  if (!template) return;
  template.remove();
  const english = document.createDocumentFragment();
  for (const node of document.body.childNodes) english.append(node.cloneNode(true));
  const englishTitle = document.title;
  const toggle = () => document.querySelector('[data-home-language]');
  toggle().hidden = false;
  document.body.addEventListener('click', (event) => {
    if (!event.target.closest('[data-home-language]')) return;
    const showJapanese = document.documentElement.lang === 'en';
    const y = scrollY;
    document.body.replaceChildren((showJapanese ? template.content : english).cloneNode(true));
    document.documentElement.lang = showJapanese ? 'ja' : 'en';
    document.title = showJapanese ? 'Happitopia｜アプリ一覧' : englishTitle;
    toggle().hidden = false;
    window.scrollTo({top:y, behavior:'instant'});
    toggle().focus({preventScroll:true});
  });
})();
