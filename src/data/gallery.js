import { PHOTO, img } from '@/lib/images';

// Grid placement uses a 12-column layout on desktop (see sections/Gallery.jsx).
export const GALLERY_ITEMS = [
  { id: 'g1', caption: 'Dawn produce', src: img(PHOTO.produce, 1000), alt: 'Fresh vegetables and herbs on a wooden board', span: 'md:col-span-5 md:row-span-2', ratio: 'aspect-[4/5] md:aspect-auto' },
  { id: 'g2', caption: 'The pass', src: img(PHOTO.plating, 1000), alt: 'A chef plating a dish', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
  { id: 'g3', caption: 'Hearth', src: img(PHOTO.fire, 1000), alt: 'Flames rising in a professional kitchen', span: 'md:col-span-3 md:row-span-2', ratio: 'aspect-[3/4] md:aspect-auto' },
  { id: 'g4', caption: 'The Cinder', src: img(PHOTO.burger, 1000), alt: 'A cheeseburger', span: 'md:col-span-4', ratio: 'aspect-square' },
  { id: 'g5', caption: 'Dining room', src: img(PHOTO.interior, 1000), alt: 'Warmly lit restaurant interior', span: 'md:col-span-3', ratio: 'aspect-[4/3]' },
  { id: 'g6', caption: 'Woodfired', src: img(PHOTO.pizza, 1000), alt: 'A whole pizza', span: 'md:col-span-5', ratio: 'aspect-[16/10]' },
  { id: 'g7', caption: 'Hand-cut pasta', src: img(PHOTO.carbonara, 1000), alt: 'Spaghetti with crisp guanciale', span: 'md:col-span-4', ratio: 'aspect-[4/3]' },
];
