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

document.querySelectorAll<HTMLElement>('[data-product-carousel]').forEach(carousel => {
  const track = carousel.querySelector<HTMLElement>('[data-carousel-track]')!;
  const slides = [...carousel.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const previous = carousel.querySelector<HTMLButtonElement>('[data-carousel-previous]')!;
  const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]')!;
  const status = carousel.querySelector('[data-gallery-status]')!;
  const count = carousel.querySelector('[data-carousel-count]')!;
  const stage = carousel.querySelector<HTMLElement>('[data-gallery-stage]')!;
  let current = 0;
  let settleTimer: number | undefined;

  function markCurrent(index: number) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    slides.forEach((slide, position) => slide.setAttribute('aria-hidden', String(position !== current)));
    const label = slides[current].dataset.galleryLabel!;
    count.textContent = `${current + 1} / ${slides.length}`;
    status.textContent = `${current + 1} of ${slides.length}: ${label}`;
    stage.dataset.galleryKind = slides[current].dataset.galleryKind;
  }

  function goTo(index: number, behavior: ScrollBehavior = 'smooth') {
    window.clearTimeout(settleTimer);
    markCurrent(index);
    track.scrollTo({ left: current * track.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : behavior });
  }
  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      goTo(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  // Native horizontal scrolling handles touch swipes without blocking vertical page scrolling.
  track.addEventListener('scroll', () => {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      if (track.clientWidth > 0) markCurrent(Math.round(track.scrollLeft / track.clientWidth));
    }, 120);
  }, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => goTo(current, 'instant')).observe(track);
  }
  markCurrent(0);
});
