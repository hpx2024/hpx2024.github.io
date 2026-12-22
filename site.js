(() => {
  'use strict';
  const root = document.documentElement;
  const languages = document.querySelectorAll('.languages a');
  const isChinese = () => root.lang === 'zh-CN';
  function showLanguage(lang) {
    root.lang = lang;
    const locale = isChinese() ? 'zh' : 'en';
    document.title = document.querySelector('title').dataset[locale];
    for (const link of languages) {
      if (lang === link.hreflang) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    document.querySelectorAll('.citation [role="status"]').forEach(s => { s.textContent = ''; });
  }
  showLanguage(root.lang);
  languages.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showLanguage(link.hreflang);
    try {
      localStorage.setItem('ph-lang', isChinese() ? 'zh' : 'en');
    } catch (_) { /* File previews may have storage disabled. */ }
    try {
      const target = new URL(location.href);
      target.searchParams.set('lang', isChinese() ? 'zh' : 'en');
      history.replaceState(null, '', target);
    } catch (_) { /* Changing the URL is optional on file://. */ }
  }));

  document.querySelectorAll('.cite').forEach(button => {
    const box = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      box.hidden = !box.hidden;
      button.setAttribute('aria-expanded', String(!box.hidden));
      box.querySelector('[role="status"]').textContent = '';
    });
    box.querySelector('.copy').addEventListener('click', async () => {
      const citation = box.querySelector('pre');
      const status = box.querySelector('[role="status"]');
      try {
        await navigator.clipboard.writeText(citation.textContent);
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        let copied = false;
        try { copied = document.execCommand('copy'); } catch (_) {}
        if (!copied) {
          status.textContent = isChinese() ? '已选中，请手动复制。' : 'Text selected. Copy with Ctrl/Cmd + C.';
          return;
        }
        selection.removeAllRanges();
      }
      status.textContent = isChinese() ? '已复制' : 'Copied';
    });
  });
})();
