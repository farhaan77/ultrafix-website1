const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-product-filter]')];
const cards = [...document.querySelectorAll<HTMLElement>('[data-product-card]')];
function selectCategory(category: string) {
  if (!filters.some(button => button.dataset.productFilter === category)) category = 'all';
  let count = 0;
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; if (!card.hidden) count++; });
  filters.forEach(button => { const active = button.dataset.productFilter === category; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
  const status = document.querySelector('[data-product-count]');
  if (status) status.textContent = `${count} ${count === 1 ? 'product' : 'products'} shown`;
  window.dispatchEvent(new Event('resize'));
}
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.productFilter ?? 'all';
  selectCategory(category);
  history.replaceState(null, '', category === 'all' ? '/products/#product-range' : `/products/?category=${category}#product-range`);
}));
function applyLocation() {
  const legacyCategory = window.location.hash.slice(1);
  const category = new URLSearchParams(window.location.search).get('category') || legacyCategory;
  selectCategory(category);
  if (filters.some(button => button.dataset.productFilter === legacyCategory)) {
    history.replaceState(null, '', `/products/?category=${category}#product-range`);
    document.getElementById('product-range')?.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', applyLocation);
window.addEventListener('popstate', applyLocation);
applyLocation();
