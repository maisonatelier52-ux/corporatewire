const toc = document.getElementById('pldTocList');
const page = document.getElementById('pldPage');

if (toc && page) {
  const entries = Array.from(toc.querySelectorAll('a[href^="#"]'), (link) => ({
    link,
    item: link.closest('li'),
    section: document.getElementById(link.hash.slice(1)),
  })).filter(({ item, section }) => item && section);

  function updateActiveSection() {
    let active = entries[0];
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= 140) active = entry;
    }
    for (const entry of entries) {
      entry.item.classList.toggle('is-active', entry === active);
    }
  }

  function setTocOpen(open) {
    page.classList.toggle('pld-toc-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
  }

  const toggle = document.getElementById('pldTocToggle');
  toggle?.setAttribute('aria-controls', toc.id);
  setTocOpen(page.classList.contains('pld-toc-open'));
  toggle?.addEventListener('click', () => {
    setTocOpen(!page.classList.contains('pld-toc-open'));
  });

  for (const { link } of entries) {
    link.addEventListener('click', () => setTocOpen(false));
  }

  if (entries.length) {
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();
  }
}
