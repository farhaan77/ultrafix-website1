const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-product-tab]')];
const panels = [...document.querySelectorAll<HTMLElement>('[data-product-panel]')];
function activateTab(button: HTMLButtonElement, focus = false) {
  tabs.forEach(tab => { const selected = tab === button; tab.setAttribute('aria-selected', String(selected)); tab.tabIndex = selected ? 0 : -1; tab.classList.toggle('is-active', selected); });
  panels.forEach(panel => { panel.hidden = panel.dataset.productPanel !== button.dataset.productTab; });
  if (focus) button.focus();
  window.dispatchEvent(new Event('resize'));
}
tabs.forEach((button, index) => {
  button.addEventListener('click', () => activateTab(button));
  button.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[next], true);
  });
});

const thumbnails = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
const mainImage = document.querySelector<HTMLImageElement>('[data-gallery-main]');
thumbnails.forEach(button => button.addEventListener('click', () => {
  if (!mainImage || !button.dataset.gallerySrc) return;
  mainImage.removeAttribute('srcset');
  mainImage.removeAttribute('sizes');
  mainImage.src = button.dataset.gallerySrc;
  mainImage.alt = button.dataset.galleryAlt ?? '';
  mainImage.width = Number(button.dataset.galleryWidth);
  mainImage.height = Number(button.dataset.galleryHeight);
  thumbnails.forEach(thumb => { const active = thumb === button; thumb.setAttribute('aria-pressed', String(active)); thumb.classList.toggle('is-active', active); });
  const status = document.querySelector('[data-gallery-status]');
  if (status) status.textContent = button.getAttribute('aria-label') ?? 'Product image changed';
}));
