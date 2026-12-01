// Placeholder photography. These Unsplash photo IDs are hot-linked for the demo;
// swap them for licensed or self-shot images in /public/images before launch.
const BASE = 'https://images.unsplash.com';

export const PHOTO = {
  burger: 'photo-1568901346375-23c9450c58cd',
  burgerFries: 'photo-1594212699903-ec8a3eca50f5',
  carbonara: 'photo-1612874742237-6526221588e3',
  produce: 'photo-1466637574441-749b8f19452f',
  fire: 'photo-1600565193348-f74bd3c7ccdf',
  plating: 'photo-1577219491135-ce391730fb2c',
  interior: 'photo-1517248135467-4c7edcad34c4',
  pizza: 'photo-1604382354936-07c5d9983bd3',
  steak: 'photo-1600891964092-4316c288032e',
  doughnuts: 'photo-1551024601-bec78aea704b',
};

export function img(id, width = 1200) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=75`;
}
