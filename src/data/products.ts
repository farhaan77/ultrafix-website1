import type { ImageMetadata } from 'astro';
import blockPhoto from '../assets/block-application.png';
import plasterPhoto from '../assets/about-hands.png';
import tilePhoto from '../assets/tile-application.png';
import t01Application from '../assets/t01-ceramic-application.png';
import t02Application from '../assets/t02-application.png';
import t03Application from '../assets/t03-application.png';
import blockBag from '../assets/block-bag.png';
import plasterBag from '../assets/plaster-bag.png';
import t01 from '../assets/t01-bag.png';
import t02 from '../assets/t02-bag.png';
import t03 from '../assets/t03-bag.png';
import { productDetails, type ProductDetails } from './product-details';

export const productPackaging = {
  block: { src: blockBag, alt: 'UltraFix Block Jointer yellow and navy 40 kg bag' },
  plaster: { src: plasterBag, alt: 'UltraFix Ready Mix Plaster white and green 40 kg bag' },
  t01: { src: t01, alt: 'UltraFix T-01 New Construction Tile Adhesive yellow and green bag' },
  t02: { src: t02, alt: 'UltraFix T-02 Non-Skid Adhesive yellow and purple bag' },
  t03: { src: t03, alt: 'UltraFix T-03 Stone Tile Adhesive yellow and red bag' },
};
export const allProductPackaging = Object.values(productPackaging);

export const categories = [
  { id: 'block-jointer', title: 'Block Jointer', description: 'High-strength, ready-to-use mortar for AAC/CLC and concrete blocks.', shortDescription: 'For precise block laying and strong bonds.', photo: blockPhoto, photoAlt: 'Gloved hands carefully laying a concrete block', packs: [productPackaging.block], bagAlt: productPackaging.block.alt },
  { id: 'ready-mix-plaster', title: 'Ready Mix Plaster', description: 'Factory-blended plaster for smooth, durable and long-lasting walls.', shortDescription: 'For consistent, smooth wall finishes.', photo: plasterPhoto, photoAlt: 'Gloved hands smoothing fresh plaster with a steel trowel', packs: [productPackaging.plaster], bagAlt: productPackaging.plaster.alt },
  { id: 'tile-stone-adhesives', title: 'Tile & Stone Adhesives', description: 'Reliable adhesives for a wide range of tile and stone applications.', shortDescription: 'For dependable tile and stone fixing.', photo: tilePhoto, photoAlt: 'Gloved hands setting a tile over freshly applied adhesive', packs: [productPackaging.t01, productPackaging.t02, productPackaging.t03], bagAlt: 'UltraFix T-01, T-02 and T-03 adhesive bags' },
];

export type ProductHighlightIcon = 'link' | 'crack' | 'trowel' | 'waves' | 'shield' | 'clock' | 'layers' | 'tiles' | 'badge' | 'non-skid' | 'drop' | 'heavy-duty' | 'stone-tile';

export interface Product {
  slug: string; name: string; displayPrefix: string; displayTitle: string; categoryId: string;
  summary: string; description: string; bag: ImageMetadata; bagAlt: string;
  photo: ImageMetadata; photoAlt: string; galleryLabel?: string; highlights: Array<{ icon: ProductHighlightIcon; label: string }>; applications: string[]; related: string[];
  details?: ProductDetails;
}

export const products: Product[] = [
  {
    slug: 'block-jointer', name: 'Block Jointer', displayPrefix: 'UltraFix', displayTitle: 'Block Jointer', categoryId: 'block-jointer',
    summary: 'High-strength, ready-to-use mortar for AAC/CLC and concrete blocks.',
    description: 'UltraFix Block Jointer bonds AAC blocks and fly ash bricks in internal and external walls. The thin joint application uses a 2–3 mm layer, compared with conventional sand cement joints of 10–12 mm, for precise block laying with less material at site.',
    bag: blockBag, bagAlt: categories[0].bagAlt, photo: blockPhoto, photoAlt: categories[0].photoAlt,
    highlights: [{ icon: 'link', label: 'High\nBond Strength' }, { icon: 'crack', label: 'Crack\nResistant' }, { icon: 'trowel', label: 'Easy\nApplication' }],
    applications: ['Internal AAC block walls', 'External AAC block walls', 'Fly ash brick laying and jointing'],
    details: productDetails['block-jointer'],
    related: ['ready-mix-plaster', 't-01-tile-adhesive'],
  },
  {
    slug: 'ready-mix-plaster', name: 'Ready Mix Plaster', displayPrefix: 'UltraFix', displayTitle: 'Ready Mix Plaster', categoryId: 'ready-mix-plaster',
    summary: 'Factory-blended plaster for smooth, durable and long-lasting walls.',
    description: 'UltraFix Ready Mix Plaster replaces conventional site mixed plaster with a fibre reinforced blend of graded sand, selected cement and a water soluble additive. It is formulated for workability, compressive strength and bonding, without site sand cement proportioning.',
    bag: plasterBag, bagAlt: categories[1].bagAlt, photo: plasterPhoto, photoAlt: categories[1].photoAlt,
    highlights: [{ icon: 'waves', label: 'Smooth\nFinish' }, { icon: 'shield', label: 'High\nStrength' }, { icon: 'clock', label: 'Quick\nApplication' }],
    applications: ['Wall plastering and surface finishing', 'RCC ceilings with a polymeric bonding solution'],
    details: productDetails['ready-mix-plaster'],
    related: ['block-jointer', 't-01-tile-adhesive'],
  },
  {
    slug: 't-01-tile-adhesive', name: 'T-01 Tile Adhesive', displayPrefix: 'UltraFix T-01', displayTitle: 'Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'Cement-based tile adhesive for new construction.',
    description: 'UltraFix T-01 is a highly polymer modified adhesive for fixing vitrified tiles, cement tiles and small porous stones. Recommended uses include ceramic tiles and medium porosity vitrified tiles on internal walls and floors, and external floors, with technical guidance for wall cladding and external applications.',
    bag: t01, bagAlt: 'UltraFix T-01 Tile Adhesive yellow and green bag', photo: t01Application, photoAlt: 'Gloved hands fitting a white glazed ceramic floor tile over fresh adhesive', galleryLabel: 'Tile Adhesive',
    highlights: [{ icon: 'layers', label: 'Strong\nAdhesion' }, { icon: 'tiles', label: 'For Wall\n& Floor' }, { icon: 'badge', label: 'Reliable\nPerformance' }],
    applications: ['Internal floors and walls', 'External floors with suitability confirmation', 'Vitrified tiles, ceramic tiles, cement tiles and small porous natural stones'],
    details: productDetails['t-01-tile-adhesive'],
    related: ['ready-mix-plaster', 't-02-tile-adhesive'],
  },
  {
    slug: 't-02-tile-adhesive', name: 'T-02 Tile Adhesive', displayPrefix: 'UltraFix T-02', displayTitle: 'Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'Polymer modified adhesive for tiles & natural stone on floor & walls.',
    description: 'UltraFix T-02 is a polymer modified wall and floor thin set adhesive for small to medium format vitrified tiles and small porous natural stones. Recommended installation areas are internal walls and internal or external floors, with technical advice for cladding applications.',
    bag: t02, bagAlt: 'UltraFix T-02 Tile Adhesive yellow and purple bag', photo: t02Application, photoAlt: 'Gloved hands combing floor tile adhesive with a yellow-handled notched trowel',
    highlights: [{ icon: 'non-skid', label: 'Non-Skid\nFormula' }, { icon: 'layers', label: 'High\nBond Strength' }, { icon: 'drop', label: 'Water\nResistant' }],
    applications: ['Internal walls', 'Internal and external floors', 'Small to medium vitrified tiles and small porous natural stones'],
    details: productDetails['t-02-tile-adhesive'],
    related: ['t-01-tile-adhesive', 't-03-stone-tile-adhesive'],
  },
  {
    slug: 't-03-stone-tile-adhesive', name: 'T-03 Stone Tile Adhesive', displayPrefix: 'UltraFix T-03', displayTitle: 'Stone Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'Heavy duty polymer modified cement based adhesive for vitrified tiles & natural stone.',
    description: 'UltraFix T-03 is a polymer modified, cement-based thin set adhesive for vitrified, porcelain and ceramic tiles and compatible natural stones.',
    bag: t03, bagAlt: 'UltraFix T-03 Stone Tile Adhesive yellow and red bag', photo: t03Application, photoAlt: 'Gloved hands setting a beige natural stone tile onto adhesive on a vertical wall',
    highlights: [{ icon: 'heavy-duty', label: 'Heavy\nDuty' }, { icon: 'stone-tile', label: 'For Vitrified\nTiles & Stone' }, { icon: 'shield', label: 'Long\nLasting' }],
    applications: ['Interior and exterior wall and floor tiling', 'Vitrified, porcelain, ceramic and compatible natural stone tiles', 'Kitchens, bathrooms and balconies with suitable waterproofing', 'Prepared tile-on-tile installations'],
    details: productDetails['t-03-stone-tile-adhesive'],
    related: ['t-01-tile-adhesive', 't-02-tile-adhesive'],
  },
];

export function enquiryLink(product?: string, enquiry = 'Product enquiry') {
  const query = new URLSearchParams({ ...(product ? { product } : {}), enquiry });
  return `/contact/?${query.toString()}#enquiry`;
}
