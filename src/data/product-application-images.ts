import type { ImageMetadata } from 'astro';
import stoneAdhesive from '../assets/product-applications/01-stone-adhesive-application.png';
import stonePlacement from '../assets/product-applications/02-stone-tile-placement.png';
import stoneFloor from '../assets/product-applications/03-finished-stone-floor.png';
import t02Adhesive from '../assets/product-applications/04-t02-adhesive-combing.png';
import t02Floor from '../assets/product-applications/05-t02-floor-tile-placement.png';
import t02Wall from '../assets/product-applications/06-t02-wall-tile-installation.png';
import t01Adhesive from '../assets/product-applications/07-t01-adhesive-combing.png';
import t01Placement from '../assets/product-applications/08-t01-ceramic-tile-placement.png';
import t01Floor from '../assets/product-applications/09-t01-finished-ceramic-floor.png';
import plasterApplication from '../assets/product-applications/10-plaster-wall-application.png';
import plasterFinish from '../assets/product-applications/11-plaster-smooth-wall-finish.png';
import plasterExterior from '../assets/product-applications/12-plaster-finished-exterior.png';
import blockApplication from '../assets/product-applications/13-block-jointer-application.png';
import blockProgress from '../assets/product-applications/14-aac-block-masonry-progress.png';
import blockWall from '../assets/product-applications/15-finished-aac-block-wall.png';

export interface ProductApplicationImage { source: ImageMetadata; alt: string; label: string }
type ProductImageSet = [ProductApplicationImage, ProductApplicationImage, ProductApplicationImage];

export const productApplicationImages = {
  'block-jointer': [
    { source: blockApplication, alt: 'A gloved hand combing jointing mortar onto the top of an AAC block wall', label: 'Mortar application' },
    { source: blockProgress, alt: 'Partially built AAC block wall with staggered courses and thin joints', label: 'Block laying' },
    { source: blockWall, alt: 'Completed AAC block wall with straight, evenly spaced mortar joints', label: 'Finished block wall' },
  ],
  'ready-mix-plaster': [
    { source: plasterApplication, alt: 'A gloved hand applying fresh gray plaster to an AAC block wall with a steel trowel', label: 'Plaster application' },
    { source: plasterFinish, alt: 'A gloved hand smoothing a freshly plastered wall with a steel finishing float', label: 'Wall finishing' },
    { source: plasterExterior, alt: 'Finished light rendered exterior wall with a dark window frame and crisp roof edge', label: 'Finished exterior' },
  ],
  't-01-tile-adhesive': [
    { source: t01Adhesive, alt: 'A gloved hand combing gray adhesive beside pale ivory ceramic floor tiles', label: 'Adhesive application' },
    { source: t01Placement, alt: 'Gloved hands placing an ivory ceramic floor tile onto evenly combed adhesive', label: 'Ceramic tile laying' },
    { source: t01Floor, alt: 'Finished ivory ceramic tile floor reflecting daylight from large windows', label: 'Finished ceramic floor' },
  ],
  't-02-tile-adhesive': [
    { source: t02Adhesive, alt: 'A gloved hand combing adhesive beside a gray marble-look floor tile', label: 'Adhesive application' },
    { source: t02Floor, alt: 'Gloved hands laying a gray marble-look floor tile with white joint spacers', label: 'Floor tile laying' },
    { source: t02Wall, alt: 'Gloved hands pressing a large gray marble-look tile onto a wall beside vertical adhesive ridges', label: 'Wall tile fixing' },
  ],
  't-03-stone-tile-adhesive': [
    { source: stoneAdhesive, alt: 'A gloved hand combing gray stone-tile adhesive with a steel notched trowel', label: 'Adhesive application' },
    { source: stonePlacement, alt: 'Gloved hands placing a large dark natural-stone floor tile onto adhesive', label: 'Stone tile laying' },
    { source: stoneFloor, alt: 'Finished polished charcoal stone floor at a modern building entrance', label: 'Finished stone floor' },
  ],
} satisfies Record<string, ProductImageSet>;
