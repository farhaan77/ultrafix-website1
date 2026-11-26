function optionalHttpUrl(value: string | undefined): string {
  if (!value?.trim()) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Site and enquiry URLs must use HTTP or HTTPS.');
  return url.href.replace(/\/$/, '');
}

export const site = {
  name: 'UltraFix™',
  // Add the approved PDF under public/brochures, then set its public path here.
  brochureUrl: '',
  phone: import.meta.env.PUBLIC_BUSINESS_PHONE?.trim() ?? '',
  email: import.meta.env.PUBLIC_BUSINESS_EMAIL?.trim() ?? '',
  address: import.meta.env.PUBLIC_BUSINESS_ADDRESS?.trim() ?? '',
  mapUrl: optionalHttpUrl(import.meta.env.PUBLIC_MAP_URL),
  enquiryEndpoint: optionalHttpUrl(import.meta.env.PUBLIC_ENQUIRY_ENDPOINT),
  url: optionalHttpUrl(import.meta.env.PUBLIC_SITE_URL || import.meta.env.RENDER_EXTERNAL_URL),
  get isPreview() { return import.meta.env.PUBLIC_INDEX_SITE !== 'true' || !this.url; },
};
