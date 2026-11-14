import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { products } from '../data/products';
export const GET: APIRoute = () => {
  const origin = site.url || 'http://127.0.0.1:4321';
  const routes = ['/', '/products/', ...products.map(p => `/products/${p.slug}/`), '/about/', '/contact/'];
  const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${escape(new URL(route, origin).href)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
