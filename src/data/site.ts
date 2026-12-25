function optionalHttpUrl(value: string | undefined): string {
  if (!value?.trim()) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Site and enquiry URLs must use HTTP or HTTPS.');
  return url.href.replace(/\/$/, '');
}

const businessPhoneOverride: string | undefined = import.meta.env.PUBLIC_BUSINESS_PHONE;
const businessPhones = businessPhoneOverride?.split('|').map(phone => phone.trim()).filter(Boolean);
const phoneLabels = businessPhones?.length ? businessPhones : ['+91 9969929292', '+91 9096786786'];
const web3FormsEndpoint = 'https://api.web3forms.com/submit';
const enquiryEndpoint = import.meta.env.PUBLIC_ENQUIRY_PREVIEW === 'true'
  ? ''
  : optionalHttpUrl(import.meta.env.PUBLIC_ENQUIRY_ENDPOINT) || web3FormsEndpoint;

export const site = {
  name: 'UltraFix™',
  // Add the approved PDF under public/brochures, then set its public path here.
  brochureUrl: '',
  phones: phoneLabels.map(label => ({ label, number: label.replace(/[^\d+]/g, '') })),
  email: import.meta.env.PUBLIC_BUSINESS_EMAIL?.trim() || 'ultrafixsonline@gmail.com',
  enquiryEndpoint,
  web3FormsAccessKey: enquiryEndpoint === web3FormsEndpoint
    ? import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || 'a8aecc00-25b2-41e9-a873-7787b5c3c05d'
    : '',
  url: optionalHttpUrl(import.meta.env.PUBLIC_SITE_URL || import.meta.env.RENDER_EXTERNAL_URL),
  get isPreview() { return import.meta.env.PUBLIC_INDEX_SITE !== 'true' || !this.url; },
};
