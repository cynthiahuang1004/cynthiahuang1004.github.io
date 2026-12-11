(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Theme toggle (follows the system until the visitor picks one).
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  $('#theme-toggle')?.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  // Mobile menu.
  const btn = $('#menu-btn'), links = $('#nav-links');
  btn?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  $$('#nav-links a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); btn?.setAttribute('aria-expanded', 'false');
  }));

  // Project dialog.
  const modal = $('#modal'), mTitle = $('#modal-title'), mMeta = $('#modal-meta'), mBody = $('#modal-content');
  let lastFocus = null;
  $$('.card').forEach(card => {
    $('.card-btn', card).addEventListener('click', () => {
      lastFocus = document.activeElement;
      const detail = $('.detail', card).cloneNode(true);
      detail.hidden = false;
      mTitle.textContent = $('h3', card).textContent;
      mMeta.textContent = $('.card-meta', card).textContent;
      mBody.replaceChildren(detail);
      modal.showModal ? modal.showModal() : modal.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    });
  });
  const close = () => { $$('video', mBody).forEach(v => v.pause()); modal.open && modal.close(); };
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) close(); });
  modal.addEventListener('close', () => {
    $$('video', mBody).forEach(v => v.pause());
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  });

  // Copy email.
  const copyBtn = $('#copy-email');
  copyBtn?.addEventListener('click', async () => {
    const label = $('span', copyBtn);
    try { await navigator.clipboard.writeText(copyBtn.dataset.email); label.textContent = 'Copied'; }
    catch { label.textContent = copyBtn.dataset.email; }
    copyBtn.classList.add('copied');
    setTimeout(() => { label.textContent = 'Copy email'; copyBtn.classList.remove('copied'); }, 1800);
  });

  // Card videos: play while on screen, pause when scrolled away.
  const videos = $$('.card-media video');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    videos.forEach(v => { v.preload = 'metadata'; });
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) v.play().catch(() => {}); else v.pause();
    });
  }, { threshold: 0.3 });
  videos.forEach(v => io.observe(v));
})();
