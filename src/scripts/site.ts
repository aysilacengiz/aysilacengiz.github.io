// Client-side behaviour shared by every page. Everything here is progressive
// enhancement: the site reads fine with JavaScript disabled.

const WIDE = window.matchMedia('(min-width: 1260px)');

/* ---------- theme toggle ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
});

/* ---------- copy helper ---------- */
const COPY_ICON =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

async function copyText(text: string, button: HTMLElement, label = 'Copy') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  button.dataset.copied = 'true';
  button.innerHTML = `${COPY_ICON}<span>Copied</span>`;
  setTimeout(() => {
    button.dataset.copied = 'false';
    button.innerHTML = `${COPY_ICON}<span>${label}</span>`;
  }, 1600);
}

/* ---------- code blocks: language label + copy button ---------- */
document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
  if (pre.closest('.code-block')) return;
  const lang = pre.dataset.language && pre.dataset.language !== 'plaintext' ? pre.dataset.language : pre.dataset.label ?? 'code';
  const label = pre.dataset.copyLabel ?? 'Copy';
  const wrap = document.createElement('div');
  wrap.className = 'code-block';
  const bar = document.createElement('div');
  bar.className = 'code-block__bar';
  const name = document.createElement('span');
  name.textContent = lang;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.setAttribute('aria-label', `${label} to clipboard`);
  btn.innerHTML = `${COPY_ICON}<span>${label}</span>`;
  btn.addEventListener('click', () => copyText(pre.querySelector('code')?.innerText ?? pre.innerText, btn, label));
  bar.append(name, btn);
  pre.replaceWith(wrap);
  wrap.append(bar, pre);
});

/* ---------- sidenotes ----------
   Wide: the note sits in the margin; clicking the number flashes it.
   Narrow: clicking the number expands the note inline (tap again to close). */
document.querySelectorAll<HTMLAnchorElement>('a.footnote-ref').forEach((ref) => {
  const note = document.getElementById(ref.getAttribute('aria-controls') ?? '');
  if (!note) return;
  ref.setAttribute('aria-expanded', 'false');
  ref.addEventListener('click', (e) => {
    e.preventDefault();
    if (WIDE.matches) {
      note.classList.add('is-flash');
      setTimeout(() => note.classList.remove('is-flash'), 1200);
      return;
    }
    const open = note.classList.toggle('is-open');
    ref.setAttribute('aria-expanded', String(open));
  });
});

/* ---------- table of contents scroll-spy ---------- */
const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.note__toc .toc a'));
if (tocLinks.length) {
  const targets = tocLinks
    .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
    .filter((el): el is HTMLElement => !!el);

  const setActive = () => {
    const y = window.scrollY + 120;
    const visible = targets.filter((t) => t.offsetParent !== null);
    let current = visible[0];
    for (const t of visible) if (t.offsetTop <= y) current = t;
    tocLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${current?.id}`));
  };
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setActive();
        ticking = false;
      });
    },
    { passive: true },
  );
  setActive();
}

/* ---------- close the mobile TOC after picking a section ---------- */
document.querySelectorAll<HTMLDetailsElement>('.toc-mobile').forEach((d) => {
  d.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) d.open = false;
  });
});
