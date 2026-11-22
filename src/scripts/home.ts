import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const header = document.querySelector<HTMLElement>('[data-header]');
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const productMenu = document.querySelector<HTMLDetailsElement>('.nav-products');
function closeMenu() {
  if (header) header.dataset.menuOpen = 'false';
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  if (productMenu) productMenu.open = false;
}
menuToggle?.addEventListener('click', () => {
  const open = header?.dataset.menuOpen !== 'true';
  if (header) header.dataset.menuOpen = String(open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if (!open && productMenu) productMenu.open = false;
});
document.querySelectorAll<HTMLAnchorElement>('.primary-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => { if (event.target instanceof Node && !header?.contains(event.target)) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (header?.dataset.menuOpen === 'true') { closeMenu(); menuToggle?.focus(); }
  else if (productMenu?.open) { productMenu.open = false; productMenu.querySelector('summary')?.focus(); }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

const searchDialog = document.querySelector<HTMLDialogElement>('#search-dialog');
const searchInput = document.querySelector<HTMLInputElement>('#product-search');
const searchResults = [...document.querySelectorAll<HTMLAnchorElement>('[data-search-result]')];
let searchTrigger: HTMLElement | null = null;
function filterSearch() {
  const query = searchInput?.value.trim().toLowerCase() ?? '';
  const words = query.split(/\s+/).filter(Boolean);
  let count = 0;
  searchResults.forEach(result => { result.hidden = !words.every(word => result.dataset.searchText?.includes(word)); if (!result.hidden) count++; });
  const status = document.querySelector('[data-search-status]');
  if (status) status.textContent = query ? `${count} ${count === 1 ? 'product' : 'products'} found` : `Explore all ${searchResults.length} products`;
  const noResults = document.querySelector<HTMLElement>('[data-no-results]');
  if (noResults) noResults.hidden = count !== 0;
}
document.querySelectorAll<HTMLElement>('[data-open-search]').forEach(button => button.addEventListener('click', () => {
  if (!searchDialog) return;
  searchTrigger = button;
  closeMenu();
  if (searchInput) searchInput.value = '';
  filterSearch();
  searchDialog.showModal();
  document.body.classList.add('has-modal');
  searchInput?.focus();
}));
searchInput?.addEventListener('input', filterSearch);
searchDialog?.querySelector('[data-close-dialog]')?.addEventListener('click', () => searchDialog.close());
searchDialog?.addEventListener('close', () => { document.body.classList.remove('has-modal'); searchTrigger?.focus({ preventScroll: true }); });
searchDialog?.addEventListener('click', event => {
  if (event.target !== searchDialog) return;
  const rect = searchDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) searchDialog.close();
});

gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const compact = window.matchMedia('(max-width: 760px)').matches;
  const hero = document.querySelectorAll('[data-hero-animate]');
  const heroMedia = document.querySelectorAll('[data-hero-media]');
  // The product display enters as one unit, preserving the bag arrangement.
  const entrance = gsap.timeline({ defaults: { ease: 'power2.out', clearProps: 'opacity,transform' } });
  if (hero.length) entrance.from(hero, { y: compact ? 8 : 12, opacity: 0, duration: .5, stagger: .055 }, 0);
  if (heroMedia.length) entrance.from(heroMedia, { y: compact ? 10 : 16, opacity: .45, duration: .7 }, .1);

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
    const group = element.parentElement;
    const order = group?.hasAttribute('data-reveal-group')
      ? [...group.children].filter(child => child.hasAttribute('data-reveal')).indexOf(element)
      : Number(element.style.getPropertyValue('--reveal-order') || 0);
    gsap.from(element, {
      y: compact ? 10 : 16, opacity: 0, duration: .5, ease: 'power2.out', clearProps: 'opacity,transform',
      // Small-screen cards enter independently instead of waiting for their row.
      delay: compact ? 0 : Math.min(Math.max(order, 0), 3) * .06,
      scrollTrigger: { trigger: element, start: 'top 92%', once: true },
    });
  });
});
