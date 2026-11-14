import type { ImageMetadata } from 'astro';
import blockPhoto from '../assets/block-application.png';
import plasterPhoto from '../assets/about-hands.png';
import tilePhoto from '../assets/tile-application.png';
import blockBag from '../assets/block-bag.png';
import plasterBag from '../assets/plaster-bag.png';
import adhesiveBags from '../assets/adhesive-bags.png';
import t01 from '../assets/t01-bag.png';
import t02 from '../assets/t02-bag.png';
import t03 from '../assets/t03-bag.png';

export const categories = [
  { id: 'block-jointer', title: 'Block Jointer', description: 'A high-performance jointing solution for strong and durable blockwork.', shortDescription: 'For precise block laying and strong bonds.', photo: blockPhoto, photoAlt: 'Gloved hands carefully laying a concrete block', bag: blockBag, bagAlt: 'UltraFix Block Jointer yellow and navy bag' },
  { id: 'ready-mix-plaster', title: 'Ready Mix Plaster', description: 'A ready-to-use plaster for smooth, strong and consistent wall finishes.', shortDescription: 'For consistent, smooth wall finishes.', photo: plasterPhoto, photoAlt: 'Gloved hands smoothing fresh plaster with a steel trowel', bag: plasterBag, bagAlt: 'UltraFix Ready Mix Plaster white and green bag' },
  { id: 'tile-stone-adhesives', title: 'Tile & Stone Adhesives', description: 'Reliable adhesives for a wide range of tile and stone applications.', shortDescription: 'For dependable tile and stone fixing.', photo: tilePhoto, photoAlt: 'Gloved hands setting a tile over freshly applied adhesive', bag: adhesiveBags, bagAlt: 'UltraFix T-01 green, T-02 purple and T-03 red tile adhesive bags' },
];

export interface Product {
  slug: string; name: string; displayPrefix: string; displayTitle: string; categoryId: string;
  summary: string; description: string; bag: ImageMetadata; bagAlt: string;
  photo: ImageMetadata; photoAlt: string; features: string[]; applications: string[]; related: string[];
}

export const products: Product[] = [
  {
    slug: 'block-jointer', name: 'Block Jointer', displayPrefix: 'UltraFix', displayTitle: 'Block Jointer', categoryId: 'block-jointer',
    summary: 'A dependable jointing solution for precise block laying and strong bonds.',
    description: 'UltraFix Block Jointer is part of our construction chemical range for blockwork. Discuss your block type, substrate and project requirements with our team to confirm the suitable application method.',
    bag: blockBag, bagAlt: categories[0].bagAlt, photo: blockPhoto, photoAlt: categories[0].photoAlt,
    features: ['For Block-Laying Applications', 'Designed for Strong Bonds', 'Practical Application Guidance'],
    applications: ['Block laying and jointing', 'Blockwork projects with a confirmed suitable substrate'],
    related: ['ready-mix-plaster', 't-01-tile-adhesive'],
  },
  {
    slug: 'ready-mix-plaster', name: 'Ready Mix Plaster', displayPrefix: 'UltraFix', displayTitle: 'Ready Mix Plaster', categoryId: 'ready-mix-plaster',
    summary: 'A plastering solution for smooth, strong and consistent wall finishes.',
    description: 'UltraFix Ready Mix Plaster supports plastering and finishing work across modern construction projects. Ask our team to confirm preparation, suitability and application guidance for your wall surface.',
    bag: plasterBag, bagAlt: categories[1].bagAlt, photo: plasterPhoto, photoAlt: categories[1].photoAlt,
    features: ['For Plastering & Finishing', 'Smooth, Consistent Wall Finishes', 'Guidance for Surface Preparation'],
    applications: ['Wall plastering', 'Surface finishing on a confirmed suitable substrate'],
    related: ['block-jointer', 't-01-tile-adhesive'],
  },
  {
    slug: 't-01-tile-adhesive', name: 'T-01 Tile Adhesive', displayPrefix: 'UltraFix T-01', displayTitle: 'Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'Cement-based tile adhesive for strong and durable tile fixing.',
    description: 'A cement-based adhesive designed for ceramic and vitrified tile fixing. Confirm substrate suitability and application guidance with the UltraFix team before starting your installation.',
    bag: t01, bagAlt: 'UltraFix T-01 Tile Adhesive yellow and green bag', photo: tilePhoto, photoAlt: categories[2].photoAlt,
    features: ['Excellent Bond Strength', 'Easy Application', 'For Ceramic & Vitrified Tiles'],
    applications: ['Ceramic tile fixing', 'Vitrified tile fixing on a confirmed suitable substrate'],
    related: ['ready-mix-plaster', 't-02-tile-adhesive'],
  },
  {
    slug: 't-02-tile-adhesive', name: 'T-02 Tile Adhesive', displayPrefix: 'UltraFix T-02', displayTitle: 'Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'An UltraFix tile adhesive solution for your tile-fixing project.',
    description: 'Explore T-02 in the UltraFix tile adhesive range. Our team can help confirm whether it is suitable for your tile, surface and application, and provide the current product documentation.',
    bag: t02, bagAlt: 'UltraFix T-02 Tile Adhesive yellow and purple bag', photo: tilePhoto, photoAlt: categories[2].photoAlt,
    features: ['Tile-Fixing Applications', 'Part of the UltraFix Adhesive Range', 'Product Selection Support'],
    applications: ['Tile fixing, subject to product suitability confirmation', 'Projects requiring guidance on adhesive selection'],
    related: ['t-01-tile-adhesive', 't-03-stone-tile-adhesive'],
  },
  {
    slug: 't-03-stone-tile-adhesive', name: 'T-03 Stone Tile Adhesive', displayPrefix: 'UltraFix T-03', displayTitle: 'Stone Tile Adhesive', categoryId: 'tile-stone-adhesives',
    summary: 'Explore the UltraFix solution for stone and tile fixing.',
    description: 'T-03 is part of the UltraFix stone and tile adhesive range. Share your stone or tile type and substrate with our team for product selection and application guidance.',
    bag: t03, bagAlt: 'UltraFix T-03 Stone Tile Adhesive yellow and red bag', photo: tilePhoto, photoAlt: categories[2].photoAlt,
    features: ['Stone & Tile Fixing', 'Application Guidance Available', 'Product Selection Support'],
    applications: ['Stone and tile fixing, subject to suitability confirmation', 'Projects requiring guidance on compatible surfaces'],
    related: ['t-01-tile-adhesive', 't-02-tile-adhesive'],
  },
];

export function enquiryLink(product?: string, enquiry = 'Product enquiry') {
  const query = new URLSearchParams({ ...(product ? { product } : {}), enquiry });
  return `/contact/?${query.toString()}#enquiry`;
}
