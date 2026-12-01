import { PHOTO, img } from '@/lib/images';

// Featured dishes for the 3D showcase. `model` is an optional GLB path: if the
// file exists in /public/models the showcase uses it, otherwise it renders the
// procedural model from components/3d.
export const DISHES = [
  {
    id: 'burger',
    name: 'The Cinder',
    kind: 'Signature burger',
    price: 13.5,
    desc: 'Seven layers, one pass of the grill. Dry-aged beef, aged cheddar and ember sauce under a sesame brioche crown.',
    facts: [
      ['Patty', '6 oz dry-aged'],
      ['Bun', 'Baked daily'],
      ['Heat', 'Cast iron'],
    ],
    accent: '#E4572E',
    model: '/models/burger.glb',
    fallbackImage: img(PHOTO.burger, 900),
  },
  {
    id: 'pizza',
    name: 'Margherita Fumo',
    kind: 'Woodfired pizza',
    price: 12,
    desc: 'A 48-hour dough blistered in a 450°C oven, finished with fior di latte, torn basil and smoked sea salt.',
    facts: [
      ['Dough', '48-hour rest'],
      ['Oven', '450°C'],
      ['Bake', '90 seconds'],
    ],
    accent: '#E9B13A',
    model: '/models/pizza.glb',
    fallbackImage: img(PHOTO.pizza, 900),
  },
  {
    id: 'doughnut',
    name: 'Glazed Doughnut',
    kind: 'Pastry kitchen',
    price: 3.5,
    desc: 'Proved overnight, fried to order and dipped in a strawberry glaze while still warm.',
    facts: [
      ['Proof', 'Overnight'],
      ['Fry', 'To order'],
      ['Glaze', 'Hand-dipped'],
    ],
    accent: '#D9467A',
    model: '/models/doughnut.glb',
    fallbackImage: img(PHOTO.doughnuts, 900),
  },
];
