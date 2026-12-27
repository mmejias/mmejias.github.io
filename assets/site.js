// Small enhancements. Every page reads fully without this file.
{
  // Contact links: the address is set once, in contact.js.
  if (CONTACT_EMAIL) {
    document.querySelectorAll('[data-mail]').forEach(a => {
      const subject = a.dataset.mail;
      a.href = 'mailto:' + CONTACT_EMAIL + (subject ? '?subject=' + encodeURIComponent(subject) : '');
      if (a.hasAttribute('data-show')) a.textContent = CONTACT_EMAIL;
    });
  }

  // Homepage portrait and photographs: each appears once its file exists.
  const ready = (img, show) => {
    const go = () => { img.hidden = false; show(); };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go);
  };
  const portrait = document.querySelector('.portrait');
  if (portrait) ready(portrait, () => { document.querySelector('.hero .fig').hidden = true; });

  const practice = document.querySelector('.practice');
  if (practice) {
    const gal = practice.querySelector('.gal');
    practice.querySelectorAll('img').forEach(img => ready(img, () => {
      practice.classList.add('photos');
      practice.querySelector('.gal-btns').hidden = false;
      gal.tabIndex = 0;
    }));
    practice.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
      gal.scrollBy({ left: b.dataset.step * (gal.firstElementChild.offsetWidth + 24) });
    }));
  }

  // Download button: appears once assets/cv.pdf exists.
  const cv = document.querySelector('[data-cv]');
  if (cv && location.protocol !== 'file:') {
    fetch(cv.href, { method: 'HEAD' }).then(r => {
      if (r.ok && /pdf/.test(r.headers.get('content-type') || '')) cv.hidden = false;
    }).catch(() => {});
  }

  // Publication filter
  const bar = document.querySelector('.filters');
  if (bar) {
    bar.hidden = false;
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const t = b.dataset.type;
      document.querySelectorAll('.pubs>li').forEach(li => { li.hidden = t !== 'all' && li.dataset.type !== t; });
      document.querySelectorAll('.year').forEach(y => { y.hidden = !y.querySelector('.pubs>li:not([hidden])'); });
    });
  }

  // Copy a biography
  document.querySelectorAll('[data-copy]').forEach(b => {
    b.hidden = false;
    const label = b.textContent;
    b.addEventListener('click', async () => {
      const text = [...document.getElementById(b.dataset.copy).querySelectorAll('p')].map(p => p.textContent).join('\n\n');
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
      catch { b.textContent = 'Select the text to copy it'; }
      setTimeout(() => { b.textContent = label; }, 2500);
    });
  });
}
