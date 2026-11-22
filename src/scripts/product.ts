const sectionLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-product-section-link]')];
const sections = [...document.querySelectorAll<HTMLElement>('[data-product-section]')];

function markSection(id: string) {
  sectionLinks.forEach(link => {
    if (link.dataset.productSectionLink === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function markHashSection() {
  const id = window.location.hash.slice(1);
  if (sectionLinks.some(link => link.dataset.productSectionLink === id)) markSection(id);
  else if (sectionLinks[0]?.dataset.productSectionLink) markSection(sectionLinks[0].dataset.productSectionLink);
}

sectionLinks.forEach(link => link.addEventListener('click', () => markSection(link.dataset.productSectionLink!)));
window.addEventListener('hashchange', markHashSection);
markHashSection();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) markSection(visible[0].target.id);
  }, { rootMargin: '-155px 0px -55% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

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
  const stage = document.querySelector<HTMLElement>('[data-gallery-stage]');
  if (stage) stage.dataset.galleryKind = button.dataset.galleryKind;
  thumbnails.forEach(thumb => {
    const active = thumb === button;
    thumb.setAttribute('aria-pressed', String(active));
    thumb.classList.toggle('is-active', active);
  });
  const label = button.dataset.galleryLabel ?? 'Product image changed';
  const caption = document.querySelector('[data-gallery-caption]');
  const status = document.querySelector('[data-gallery-status]');
  if (caption) caption.textContent = label;
  if (status) status.textContent = label;
}));
