function optionalHttpUrl(value: string | undefined): string {
  if (!value?.trim()) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Site and enquiry URLs must use HTTP or HTTPS.');
  return url.href.replace(/\/$/, '');
}

const businessPhoneOverride: string | undefined = import.meta.env.PUBLIC_BUSINESS_PHONE;
const businessPhones = businessPhoneOverride?.split('|').map(phone => phone.trim()).filter(Boolean);
const phoneLabels = businessPhones?.length ? businessPhones : ['+91 9969929292', '+91 90967 86786'];

export const site = {
  name: 'UltraFix™',
  // Add the approved PDF under public/brochures, then set its public path here.
  brochureUrl: '',
  phones: phoneLabels.map(label => ({ label, number: label.replace(/[^\d+]/g, '') })),
  email: import.meta.env.PUBLIC_BUSINESS_EMAIL?.trim() || 'info@skylarkgroup.co',
  address: import.meta.env.PUBLIC_BUSINESS_ADDRESS?.trim() || 'Survey No 242, Hissa No 4, Opp Umbrella Hotel, W E Highway, Vasai East, Palghar – Maharashtra - 401208',
  mapUrl: optionalHttpUrl(import.meta.env.PUBLIC_MAP_URL?.trim() || 'https://maps.app.goo.gl/1QZzgZ839oQ4Kzic8'),
  mapEmbedUrl: optionalHttpUrl(import.meta.env.PUBLIC_MAP_EMBED_URL?.trim() || 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s7612337330136384422'),
  enquiryEndpoint: optionalHttpUrl(import.meta.env.PUBLIC_ENQUIRY_ENDPOINT),
  url: optionalHttpUrl(import.meta.env.PUBLIC_SITE_URL || import.meta.env.RENDER_EXTERNAL_URL),
  get isPreview() { return import.meta.env.PUBLIC_INDEX_SITE !== 'true' || !this.url; },
};
