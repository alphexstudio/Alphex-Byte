
/* Alphex Byte: shared code (article list helpers, search, theme, menu). */

const ICONS = {
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  watch:'<rect x="6" y="6" width="12" height="12" rx="4"/><path d="m9 6 1-4h4l1 4M9 18l1 4h4l1-4"/>',
  audio:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  spark:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18"/>',
  doc:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'
};

const DEFAULT_ICON = {
  AI:'spark',
  Gadgets:'phone',
  Tech:'globe',
  Articles:'doc'
};

const slugify = s =>
  String(s)
    .toLowerCase()
    .replace(/&/g,' and ')
    .replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'')
    .slice(0,80);

/* ARTICLES comes from articles.js */

/* Sort newest dates first.
   For articles published on the same date,
   lower trending numbers appear first. */

const POSTS = [...ARTICLES]
  .sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);

    if (dateCompare !== 0) {
      return dateCompare;
    }

    return (a.trending || 999) - (b.trending || 999);
  })
  .map((a, id) => ({
    ...a,
    id,
    slug: a.slug || slugify(a.title),
    cat: DEFAULT_ICON[a.category] ? a.category : 'Tech'
  }));

const $ = s => document.querySelector(s);

const esc = s =>
  String(s ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[c]));

const day = p =>
  new Date(p.date + 'T00:00:00').toLocaleDateString('en-IN', {
    day:'numeric',
    month:'short',
    year:'numeric'
  });

const meta = (p, extra) =>
  esc(`${p.author || 'Alphex Byte'} · ${day(p)}${extra ? ' · ' + extra : ''}`);

const link = p =>
  'article.html?slug=' + encodeURIComponent(p.slug);

const art = (p, alt = '') =>
  `<span class="art"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[DEFAULT_ICON[p.cat]]}</svg>${p.image ? `<img src="${esc(p.image)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</span>`;

const card = p =>
  `<a class="post card" href="${link(p)}">${art(p)}<span class="body"><span class="tag">${p.cat}</span><h3>${esc(p.title)}</h3><span class="meta">${meta(p)}</span></span></a>`;


/* Search */

const search = $('#search');
const q = $('#q');
const results = $('#results');

let sel = 0;

function renderResults() {
  const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);

  const hits = POSTS.filter(p =>
    words.every(w =>
      `${p.cat} ${p.title} ${p.summary}`.toLowerCase().includes(w)
    )
  ).slice(0, words.length ? 20 : 5);

  sel = 0;

  results.innerHTML = hits.map((p, i) =>
    `<a class="result${i ? '' : ' on'}" href="${link(p)}">${art(p)}<span><h3>${esc(p.title)}</h3><span class="meta">${p.cat}</span></span></a>`
  ).join('') || `<p class="empty">No stories match “${esc(q.value)}”.</p>`;
}

function openSearch() {
  if (!search.open) {
    search.showModal();
    q.value = '';
    renderResults();
    q.focus();
  }
}

$('#openSearch').onclick = openSearch;

q.oninput = renderResults;

q.onkeydown = e => {
  const items = [...results.querySelectorAll('.result')];

  if (!items.length) return;

  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();

    sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;

    items.forEach((el, i) => el.classList.toggle('on', i === sel));

    items[sel].scrollIntoView({ block:'nearest' });
  }

  if (e.key === 'Enter') {
    e.preventDefault();
    items[sel].click();
  }
};

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
  } else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    openSearch();
  }
});

document.addEventListener('click', e => {
  if (e.target.closest('[data-close]') || e.target.tagName === 'DIALOG') {
    e.target.closest('dialog').close();
  }

  if (!e.target.closest('#menu')) {
    setMenu(false);
  }
});


/* Theme, menu, year */

$('#theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark'
    ? 'light'
    : 'dark';

  document.documentElement.dataset.theme = next;

  try {
    localStorage.setItem('ab-theme', next);
  } catch (e) {}
};

function setMenu(open) {
  $('#nav').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', open);
}

$('#menu').onclick = () =>
  setMenu(!$('#nav').classList.contains('open'));

$('#year').textContent = new Date().getFullYear();
