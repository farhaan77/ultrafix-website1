import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Window } from 'happy-dom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist', 'client');
const expectedSiteUrl = (process.env.PUBLIC_SITE_URL?.trim() || process.env.RENDER_EXTERNAL_URL?.trim() || '').replace(/\/$/, '');
const slugs = ['block-jointer', 'ready-mix-plaster', 't-01-tile-adhesive', 't-02-tile-adhesive', 't-03-stone-tile-adhesive'];
const routes = ['/', '/products/', ...slugs.map(slug => `/products/${slug}/`), '/about/', '/contact/', '/404.html'];
const routeFile = route => path.join(dist, route.endsWith('.html') ? route : `${route}index.html`);
const tick = () => new Promise(resolve => setImmediate(resolve));

function page(route, { scripts = true, beforeScripts } = {}) {
  const url = new URL(route, 'http://ultrafix.test');
  const window = new Window({ url: url.href, width: 390, height: 844, settings: {
    enableJavaScriptEvaluation: false, disableJavaScriptFileLoading: true,
    enableCSSFileLoading: false, enableImageFileLoading: false,
    navigation: { disableMainFrameNavigation: true },
  } });
  const errors = [];
  window.addEventListener('error', event => errors.push(event.message));
  window.document.write(readFileSync(routeFile(url.pathname), 'utf8'));
  beforeScripts?.(window);
  if (scripts) for (const script of window.document.querySelectorAll('script')) {
    if (script.type === 'application/ld+json') continue;
    const source = script.getAttribute('src');
    // Evaluate only this project's trusted production code; no network or browser automation.
    const code = source ? readFileSync(path.join(dist, new URL(source, url).pathname), 'utf8') : script.textContent;
    // Production module scripts have separate lexical scopes in a browser.
    if (code.trim()) window.eval(`(() => {\n${code}\n})();`);
  }
  return { window, document: window.document, errors, close: () => window.happyDOM.close() };
}

test('all pages have complete metadata, valid links and optimized local assets', async () => {
  const loaded = new Map(routes.map(route => [route, page(route, { scripts: false })]));
  const titles = new Set();
  try {
    for (const [route, { document }] of loaded) {
      assert.doesNotMatch(document.documentElement.outerHTML, /repair/i, `${route}: construction-focused wording throughout the page and metadata`);
      assert.match(document.querySelector('.footer-bottom').textContent, /© \d{4} UltraFix™\. All Rights Reserved\./);
      assert.doesNotMatch(document.body.textContent, /\b(?:UltraFix|ULTRAFIX)(?!™)/, `${route}: brand mentions include the trademark`);
      assert.doesNotMatch(document.body.textContent, /™™/, `${route}: trademark is not duplicated`);
      const attribution = document.querySelector('.footer-brand');
      assert.equal(attribution.textContent, 'A Brand of Skylark Associates.');
      assert.equal(attribution.tagName, 'SPAN');
      assert.equal(attribution.childElementCount, 0);
      const favicon = document.querySelector('link[rel="icon"]');
      assert.equal(favicon.getAttribute('type'), 'image/svg+xml');
      assert.ok(existsSync(path.join(dist, new URL(favicon.href).pathname)));
      assert.equal(document.querySelectorAll('h1').length, 1, `${route}: one main heading`);
      assert.equal(document.documentElement.lang, 'en');
      assert.ok(document.title.includes('UltraFix™'));
      assert.ok(!titles.has(document.title), `${route}: unique title`);
      titles.add(document.title);
      assert.ok(document.querySelector('meta[name="description"]').content.length > 35);
      assert.equal(document.querySelector('meta[name="robots"]').content, 'noindex, nofollow');
      assert.ok(document.querySelector('meta[property="og:title"]'));
      if (expectedSiteUrl) {
        if (route === '/404.html') assert.equal(document.querySelector('link[rel="canonical"]'), null);
        else assert.equal(document.querySelector('link[rel="canonical"]').href, new URL(route, `${expectedSiteUrl}/`).href);
        const socialImage = new URL(document.querySelector('meta[property="og:image"]').content);
        assert.equal(socialImage.origin, new URL(expectedSiteUrl).origin);
        assert.ok(existsSync(path.join(dist, socialImage.pathname)), `${route}: hosted social image exists`);
      }
      for (const schema of document.querySelectorAll('script[type="application/ld+json"]')) assert.ok(JSON.parse(schema.textContent));
      const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
      assert.equal(ids.length, new Set(ids).size, `${route}: no duplicate IDs`);
      for (const anchor of document.querySelectorAll('a[href]')) {
        const url = new URL(anchor.getAttribute('href'), `http://ultrafix.test${route}`);
        if (url.origin !== 'http://ultrafix.test') continue;
        const target = loaded.get(url.pathname)?.document;
        assert.ok(target, `${route}: linked route ${url.pathname} exists`);
        if (url.hash) assert.ok(target.getElementById(url.hash.slice(1)), `${route}: anchor ${url.href} exists`);
      }
      for (const image of document.querySelectorAll('img')) {
        assert.ok(image.hasAttribute('alt'), `${route}: image alternative text`);
        assert.ok(image.width > 0 && image.height > 0, `${route}: reserved image dimensions`);
        assert.ok(existsSync(path.join(dist, new URL(image.src).pathname)), `${route}: image source exists`);
        for (const item of (image.getAttribute('srcset') ?? '').split(',').filter(Boolean)) assert.ok(existsSync(path.join(dist, new URL(item.trim().split(/\s+/)[0], 'http://ultrafix.test').pathname)));
      }
      for (const preload of document.querySelectorAll('link[rel="preload"]')) assert.ok(existsSync(path.join(dist, new URL(preload.href).pathname)));
    }
    assert.equal(loaded.get('/').document.querySelectorAll('.product-card').length, 3);
    for (const card of loaded.get('/').document.querySelectorAll('.product-card')) {
      for (const anchor of card.querySelectorAll('a')) {
        const url = new URL(anchor.href);
        assert.equal(url.pathname, '/products/');
        assert.equal(url.hash, '#product-range');
        assert.equal(url.searchParams.get('category'), card.id);
      }
    }
    assert.equal(loaded.get('/products/').document.querySelector('.catalogue-categories'), null);
    assert.equal(loaded.get('/').document.querySelectorAll('.benefit').length, 4);
    assert.equal(loaded.get('/').document.querySelector('#hero-title').textContent.replace(/\s+/g, ' ').trim(), 'HIGH-PERFORMANCE CONSTRUCTION SOLUTIONS');
    assert.equal(loaded.get('/').document.querySelectorAll('.hero-visual .hero-image').length, 1);
    assert.match(loaded.get('/').document.querySelector('.hero-image').getAttribute('src'), /hero-all-products-dark/);
    assert.equal(loaded.get('/').document.querySelector('.hero-products'), null);
    assert.equal(loaded.get('/').document.querySelector('.hero-stage-base'), null);
    assert.equal(loaded.get('/').document.querySelector('.hero-geometric'), null);
    assert.equal(loaded.get('/').document.querySelector('.hero-product-plinth'), null);
    const contact = loaded.get('/contact/').document;
    const configuredPhones = process.env.PUBLIC_BUSINESS_PHONE?.split('|').map(phone => phone.trim()).filter(Boolean);
    const phones = configuredPhones?.length ? configuredPhones : ['+91 9969929292', '+91 9096786786'];
    const phoneLinks = [...contact.querySelectorAll('.contact-page-phone-links a')];
    assert.deepEqual(phoneLinks.map(link => link.textContent), phones);
    assert.deepEqual(phoneLinks.map(link => link.getAttribute('href')), phones.map(phone => `tel:${phone.replace(/[^\d+]/g, '')}`));
    const contactMain = contact.querySelector('.contact-page-main');
    const enquiryForm = contactMain.querySelector('#contact-enquiry');
    const web3FormsEndpoint = 'https://api.web3forms.com/submit';
    const overriddenEndpoint = process.env.PUBLIC_ENQUIRY_ENDPOINT?.trim();
    const expectedEndpoint = process.env.PUBLIC_ENQUIRY_PREVIEW === 'true'
      ? '' : overriddenEndpoint ? new URL(overriddenEndpoint).href.replace(/\/$/, '') : web3FormsEndpoint;
    assert.equal(enquiryForm.getAttribute('action') ?? '', expectedEndpoint);
    const accessKey = enquiryForm.dataset.web3formsAccessKey;
    if (expectedEndpoint === web3FormsEndpoint) {
      const overriddenKey = process.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
      if (overriddenKey) assert.equal(accessKey, overriddenKey);
      else assert.match(accessKey, /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i);
    } else {
      assert.equal(accessKey, undefined);
    }
    assert.ok(contactMain.querySelector('.contact-page-support'));
    const email = process.env.PUBLIC_BUSINESS_EMAIL?.trim() || 'ultrafixsonline@gmail.com';
    const emailSection = phoneLinks[0].closest('.contact-page-detail').nextElementSibling;
    assert.equal(emailSection.querySelector('h3').textContent, 'Email Us');
    const emailLink = emailSection.querySelector('a');
    assert.equal(emailLink.textContent, email);
    assert.equal(emailLink.getAttribute('href'), `mailto:${email}`);
    assert.equal(contact.querySelector('main iframe'), null);
    assert.doesNotMatch(contact.querySelector('main').textContent, /Visit Us|Open in Google Maps|Survey No 242/i);
    const robot = readFileSync(path.join(dist, 'robots.txt'), 'utf8');
    assert.match(robot, /Disallow: \//);
    const sitemap = readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
    assert.equal([...sitemap.matchAll(/<loc>/g)].length, 9);
    assert.ok(!sitemap.includes('404'));
    if (expectedSiteUrl) {
      assert.ok(!sitemap.includes('127.0.0.1'));
      for (const match of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) assert.ok(match[1].startsWith(`${expectedSiteUrl}/`));
    }
    assert.ok(readdirSync(path.join(dist, '_astro')).some(file => file.endsWith('.webp')));
  } finally { for (const item of loaded.values()) await item.close(); }
});

test('footer corrects a cached year and rolls over at New Year without reloading', async () => {
  let advanceClock;
  let setClock;
  const p = page('/about/', { beforeScripts: w => {
    const NativeDate = w.Date;
    let now = new NativeDate(2030, 11, 31, 23, 59, 59, 900).getTime();
    w.Date = class extends NativeDate {
      constructor(...args) { if (args.length) super(...args); else super(now); }
      static now() { return now; }
    };
    const timers = new Map();
    let nextTimer = 1;
    w.setTimeout = (callback, delay = 0, ...args) => {
      const id = nextTimer++;
      timers.set(id, { at: now + Number(delay), callback, args });
      return id;
    };
    w.clearTimeout = id => { timers.delete(id); };
    advanceClock = milliseconds => {
      now += milliseconds;
      for (const [id, timer] of [...timers]) {
        if (timer.at <= now) { timers.delete(id); timer.callback(...timer.args); }
      }
    };
    setClock = timestamp => { now = timestamp; };
    w.document.querySelector('[data-current-year]').textContent = '1999';
  } });
  try {
    const year = p.document.querySelector('[data-current-year]');
    assert.equal(year.textContent, '2030', 'Cached markup is corrected on load');
    advanceClock(200);
    assert.equal(year.textContent, '2031', 'An open page updates at the year boundary');
    setClock(new Date(2032, 0, 2).getTime());
    p.window.dispatchEvent(new p.window.Event('focus'));
    assert.equal(year.textContent, '2032', 'Returning to a suspended page refreshes the year');
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('mobile navigation and search work across the site', async () => {
  const p = page('/about/');
  try {
    const { document: d, window: w } = p;
    const menu = d.querySelector('[data-menu-toggle]');
    menu.click();
    assert.equal(menu.getAttribute('aria-expanded'), 'true');
    d.querySelector('.primary-nav a[href="/contact/"]').click();
    assert.equal(menu.getAttribute('aria-expanded'), 'false');
    menu.click();
    d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(menu.getAttribute('aria-expanded'), 'false');
    assert.equal(d.activeElement, menu);
    assert.ok(d.querySelector('.primary-nav a[href="/about/"]').classList.contains('is-current'));
    d.querySelector('[data-open-search]').click();
    const input = d.querySelector('#product-search');
    assert.equal(d.querySelector('#search-dialog').open, true);
    assert.equal(d.activeElement, input);
    for (const [query, count] of [['plaster', 1], ['no-such-product', 0], ['tile adhesive', 3]]) {
      input.value = query;
      input.dispatchEvent(new w.Event('input', { bubbles: true }));
      assert.equal(d.querySelectorAll('[data-search-result]:not([hidden])').length, count);
    }
    assert.ok(d.querySelector('[data-search-result]:not([hidden])').href.includes('/products/t-01-tile-adhesive/'));
    d.querySelector('[data-close-dialog]').click();
    assert.equal(d.body.classList.contains('has-modal'), false);
    assert.equal(d.activeElement, d.querySelector('[data-open-search]'));
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('catalogue filters products and accepts category links', async () => {
  const p = page('/products/?category=tile-stone-adhesives#product-range');
  try {
    const d = p.document;
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 3);
    d.querySelector('[data-product-filter="block-jointer"]').click();
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 1);
    assert.match(d.querySelector('[data-product-count]').textContent, /1 product shown/);
    assert.equal(d.querySelector('[data-product-filter="block-jointer"]').getAttribute('aria-pressed'), 'true');
    d.querySelector('[data-product-filter="all"]').click();
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 5);
    d.querySelector('[data-product-filter="ready-mix-plaster"]').click();
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 1);
    p.window.history.replaceState(null, '', '/products/#product-range');
    p.window.dispatchEvent(new p.window.HashChangeEvent('hashchange'));
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 5);
    p.window.history.replaceState(null, '', '/products/?category=tile-stone-adhesives#product-range');
    p.window.dispatchEvent(new p.window.PopStateEvent('popstate'));
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 3);
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('every product has a working gallery, section navigation and enquiry context', async () => {
  const applicationImages = new Set();
  const approvedImages = {
    'block-jointer': ['13-block-jointer-application', '14-aac-block-masonry-progress', '15-finished-aac-block-wall'],
    'ready-mix-plaster': ['10-plaster-wall-application', '11-plaster-smooth-wall-finish', '12-plaster-finished-exterior'],
    't-01-tile-adhesive': ['07-t01-adhesive-combing', '08-t01-ceramic-tile-placement', '09-t01-finished-ceramic-floor'],
    't-02-tile-adhesive': ['04-t02-adhesive-combing', '05-t02-floor-tile-placement', '06-t02-wall-tile-installation'],
    't-03-stone-tile-adhesive': ['01-stone-adhesive-application', '02-stone-tile-placement', '03-finished-stone-floor'],
  };
  const benefits = {
    'block-jointer': ['High Bond Strength', 'Easy Application', 'Uniform Jointing', 'Crack Resistance', 'Reduced Wastage', 'Durable Finish'],
    'ready-mix-plaster': ['Smooth Finish', 'Strong Adhesion', 'Easy Application', 'Crack Resistance', 'Consistent Quality', 'Durable Finish'],
    't-01-tile-adhesive': ['Strong Adhesion', 'Easy Application', 'Wall & Floor Use', 'Slip Resistance', 'Good Coverage', 'Long Lasting'],
    't-02-tile-adhesive': ['High Bond Strength', 'Non-Skid Formula', 'Good Coverage', 'Wall & Floor Use', 'Easy Trowelling', 'Durable Performance'],
    't-03-stone-tile-adhesive': ['Heavy Duty Bonding', 'For Stones & Tiles', 'Good Coverage', 'Wall & Floor Use', 'Efficient', 'Long Lasting'],
  };
  for (const slug of slugs) {
    const p = page(`/products/${slug}/`);
    try {
      const { document: d, window: w } = p;
      assert.deepEqual([...d.querySelectorAll('.detail-benefit-cards h3')].map(item => item.textContent), benefits[slug]);
      assert.equal(d.querySelectorAll('.detail-benefit-circle svg').length, 6);
      assert.equal(d.querySelector('.detail-benefits-table'), null);
      assert.equal(d.querySelector('.detail-highlights'), null);
      assert.ok(d.querySelector('[data-product-section-link="benefits"]'));
      assert.equal(d.querySelector('#packaging-title').textContent, 'Packaging');
      d.querySelector('[data-open-brochure]').click();
      const brochureDialog = d.querySelector('#brochure-dialog');
      assert.equal(brochureDialog.open, true);
      assert.ok(brochureDialog.querySelector('input[name="name"][required]'));
      assert.ok(brochureDialog.querySelector('input[name="phone"][type="tel"][required]'));
      const brochureConsent = brochureDialog.querySelector('input[name="marketingConsent"]');
      assert.equal(brochureConsent.required, true);
      assert.equal(brochureConsent.checked, false);
      brochureDialog.querySelector('[data-close-brochure]').click();
      assert.equal(brochureDialog.open, false);
      assert.deepEqual([...d.querySelectorAll('.detail-pack-facts dt')].map(item => item.textContent), ['Pack size', 'Shelf life']);
      const masonryProduct = ['block-jointer', 'ready-mix-plaster'].includes(slug);
      assert.deepEqual([...d.querySelectorAll('.detail-pack-facts dd')].map(item => item.textContent), masonryProduct ? ['40 kg', '6 months'] : ['20 kg', '12 months']);
      assert.match(d.querySelector('.detail-pack-facts small').textContent, /From the date of manufacture, in original unopened packs and dry conditions/);
      const potLifeRow = [...d.querySelectorAll('.detail-spec-table tbody tr')].find(row => row.querySelector('th').textContent === 'Pot life');
      assert.equal(potLifeRow.querySelector('.detail-spec-value').textContent, ['t-02-tile-adhesive', 't-03-stone-tile-adhesive'].includes(slug) ? 'Approx. 1–2 hours, depending on climate conditions' : 'Approx. 1 hour, depending on climate conditions');
      for (const coverageRow of [...d.querySelectorAll('.detail-spec-table tbody tr')].filter(row => row.querySelector('th').textContent === 'Coverage')) {
        for (const line of coverageRow.querySelector('.detail-spec-value').textContent.split('\n')) assert.match(line, /^Approx\. /);
      }
      assert.doesNotMatch(d.querySelector('#packaging').textContent, /Coverage|sq\.\s*ft|joint thickness/);
      if (slug.includes('tile-adhesive')) {
        const propertyRows = [...d.querySelector('.detail-spec-table').querySelectorAll('tbody tr')];
        const openTimeRow = propertyRows.find(row => row.querySelector('th').textContent === 'Open time');
        assert.equal(openTimeRow.querySelector('.detail-spec-value').textContent, 'Approx. 15–20 minutes at 25°C');
        const coverageRow = propertyRows.at(-2);
        assert.equal(coverageRow.querySelector('th').textContent, 'Coverage');
        assert.deepEqual(coverageRow.querySelector('.detail-spec-value').textContent.split('\n'), ['Approx. 45–55 sq ft at 3–4 mm thickness', 'Approx. 25–30 sq ft at 6–7 mm thickness']);
        assert.equal(propertyRows.filter(row => row.querySelector('th').textContent === 'Coverage').length, 1);
        assert.doesNotMatch(d.querySelector('#benefits').textContent, /From material preparation to the finished surface/);
        assert.doesNotMatch(d.querySelector('#application').textContent, /Review the preparation, working method|Precautions/);
        assert.equal(d.querySelectorAll('[data-application-guide]').length, 3);
      }
      assert.equal(d.querySelector('[data-gallery-item], [data-gallery-caption]'), null);
      const slides = [...d.querySelectorAll('[data-carousel-slide]')];
      const next = d.querySelector('[data-carousel-next]');
      assert.equal(slides.length, 4);
      assert.equal(slides[0].dataset.galleryKind, 'packaging');
      assert.equal(d.querySelector('[data-carousel-previous]').disabled, true);
      for (const [index, slide] of slides.slice(1).entries()) {
        const source = slide.querySelector('img').getAttribute('src');
        assert.ok(source.includes(approvedImages[slug][index]), `${slug}: correct approved image in position ${index + 1}`);
        applicationImages.add(source);
        next.click();
        assert.equal(d.querySelector('[data-gallery-status]').textContent, `${index + 2} of ${slides.length}: ${slide.dataset.galleryLabel}`);
        assert.equal(slide.getAttribute('aria-hidden'), 'false');
        assert.equal(d.querySelectorAll('[data-carousel-slide][aria-hidden="false"]').length, 1);
      }
      assert.equal(next.disabled, true);
      d.querySelector('[data-carousel-track]').dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Home' }));
      assert.equal(d.querySelector('[data-gallery-stage]').dataset.galleryKind, 'packaging');
      assert.ok(d.querySelector('.detail-guidance-photo > img').getAttribute('src').includes(approvedImages[slug][0]));
      const technical = d.querySelector('[data-product-section-link="technical"]');
      technical.click();
      assert.equal(technical.getAttribute('aria-current'), 'location');
      assert.equal(d.querySelectorAll('[data-product-section-link][aria-current]').length, 1);
      assert.ok(d.getElementById('technical'));
      assert.equal(d.querySelectorAll('[data-product-section][hidden]').length, 0);
      w.history.replaceState(null, '', `/products/${slug}/#packaging`);
      w.dispatchEvent(new w.HashChangeEvent('hashchange'));
      assert.equal(d.querySelector('[data-product-section-link="packaging"]').getAttribute('aria-current'), 'location');
      assert.equal(d.getElementById('overview'), null);
      assert.equal(d.querySelector('[data-product-section-link="overview"]'), null);
      w.history.replaceState(null, '', `/products/${slug}/`);
      w.dispatchEvent(new w.HashChangeEvent('hashchange'));
      assert.equal(d.querySelector('[data-product-section-link]').getAttribute('aria-current'), 'location');
      const link = new URL(d.querySelector('.product-hero-actions a').href);
      assert.equal(link.searchParams.get('product'), slug);
      assert.equal(link.pathname, '/contact/');
      assert.deepEqual(p.errors, []);
    } finally { await p.close(); }
  }
  assert.equal(applicationImages.size, slugs.length * 3, 'All fifteen approved application images are assigned to their respective products');
});

test('T-03 carousel handles arrows, keyboard, swipe position, resizing and reduced motion', async () => {
  let width = 320;
  let reducedMotion = false;
  let resized;
  const scrolls = [];
  const p = page('/products/t-03-stone-tile-adhesive/', { beforeScripts: w => {
    const track = w.document.querySelector('[data-carousel-track]');
    Object.defineProperty(track, 'clientWidth', { get: () => width });
    track.scrollTo = options => { scrolls.push(options); track.scrollLeft = options.left; };
    w.ResizeObserver = class { constructor(callback) { resized = callback; } observe() {} disconnect() {} unobserve() {} };
    const originalMatchMedia = w.matchMedia.bind(w);
    w.matchMedia = query => {
      const media = originalMatchMedia(query);
      if (query === '(prefers-reduced-motion: reduce)') Object.defineProperty(media, 'matches', { get: () => reducedMotion });
      return media;
    };
  } });
  try {
    const { document: d, window: w } = p;
    const track = d.querySelector('[data-carousel-track]');
    const previous = d.querySelector('[data-carousel-previous]');
    const next = d.querySelector('[data-carousel-next]');
    const count = () => d.querySelector('[data-carousel-count]').textContent;
    assert.equal(previous.disabled, true);
    next.click(); next.click(); next.click();
    assert.equal(count(), '4 / 4');
    assert.equal(scrolls.at(-1).left, 960);
    assert.equal(scrolls.at(-1).behavior, 'smooth');
    assert.equal(next.disabled, true);
    next.click();
    assert.equal(count(), '4 / 4');
    previous.click();
    assert.equal(count(), '3 / 4');
    track.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Home' }));
    assert.equal(count(), '1 / 4');
    track.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight' }));
    assert.equal(count(), '2 / 4');
    track.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'End' }));
    assert.equal(count(), '4 / 4');
    reducedMotion = true;
    previous.click();
    assert.equal(scrolls.at(-1).behavior, 'instant');
    // A native touch swipe scrolls the viewport; simulate the resulting scroll position.
    track.scrollLeft = 320;
    track.dispatchEvent(new w.Event('scroll'));
    await new Promise(resolve => setTimeout(resolve, 160));
    assert.equal(count(), '2 / 4');
    assert.equal(d.querySelector('[data-gallery-status]').textContent, '2 of 4: Adhesive application');
    width = 480;
    resized();
    assert.equal(scrolls.at(-1).left, 480);
    assert.equal(count(), '2 / 4');
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('supplied product values and application guidance remain present without review badges', async () => {
  const expected = {
    't-01-tile-adhesive': { values: ['18–20%', 'Approx. 1 hour, depending on climate conditions', 'Approx. 15–20 minutes at 25°C', 'Approx. 45–55 sq ft at 3–4 mm thickness', 'Approx. 25–30 sq ft at 6–7 mm thickness'], pack: '20 kg' },
    't-02-tile-adhesive': { values: ['20–23%', 'Approx. 1–2 hours, depending on climate conditions', 'Approx. 15–20 minutes at 25°C', 'TYPE 2', 'Approx. 45–55 sq ft at 3–4 mm thickness', 'Approx. 25–30 sq ft at 6–7 mm thickness'], pack: '20 kg' },
    'ready-mix-plaster': { values: ['17–20%', 'Approx. 17–20 sq. ft./40kg at 10–12 mm', 'Natural graded sand', 'Ordinary Portland cement'], pack: '40 kg' },
    'block-jointer': { values: ['25–30%', 'Natural graded sand', 'Approximately 24 hours', 'Approx. 100–160 sq. ft. at 3 mm thickness'], pack: '40 kg' },
  };
  for (const [slug, expectedData] of Object.entries(expected)) {
    const p = page(`/products/${slug}/`, { scripts: false });
    try {
      const d = p.document;
      const specs = d.querySelector('.detail-specifications').textContent;
      for (const value of expectedData.values) assert.ok(specs.includes(value), `${slug}: ${value}`);
      assert.equal(d.querySelectorAll('.detail-confirm-label, .needs-confirmation, .detail-values-note, .catalogue-data-status').length, 0);
      assert.doesNotMatch(d.querySelector('main').textContent, /Confirm with team|Confirm marked values|Confirm the marked values|Confirm the marked units/);
      assert.match(d.querySelector('#packaging').textContent, new RegExp(expectedData.pack));
      assert.deepEqual([...d.querySelectorAll('.detail-pack-facts dt')].map(item => item.textContent), ['Pack size', 'Shelf life']);
      if (slug === 'block-jointer') {
        const packaging = d.querySelector('#packaging').textContent;
        assert.match(packaging, /Packaging/);
        assert.doesNotMatch(packaging, /Coverage|85 to 110|8 to 10|m²|joint thickness/);
        assert.match(packaging, /Shelf life6 months/);
        assert.doesNotMatch(specs, /85 to 110/);
      }
      const guides = [...d.querySelectorAll('[data-application-guide]')];
      assert.equal(guides.length, 3);
      assert.equal(guides[0].open, true);
      assert.ok(guides.every(guide => guide.querySelectorAll('li').length > 0));
      assert.equal(d.querySelector('.detail-facts'), null);
      assert.ok(!d.querySelector('main').textContent.includes('Skylark'));
      if (slug.includes('tile-adhesive')) {
        assert.doesNotMatch(specs, /Reference standards?|IS 15477-2019|EN 12004|ISO 13007|Tensile adhesion|Shear adhesion/);
        assert.doesNotMatch(specs, /Slip resistance|0.3–0.4 mm/);
        if (slug === 't-02-tile-adhesive') assert.doesNotMatch(specs, /Shelf time|12 months in packed condition/);
        else {
          const classRow = [...d.querySelectorAll('.detail-spec-table tbody tr')].find(row => row.querySelector('th').textContent === 'Class');
          assert.equal(classRow.querySelector('.detail-spec-value').textContent, 'TYPE 1');
        }
        assert.match(d.querySelector('#application').textContent, /3–3.5 parts/);
        assert.match(d.querySelector('#application').textContent, /24 hours/);
      }
      if (slug === 'ready-mix-plaster') {
        assert.doesNotMatch(d.querySelector('#application').textContent, /60–90 minutes/);
        assert.match(d.querySelector('#application').textContent, /approximate 1 hour pot life, depending on climate conditions/);
        assert.doesNotMatch(specs, /20–25 sq\. ft\. at 6–10 mm|14–16 sq\. ft\. at 12–15 mm/);
        assert.match(d.querySelector('#application').textContent, /7–8 litres/);
        assert.doesNotMatch(specs, /Technical specifications|Maximum aggregate size|Minimum 10 MPs|Bulk density|Sit content in sand/);
        assert.doesNotMatch(d.querySelector('#benefits').textContent, /From material preparation to the finished surface/);
        assert.doesNotMatch(d.querySelector('#application').textContent, /Review the preparation, working method|Water cure|Curing/);
        assert.equal(d.querySelectorAll('.detail-specifications table').length, 1);
        assert.deepEqual(guides.map(guide => guide.querySelector('h3').textContent), ['Surface preparation', 'Mixing', 'Application']);
      }
      if (slug === 'block-jointer') {
        assert.equal(d.querySelector('.detail-benefits-table'), null);
        assert.deepEqual([...d.querySelectorAll('.detail-benefit-cards h3')].map(item => item.textContent), ['High Bond Strength', 'Easy Application', 'Uniform Jointing', 'Crack Resistance', 'Reduced Wastage', 'Durable Finish']);
        assert.equal(d.querySelector('.detail-highlights'), null);
        assert.doesNotMatch(specs, /Technical specifications|Compressive strength at 28 days|Maximum particle size|Splitting tensile strength|170–180 mm|The stated 3 mm joint/);
        assert.doesNotMatch(d.querySelector('#application').textContent, /Precautions and curing/);
        assert.equal(d.querySelector('.detail-footnote'), null);
      }
    } finally { await p.close(); }
  }
});

test('T-03 retains its specifications and instructions with clean headings and no review notices', async () => {
  const p = page('/products/t-03-stone-tile-adhesive/', { scripts: false });
  try {
    const d = p.document;
    assert.equal(d.querySelectorAll('.detail-data-status, .detail-validation, .detail-facts-note, .detail-spec-status, .detail-guidance-status, .detail-confirm-label, .catalogue-data-status').length, 0);
    assert.doesNotMatch(d.querySelector('main').textContent, /Provisional technical data|Proposed specification|Proposed product facts|approval pending|awaiting approval|require manufacturer approval|provisional guidance|draft proposes/);
    assert.equal(d.querySelectorAll('.detail-spec-table').length, 1);
    assert.equal(d.querySelector('.detail-spec-group h3').textContent, 'Technical specifications');
    assert.equal(d.querySelectorAll('.detail-spec-table tbody tr').length, 8);
    assert.equal(d.querySelector('.detail-facts'), null);
    const technical = d.querySelector('#technical').textContent;
    for (const value of ['Approx. 1–2 hours, depending on climate conditions', 'Approx. 45–55 sq ft at 3–4 mm thickness', 'Approx. 25–30 sq ft at 6–7 mm thickness', '24–27%', 'Approx. 15–20 minutes at 25°C', 'Type 3']) {
      assert.ok(technical.includes(value), `T-03 source value: ${value}`);
    }
    assert.ok([...d.querySelectorAll('.detail-spec-table thead tr')].every(row => row.textContent.includes('Specification')));
    assert.doesNotMatch(technical, /Performance targets|Tensile adhesion|Shear adhesion|Slip resistance|Target classification|Maturing period|4.8–5.4 litres|Coverage, working time and application requirements depend on the substrate|Setting \/ light traffic|Allow sufficient setting time|Shelf life|Recommended bed/);
    assert.equal(d.querySelector('.detail-technical-notes'), null);
    const propertyRows = [...d.querySelectorAll('.detail-spec-table tbody tr')];
    const classRow = propertyRows.at(-1);
    assert.equal(classRow.querySelector('th').textContent, 'Class');
    assert.equal(classRow.querySelector('.detail-spec-value').textContent, 'Type 3');
    assert.equal(propertyRows.at(-2).querySelector('th').textContent, 'Coverage');
    const settingRow = propertyRows.find(row => row.querySelector('th').textContent === 'Setting time');
    assert.equal(settingRow.querySelector('.detail-spec-value').textContent, 'Approximately 24 hours');
    assert.equal(settingRow.querySelector('small'), null);
    const waterRow = propertyRows.find(row => row.querySelector('th').textContent === 'Water ratio');
    assert.equal(waterRow.querySelector('small'), null);
    assert.equal(d.querySelectorAll('[data-application-guide]').length, 3);
    const instructions = d.querySelector('#application').textContent;
    assert.match(instructions, /4.8–5.4 litres/);
    assert.doesNotMatch(instructions, /Precautions and site conditions/);
    assert.doesNotMatch(instructions, /3–3.5 parts|20–23%|18–20%/);
    assert.match(d.querySelector('#packaging').textContent, /Pack size/);
    assert.deepEqual([...d.querySelectorAll('.detail-pack-facts dt')].map(item => item.textContent), ['Pack size', 'Shelf life']);
    assert.doesNotMatch(d.querySelector('#packaging').textContent, /Coverage|40 to 60/);
    assert.match(d.querySelector('#packaging').textContent, /20 kg/);
    assert.doesNotMatch(d.querySelector('#packaging').textContent, /Proposed|Target|approval/);
    assert.doesNotMatch(technical, /C2TE|S1 certified|certified to IS/);
    const schema = [...d.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => JSON.parse(script.textContent)).find(item => item['@type'] === 'Product');
    assert.ok(schema, 'Product structured data is present');
    assert.match(schema.description, /Heavy duty polymer modified cement based adhesive/);
    assert.doesNotMatch(schema.description, /Proposed|provisional|approval/);
  } finally { await p.close(); }
});

test('catalogue and related product cards omit review labels for every product', async () => {
  const p = page('/products/', { scripts: false });
  try {
    const d = p.document;
    assert.equal(d.querySelectorAll('.catalogue-data-status').length, 0);
    assert.equal(d.querySelectorAll('[data-product-card]').length, 5);
    assert.match(d.querySelector('#product-t-03-stone-tile-adhesive').textContent, /Heavy duty polymer modified cement based adhesive/);
    assert.doesNotMatch(d.querySelector('main').textContent, /Provisional technical data|Proposed polymer modified/);
    for (const slug of slugs) {
      const productPage = page(`/products/${slug}/`, { scripts: false });
      try {
        assert.equal(productPage.document.querySelector('.detail-page').hasAttribute('data-product-data-status'), false);
        assert.equal(productPage.document.querySelectorAll('[data-spec-status="provisional"], .catalogue-data-status').length, 0);
        assert.doesNotMatch(productPage.document.querySelector('.related-products').textContent, /Provisional technical data|Proposed polymer modified/);
      } finally { await productPage.close(); }
    }
  } finally { await p.close(); }
});

function fillForm(p, consent = true) {
  const form = p.document.querySelector('[data-enquiry-form]');
  form.elements.namedItem('name').value = 'Demo Client';
  form.elements.namedItem('email').value = 'demo@example.com';
  form.elements.namedItem('phone').value = '+1 202 555 0123';
  form.elements.namedItem('message').value = 'Please advise on tile fixing. <script>window.injected = true</script>';
  form.elements.namedItem('marketingConsent').checked = consent;
  return form;
}
function submitForm(p, form) { form.dispatchEvent(new p.window.Event('submit', { bubbles: true, cancelable: true })); }

test('contact form preselects product, validates input and safely previews without sending', async () => {
  let requests = 0;
  const p = page('/contact/?product=t-02-tile-adhesive', { beforeScripts: w => {
    w.document.querySelector('[data-enquiry-form]').dataset.endpoint = '';
    w.fetch = async () => { requests++; throw new Error('Preview must not send'); };
  } });
  try {
    const d = p.document;
    const form = d.querySelector('[data-enquiry-form]');
    assert.deepEqual([...form.querySelectorAll('input[name="product"]:checked')].map(input => input.value), ['t-02-tile-adhesive']);
    assert.equal(form.querySelector('[data-all-products]').indeterminate, true);
    assert.equal(form.elements.namedItem('enquiryType'), null);
    const consent = form.elements.namedItem('marketingConsent');
    assert.equal(consent.required, true);
    assert.equal(consent.checked, false);
    submitForm(p, form);
    assert.equal(d.querySelector('[data-enquiry-preview]').hidden, true);
    fillForm(p, false);
    submitForm(p, form);
    assert.equal(d.querySelector('[data-enquiry-preview]').hidden, true);
    consent.checked = true;
    form.elements.namedItem('name').value = '  ';
    submitForm(p, form);
    assert.equal(d.querySelector('[data-enquiry-preview]').hidden, true);
    form.elements.namedItem('name').value = 'Demo Client';
    form.elements.namedItem('name').dispatchEvent(new p.window.Event('input'));
    submitForm(p, form);
    assert.equal(d.querySelector('[data-enquiry-preview]').hidden, false);
    assert.equal(d.querySelector('[data-preview-product]').textContent, 'T-02 Tile Adhesive');
    assert.equal(d.querySelector('[data-preview-name]').textContent, 'Demo Client');
    assert.ok(d.querySelector('[data-preview-message]').textContent.includes('<script>'));
    assert.equal(d.querySelector('[data-preview-message] script'), null);
    assert.equal(p.window.injected, undefined);
    assert.match(d.querySelector('[data-result-message]').textContent, /No message has been sent/);
    assert.equal(requests, 0);
    d.querySelector('[data-edit-enquiry]').click();
    assert.equal(d.querySelector('[data-enquiry-form-view]').hidden, false);
    assert.ok(form.elements.namedItem('message').value.includes('Please advise'));
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('configured form handles failure, retry and duplicate submissions without losing input', async () => {
  const calls = [];
  let respond;
  const p = page('/contact/', { beforeScripts: w => {
    const { dataset } = w.document.querySelector('[data-enquiry-form]');
    dataset.endpoint = 'https://forms.example.test/enquiry';
    delete dataset.web3formsAccessKey;
    w.fetch = async (url, options) => { calls.push({ url, options }); return new Promise(resolve => { respond = resolve; }); };
  } });
  try {
    const form = fillForm(p);
    const allProducts = form.querySelector('[data-all-products]');
    const products = [...form.querySelectorAll('input[name="product"]')];
    assert.equal(allProducts.checked, true);
    assert.deepEqual(products.map(choice => choice.value), slugs);
    assert.equal(products.every(choice => choice.checked), true);
    allProducts.click();
    assert.equal(products.some(choice => choice.checked), false);
    products[0].click();
    products[2].click();
    assert.equal(allProducts.indeterminate, true);
    allProducts.click();
    assert.equal(products.every(choice => choice.checked), true);
    products[1].click();
    products[3].click();
    products[4].click();
    const phone = form.elements.namedItem('phone');
    assert.equal(phone.required, true);
    phone.value = '';
    submitForm(p, form);
    assert.equal(calls.length, 0);
    phone.value = '  ';
    submitForm(p, form);
    assert.equal(calls.length, 0);
    phone.value = '+1 202 555 0123';
    phone.dispatchEvent(new p.window.Event('input'));
    submitForm(p, form);
    submitForm(p, form);
    assert.equal(calls.length, 1);
    assert.equal(form.querySelector('[data-form-submit]').disabled, true);
    assert.equal(form.elements.namedItem('message').disabled, true);
    respond({ ok: false, status: 500 });
    await tick();
    assert.match(form.querySelector('[data-form-status]').textContent, /could not be sent/);
    assert.equal(form.elements.namedItem('name').value, 'Demo Client');
    assert.equal(form.querySelector('[data-form-submit]').disabled, false);
    assert.equal(form.elements.namedItem('message').disabled, false);
    submitForm(p, form);
    assert.equal(calls.length, 2);
    const payload = JSON.parse(calls[1].options.body);
    assert.equal(payload.name, 'Demo Client');
    assert.equal(payload.phone, '+1 202 555 0123');
    assert.equal(payload.product, 'Block Jointer, T-01 Tile Adhesive');
    assert.equal(payload.marketingConsent, true);
    assert.equal(payload.enquiryType, undefined);
    assert.equal(payload.source, '/contact/');
    assert.equal(payload.company_website, undefined);
    assert.equal(payload.access_key, undefined);
    respond({ ok: true });
    await tick();
    assert.equal(p.document.querySelector('[data-enquiry-preview]').hidden, false);
    assert.match(p.document.querySelector('[data-result-message]').textContent, /message has been sent/);
    assert.equal(form.elements.namedItem('name').value, '');
    assert.equal(form.elements.namedItem('marketingConsent').checked, false);
    assert.equal(products.every(choice => choice.checked), true);
    assert.equal(allProducts.indeterminate, false);
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('Web3Forms receives the enquiry and the form waits for a success acknowledgement', async () => {
  const calls = [];
  const endpoint = 'https://api.web3forms.com/submit';
  const testKey = '11111111-1111-4111-8111-111111111111';
  const p = page('/contact/', { beforeScripts: w => {
    const { dataset } = w.document.querySelector('[data-enquiry-form]');
    dataset.endpoint = endpoint;
    dataset.web3formsAccessKey = testKey;
    w.fetch = async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ success: calls.length === 2 }) };
    };
  } });
  try {
    const form = fillForm(p);
    submitForm(p, form);
    await tick();
    assert.match(form.querySelector('[data-form-status]').textContent, /could not be sent/);
    assert.equal(form.elements.namedItem('name').value, 'Demo Client');
    submitForm(p, form);
    await tick();
    assert.deepEqual(calls.map(call => call.url), [endpoint, endpoint]);
    const payload = JSON.parse(calls[1].options.body);
    assert.equal(payload.access_key, testKey);
    assert.equal(payload.subject, 'New UltraFix™ website enquiry');
    assert.equal(payload.email, 'demo@example.com');
    assert.equal(payload.phone, '+1 202 555 0123');
    assert.equal(payload.product, 'All');
    assert.equal(payload.marketingConsent, true);
    assert.ok(payload.message.includes('Please advise'));
    assert.equal(payload.source, '/contact/');
    assert.equal(p.document.querySelector('[data-enquiry-preview]').hidden, false);
    assert.match(p.document.querySelector('[data-result-message]').textContent, /message has been sent/);
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('honeypot rejects automated submissions before transport', async () => {
  let requests = 0;
  const p = page('/contact/', { beforeScripts: w => { w.fetch = async () => { requests++; return { ok: true }; }; } });
  try {
    const form = fillForm(p);
    form.elements.namedItem('company_website').value = 'spam';
    submitForm(p, form);
    assert.equal(p.document.querySelector('[data-enquiry-preview]').hidden, true);
    assert.equal(requests, 0);
    assert.match(form.querySelector('[data-form-status]').textContent, /Unable to process/);
  } finally { await p.close(); }
});
