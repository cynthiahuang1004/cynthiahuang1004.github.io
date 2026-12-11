(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- year ---------- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
  $('#theme-toggle')?.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- nav: scrolled state, mobile menu, active link ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  const menuBtn = $('#menu-btn'), links = $('#nav-links');
  menuBtn?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#nav-links a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  const navMap = new Map($$('#nav-links a').map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navMap.forEach(a => a.classList.remove('active'));
          navMap.get(e.target.id)?.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

    /* reveal on scroll */
    const targets = $$('.focus, .tl-item, .feature, .project, .skill-group, .edu, .pubs');
    const rev = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(t => { t.classList.add('reveal'); rev.observe(t); });
    // Safety net: never leave content hidden if the observer doesn't fire.
    window.addEventListener('load', () => setTimeout(() => targets.forEach(t => t.classList.add('in')), 2500));
  }

  /* ---------- project filters ---------- */
  const filters = $$('.filter');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach(b => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('.project').forEach(p => {
      p.hidden = !(f === 'all' || p.dataset.tags.split(' ').includes(f));
      if (!p.hidden) p.classList.add('in');
    });
  }));

  /* ---------- modal ---------- */
  const modal = $('#modal');
  const mTitle = $('#modal-title'), mMeta = $('#modal-meta'), mContent = $('#modal-content');
  let lastFocus = null;

  const openModal = ({ title, meta, node }) => {
    lastFocus = document.activeElement;
    mTitle.textContent = title || '';
    mMeta.textContent = meta || '';
    mMeta.hidden = !meta;
    mContent.replaceChildren(node);
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    $('.modal-inner', modal).scrollTop = 0;
    modal.scrollTop = 0;
  };
  const closeModal = () => {
    $$('video', mContent).forEach(v => v.pause());
    if (modal.open) modal.close ? modal.close() : modal.removeAttribute('open');
  };
  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    $$('video', mContent).forEach(v => v.pause());
    lastFocus?.focus?.();
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) closeModal();
  });

  $$('.project').forEach(card => {
    $('.project-open', card).addEventListener('click', () => {
      const detail = $('.project-detail', card).cloneNode(true);
      detail.hidden = false;
      openModal({
        title: $('h3', card).textContent,
        meta: $('.project-meta', card).textContent,
        node: detail,
      });
    });
  });

  $$('[data-lightbox]').forEach(btn => btn.addEventListener('click', () => {
    const wrap = document.createElement('div');
    const img = new Image();
    img.src = btn.dataset.lightbox; img.alt = btn.dataset.caption || ''; img.className = 'lightbox-img';
    const cap = document.createElement('p'); cap.className = 'lightbox-cap'; cap.textContent = btn.dataset.caption || '';
    wrap.append(img, cap);
    openModal({ title: btn.textContent.trim(), meta: btn.closest('.feature')?.querySelector('h3')?.textContent, node: wrap });
  }));

  /* ---------- copy email ---------- */
  const toast = $('#toast');
  const showToast = msg => { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); };
  $('#copy-email')?.addEventListener('click', async e => {
    const email = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(email); showToast('Email copied'); }
    catch { showToast(email); }
  });
})();
