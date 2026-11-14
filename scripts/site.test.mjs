import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Window } from 'happy-dom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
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
    if (code.trim()) window.eval(code);
  }
  return { window, document: window.document, errors, close: () => window.happyDOM.close() };
}

test('all pages have complete metadata, valid links and optimized local assets', async () => {
  const loaded = new Map(routes.map(route => [route, page(route, { scripts: false })]));
  const titles = new Set();
  try {
    for (const [route, { document }] of loaded) {
      assert.equal(document.querySelectorAll('h1').length, 1, `${route}: one main heading`);
      assert.equal(document.documentElement.lang, 'en');
      assert.ok(document.title.includes('UltraFix'));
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
    assert.equal(loaded.get('/').document.querySelectorAll('.benefit').length, 5);
    assert.match(loaded.get('/contact/').document.body.textContent, /\[Phone number\]/);
    assert.match(loaded.get('/contact/').document.body.textContent, /\[Company address\]/);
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
  const p = page('/products/#tile-stone-adhesives');
  try {
    const d = p.document;
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 3);
    d.querySelector('[data-product-filter="block-jointer"]').click();
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 1);
    assert.match(d.querySelector('[data-product-count]').textContent, /1 product shown/);
    assert.equal(d.querySelector('[data-product-filter="block-jointer"]').getAttribute('aria-pressed'), 'true');
    d.querySelector('[data-product-filter="all"]').click();
    assert.equal(d.querySelectorAll('[data-product-card]:not([hidden])').length, 5);
    d.querySelector('[data-select-category="ready-mix-plaster"]').click();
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

test('every product has a working gallery, keyboard tabs and enquiry context', async () => {
  for (const slug of slugs) {
    const p = page(`/products/${slug}/`);
    try {
      const { document: d, window: w } = p;
      const thumbs = d.querySelectorAll('[data-gallery-item]');
      assert.notEqual(thumbs[1].dataset.gallerySrc, thumbs[2].dataset.gallerySrc);
      thumbs[1].click();
      assert.equal(d.querySelector('[data-gallery-main]').getAttribute('src'), thumbs[1].dataset.gallerySrc);
      assert.equal(thumbs[1].getAttribute('aria-pressed'), 'true');
      assert.equal(thumbs[0].getAttribute('aria-pressed'), 'false');
      const technical = d.querySelector('[data-product-tab="technical"]');
      technical.click();
      assert.equal(d.querySelector('[data-product-panel="technical"]').hidden, false);
      assert.equal(d.querySelectorAll('[data-product-panel]:not([hidden])').length, 1);
      technical.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'End', bubbles: true }));
      assert.equal(d.querySelector('[data-product-tab="packaging"]').getAttribute('aria-selected'), 'true');
      assert.equal(d.activeElement, d.querySelector('[data-product-tab="packaging"]'));
      d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
      assert.equal(d.querySelector('[data-product-panel="overview"]').hidden, false);
      const link = new URL(d.querySelector('.product-hero-actions a').href);
      assert.equal(link.searchParams.get('product'), slug);
      assert.equal(link.pathname, '/contact/');
      assert.deepEqual(p.errors, []);
    } finally { await p.close(); }
  }
});

function fillForm(p) {
  const form = p.document.querySelector('[data-enquiry-form]');
  form.elements.namedItem('name').value = 'Demo Client';
  form.elements.namedItem('email').value = 'demo@example.com';
  form.elements.namedItem('message').value = 'Please advise on tile fixing. <script>window.injected = true</script>';
  return form;
}
function submitForm(p, form) { form.dispatchEvent(new p.window.Event('submit', { bubbles: true, cancelable: true })); }

test('contact form preselects product, validates input and safely previews without sending', async () => {
  let requests = 0;
  const p = page('/contact/?product=t-02-tile-adhesive&enquiry=Technical%20support', { beforeScripts: w => { w.fetch = async () => { requests++; throw new Error('Preview must not send'); }; } });
  try {
    const d = p.document;
    const form = d.querySelector('[data-enquiry-form]');
    assert.equal(form.elements.namedItem('product').value, 't-02-tile-adhesive');
    assert.equal(form.elements.namedItem('enquiryType').value, 'Technical support');
    submitForm(p, form);
    assert.equal(d.querySelector('[data-enquiry-preview]').hidden, true);
    fillForm(p);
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
    w.document.querySelector('[data-enquiry-form]').dataset.endpoint = 'https://forms.example.test/enquiry';
    w.fetch = async (url, options) => { calls.push({ url, options }); return new Promise(resolve => { respond = resolve; }); };
  } });
  try {
    const form = fillForm(p);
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
    assert.equal(payload.source, '/contact/');
    assert.equal(payload.company_website, undefined);
    respond({ ok: true });
    await tick();
    assert.equal(p.document.querySelector('[data-enquiry-preview]').hidden, false);
    assert.match(p.document.querySelector('[data-result-message]').textContent, /message has been sent/);
    assert.equal(form.elements.namedItem('name').value, '');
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
