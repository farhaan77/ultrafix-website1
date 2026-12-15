import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const base = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:4321/');
assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname), 'Use a local preview URL.');
assert.ok(['http:', 'https:'].includes(base.protocol));
const slugs = ['block-jointer', 'ready-mix-plaster', 't-01-tile-adhesive', 't-02-tile-adhesive', 't-03-stone-tile-adhesive'];
const routes = ['/', '/products/', ...slugs.map(slug => `/products/${slug}/`), '/about/', '/contact/'];
const applicationImages = [];

async function getPage(route) {
  const response = await fetch(new URL(route, base), { cache: 'no-store', signal: AbortSignal.timeout(15000) });
  const html = await response.text();
  assert.equal(response.status, 200, `${route}: HTTP ${response.status}${html.includes('ImageNotFound') ? ' — ImageNotFound in the running preview' : ''}`);
  assert.ok(html.includes('<h1'), `${route}: expected page content`);
  assert.doesNotMatch(html, /repair/i, `${route}: construction-focused wording throughout the page and metadata`);
  assert.doesNotMatch(html, /Provisional technical data|Proposed specification|Proposed product facts|Confirm with team|This is provisional guidance|Proposed values · approval pending|PACK DETAILS AWAITING APPROVAL/, `${route}: removed review notices must stay absent`);
  if (slugs.some(slug => route === `/products/${slug}/`)) {
    assert.doesNotMatch(html, /\bdata-gallery-(?:item|caption)(?:=|\s|>)/, `${route}: no thumbnails or caption overlays`);
    assert.equal([...html.matchAll(/\bdata-carousel-slide(?:=|\s|>)/g)].length, 4, `${route}: four carousel slides`);
    const applicationSlides = [...html.matchAll(/<figure\b[^>]*\bdata-gallery-kind="application"[^>]*>[\s\S]*?<\/figure>/g)];
    assert.equal(applicationSlides.length, 3, `${route}: three application images are present`);
    for (const [slide] of applicationSlides) {
      const source = slide.match(/\bsrc="([^"]+)"/)?.[1];
      assert.ok(source, `${route}: application image source is present`);
      applicationImages.push(source);
    }
    assert.ok(!html.includes('id="overview"'), `${route}: Overview section is removed`);
  }
  return html;
}

const homepage = await getPage('/');
const imageTags = [...homepage.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
const bannerImages = imageTags.filter(tag => {
  const classes = tag.match(/\bclass="([^"]*)"/)?.[1] || '';
  return /(?:^|\s)(hero-image|hero-pack)(?:\s|$)/.test(classes);
});
assert.equal(bannerImages.length, 1, 'Expected the single approved hero composite.');
assert.ok(bannerImages[0].includes('hero-all-products-dark'), 'Expected the all-products hero with the requested tile-and-trowel background.');
const logoImages = imageTags.filter(tag => /(?:^|\s)brand-logo(?:\s|$)/.test(tag.match(/\bclass="([^"]*)"/)?.[1] || ''));
assert.equal(logoImages.length, 2, 'Expected the supplied logo in the header and footer.');
const platformImages = imageTags.filter(tag => /(?:^|\s)hero-stage-base(?:\s|$)/.test(tag.match(/\bclass="([^"]*)"/)?.[1] || ''));
assert.equal(platformImages.length, 0, 'The platform is included in the approved composite.');

async function checkImage(source) {
  assert.ok(source, 'Image source must exist.');
  const url = new URL(source.replaceAll('&amp;', '&'), base);
  assert.equal(url.origin, base.origin, 'Check only this local preview.');
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, `Image: HTTP ${response.status} for ${url.pathname}`);
  assert.match(response.headers.get('content-type') || '', /^image\//, 'Expected an image response.');
  assert.ok((await response.arrayBuffer()).byteLength > 100, 'Expected nonempty image bytes.');
  return { status: response.status, image: `${url.pathname}${url.search}` };
}
const results = await Promise.all([...bannerImages, ...platformImages, ...logoImages].map(tag => checkImage(tag.match(/\bsrc="([^"]+)"/)?.[1])));

await Promise.all(routes.slice(1).map(getPage));
assert.equal(new Set(applicationImages).size, slugs.length * 3, 'All fifteen approved images have distinct URLs.');
const applicationResults = await Promise.all(applicationImages.map(checkImage));

const brochurePath = new URL('/api/brochure', base);
const direct = await fetch(brochurePath, { signal: AbortSignal.timeout(15000) });
assert.equal(direct.status, 405, 'The brochure cannot be fetched directly');
const privateFile = await fetch(new URL('/private/brochures/ultrafix-brochure.pdf', base), { signal: AbortSignal.timeout(15000) });
assert.equal(privateFile.status, 404, 'The PDF stays outside the public files');
const submitBrochure = (fields) => fetch(brochurePath, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(fields),
  signal: AbortSignal.timeout(15000),
});
for (const fields of [{ name: ' ', phone: '+12025550123' }, { name: 'Download Test' }, { name: 'Download Test', phone: '12345' }, { name: 'Download Test', phone: '9999999999' }, { name: 'Download Test', phone: 'Call +12025550123' }]) {
  const denied = await submitBrochure({ ...fields, marketingConsent: true });
  assert.equal(denied.status, 422, 'Missing names or invalid phone numbers are rejected');
  assert.match(denied.headers.get('content-type'), /application\/json/);
  await denied.text();
}
for (const marketingConsent of [undefined, false, 'true']) {
  const denied = await submitBrochure({ name: 'Download Test', phone: '+12025550123', marketingConsent });
  assert.equal(denied.status, 422);
  assert.equal((await denied.json()).field, 'marketingConsent');
}
const pdf = await readFile(new URL('../private/brochures/ultrafix-brochure.pdf', import.meta.url));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
for (const phone of ['98450 12345', '+1 (202) 555-0123']) {
  const download = await submitBrochure({ name: 'Download Test', phone, marketingConsent: true });
  assert.equal(download.status, 200);
  assert.equal(download.headers.get('content-type'), 'application/pdf');
  assert.match(download.headers.get('content-disposition'), /^attachment;/);
  assert.equal(download.headers.get('cache-control'), 'no-store');
  assert.equal(sha256(Buffer.from(await download.arrayBuffer())), sha256(pdf));
}

console.log(JSON.stringify({
  preview: base.origin, contentPages: routes.length, pageStatus: 200,
  bannerImages: bannerImages.length, platformImages: platformImages.length, logoImages: logoImages.length, imageStatus: 200, productGalleries: slugs.length,
  imagesPerGallery: 4, applicationImages: applicationResults.length, brochureValidated: true, images: [...results, ...applicationResults],
}, null, 2));
