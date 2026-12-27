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

  // Links to other websites and to PDFs (such as the CV) open in a new tab. This covers every page, so links need no extra code.
  document.querySelectorAll('a[href]').forEach(a => {
    const external = /^https?:$/.test(a.protocol) && a.hostname !== location.hostname;
    if (external || /\.pdf$/i.test(a.pathname)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  // Homepage photographs: each appears once its file exists.
  const ready = (img, show) => {
    const go = () => { img.hidden = false; show(); };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go);
  };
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

  // Tabs. The address keeps the open tab, so links such as research.html#funding work.
  const tablist = document.querySelector('.tabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role=tab]')];
    const panelOf = tab => document.getElementById(tab.getAttribute('aria-controls'));
    const select = tab => tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      panelOf(t).hidden = !on;
    });
    const open = tab => {
      select(tab);
      history.replaceState(null, '', '#' + tab.id.replace('tab-', ''));
    };
    // Opens the tab holding the section named in the address.
    const fromHash = () => {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      const tab = target && tabs.find(t => panelOf(t).contains(target));
      if (!tab) return false;
      select(tab);
      target.scrollIntoView();
      return true;
    };
    tabs.forEach(t => {
      panelOf(t).setAttribute('role', 'tabpanel');
      panelOf(t).setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', () => open(t));
    });
    tablist.addEventListener('keydown', e => {
      const i = tabs.indexOf(e.target);
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      const tab = tabs[(to + tabs.length) % tabs.length];
      open(tab);
      tab.focus();
    });
    tablist.hidden = false;
    if (!fromHash()) select(tabs[0]);
    window.addEventListener('hashchange', fromHash);
  }

  // Publication filter. Opens on whichever button is marked aria-pressed="true" in the page.
  const bar = document.querySelector('.filters');
  if (bar) {
    const area = bar.closest('section');
    const show = b => {
      bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const t = b.dataset.type;
      const match = li => t === 'all' || (t === 'selected' ? 'selected' in li.dataset : li.dataset.type === t);
      area.querySelectorAll('.pubs>li').forEach(li => { li.hidden = !match(li); });
      area.querySelectorAll('.year').forEach(y => { y.hidden = !y.querySelector('.pubs>li:not([hidden])'); });
    };
    bar.hidden = false;
    show(bar.querySelector('[aria-pressed=true]'));
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) show(b);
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
