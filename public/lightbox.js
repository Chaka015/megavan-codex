// Lightbox for gallery pictures: click to open, arrows to move, Esc to close.
(() => {
  let box, img, cap, list = [], i = 0;
  const make = () => {
    box = document.createElement('div'); box.className = 'lbox'; box.hidden = true;
    box.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n" aria-label="Next">›</button>';
    document.body.appendChild(box);
    img = box.querySelector('img'); cap = box.querySelector('figcaption');
    box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lb-x')) close(); });
    box.querySelector('.lb-p').onclick = () => show(i - 1);
    box.querySelector('.lb-n').onclick = () => show(i + 1);
  };
  const close = () => { box.hidden = true; document.body.style.overflow = ''; };
  const show = (n) => {
    i = (n + list.length) % list.length; const a = list[i];
    img.src = a.getAttribute('href'); img.alt = a.dataset.caption || '';
    cap.replaceChildren();
    const b = document.createElement('b'); b.textContent = a.dataset.caption || ''; cap.append(b);
    const m = document.createElement('span'); m.textContent = ' ' + (a.dataset.meta || ''); cap.append(m);
    if (a.dataset.articleUrl) { const l = document.createElement('a'); l.href = a.dataset.articleUrl; l.textContent = a.dataset.articleTitle; cap.append(' · ', l); }
    if (a.dataset.source) { const s = a.dataset.sourceUrl ? document.createElement('a') : document.createElement('span'); if (a.dataset.sourceUrl) s.href = a.dataset.sourceUrl; s.textContent = 'Source: ' + a.dataset.source; cap.append(' · ', s); }
    const o = document.createElement('a'); o.href = a.getAttribute('href'); o.target = '_blank'; o.textContent = 'Full size'; cap.append(' · ', o);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.lb'); if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); if (!box) make();
    list = [...document.querySelectorAll('a.lb')].filter((x) => x.closest('li')?.style.display !== 'none');
    box.hidden = false; document.body.style.overflow = 'hidden'; show(list.indexOf(a));
  });
  document.addEventListener('keydown', (e) => {
    if (!box || box.hidden) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
  });
})();
