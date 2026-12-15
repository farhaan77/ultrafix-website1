function optionalHttpUrl(value: string | undefined): string {
  if (!value?.trim()) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Site and enquiry URLs must use HTTP or HTTPS.');
  return url.href.replace(/\/$/, '');
}

const businessPhoneOverride: string | undefined = import.meta.env.PUBLIC_BUSINESS_PHONE;
const businessPhones = businessPhoneOverride?.split('|').map(phone => phone.trim()).filter(Boolean);
const phoneLabels = businessPhones?.length ? businessPhones : ['+91 9969929292', '+91 9096786786'];

export const site = {
  name: 'UltraFix™',
  // Add the approved PDF under public/brochures, then set its public path here.
  brochureUrl: '',
  phones: phoneLabels.map(label => ({ label, number: label.replace(/[^\d+]/g, '') })),
  email: import.meta.env.PUBLIC_BUSINESS_EMAIL?.trim() || 'ultrafixsonline@gmail.com',
  enquiryEndpoint: optionalHttpUrl(import.meta.env.PUBLIC_ENQUIRY_ENDPOINT),
  url: optionalHttpUrl(import.meta.env.PUBLIC_SITE_URL || import.meta.env.RENDER_EXTERNAL_URL),
  get isPreview() { return import.meta.env.PUBLIC_INDEX_SITE !== 'true' || !this.url; },
};
