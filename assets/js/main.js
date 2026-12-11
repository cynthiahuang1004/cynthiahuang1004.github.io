(() => {
  const root = document.documentElement;

  // Theme toggle (follows the system until the visitor picks one).
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  // Mobile menu.
  const btn = document.getElementById('menu-btn');
  const links = document.getElementById('nav-links');
  btn?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    btn?.setAttribute('aria-expanded', 'false');
  }));

  // Project videos: play while on screen, pause when scrolled away.
  // Visitors who prefer reduced motion get controls instead of autoplay.
  const videos = [...document.querySelectorAll('.media video')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    videos.forEach(v => { v.controls = true; v.preload = 'metadata'; });
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.play().catch(() => { v.controls = true; }); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  videos.forEach(v => io.observe(v));
})();
