// Comportamenti comuni a tutte le pagine: menu mobile e comparsa delle sezioni allo scroll.

const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const nav = document.getElementById('site-nav');

// Gruppi del menu (Soluzione, Collabora, Azienda, Risorse): si aprono con un clic, uno alla volta.
const groups = [...document.querySelectorAll<HTMLElement>('[data-nav-group]')];
const groupButton = (g: HTMLElement) => g.querySelector<HTMLButtonElement>('.nav-group__btn')!;
const setGroup = (g: HTMLElement, open: boolean) => {
  g.classList.toggle('is-open', open);
  groupButton(g).setAttribute('aria-expanded', String(open));
};
const closeGroups = (except?: HTMLElement) => groups.forEach((g) => g !== except && setGroup(g, false));
groups.forEach((g) => {
  groupButton(g).addEventListener('click', () => {
    const open = !g.classList.contains('is-open');
    closeGroups(g);
    setGroup(g, open);
  });
});
document.addEventListener('click', (e) => {
  const target = e.target as Node;
  if (toggle?.contains(target) || groups.some((g) => g.contains(target))) return;
  closeGroups();
});

if (toggle && nav) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    // Su telefono si apre già il gruppo della pagina in cui ci si trova.
    if (open) groups.forEach((g) => setGroup(g, g.classList.contains('is-current')));
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openGroup = groups.find((g) => g.classList.contains('is-open'));
    if (openGroup && !nav.classList.contains('is-open')) {
      setGroup(openGroup, false);
      groupButton(openGroup).focus();
    } else if (nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

const revealed = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && revealed.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  revealed.forEach((el) => io.observe(el));
} else {
  revealed.forEach((el) => el.classList.add('is-visible'));
}
