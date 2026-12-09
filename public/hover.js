// Hover cards for wiki links: title, type, status and summary.
(() => {
  const card = document.getElementById('hovercard');
  if (!card) return;
  let data = null, timer = null;
  const load = () => data || (data = fetch('/previews.json').then((r) => r.json()));
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  document.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a.wl[data-slug]');
    if (!a) return;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const p = (await load())[a.dataset.slug];
      if (!p) return;
      card.innerHTML = `<b>${esc(p.t)}</b><span class="dim">${esc(p.k)} · ${esc(p.c)}</span>${p.s ? `<p>${esc(p.s)}</p>` : ''}`;
      const r = a.getBoundingClientRect();
      card.style.left = Math.min(window.scrollX + r.left, window.scrollX + innerWidth - 340) + 'px';
      card.style.top = window.scrollY + r.bottom + 6 + 'px';
      card.hidden = false;
    }, 250);
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a.wl[data-slug]')) { clearTimeout(timer); card.hidden = true; }
  });
})();
