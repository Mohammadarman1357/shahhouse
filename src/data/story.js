import { PHOTO, img } from '@/lib/images';

// Chapters shown beside the scroll-controlled exploded burger.
export const CRAFT_CHAPTERS = [
  {
    title: 'Seven honest layers.',
    body: 'No shortcuts and no fillers. Every shahhouse burger is built from seven parts, each sourced and prepared on its own terms.',
  },
  {
    title: 'Every layer, on its own.',
    body: 'Watch the stack come apart. Brioche, beef, cheddar, tomato, onion and lettuce each get their own time over the fire or the knife.',
  },
  {
    title: 'Balanced by the chef.',
    body: 'Texture, temperature and salt are tuned layer by layer, so the last bite tastes as good as the first.',
  },
  {
    title: 'Stacked to order.',
    body: 'Assembled by hand at the pass and out to you in minutes. Every single time.',
  },
];

export const STORY = {
  eyebrow: 'Our story',
  headline: 'We started with one grill and a stubborn idea.',
  paragraphs: [
    'shahhouse began in 2019 in a converted bakery with a single cast-iron grill and a rule: if it does not taste right, it does not leave the pass.',
    'Today the kitchen still works the same way. Produce arrives at dawn, beef ages in-house for thirty-five days and the hearth runs hot from open to close.',
  ],
  stats: [
    ['2019', 'First fire lit'],
    ['35', 'Days dry-aged'],
    ['450°', 'Hearth, in Celsius'],
  ],
  images: [
    { src: img(PHOTO.fire, 1100), alt: 'A chef cooking over high flames' },
    { src: img(PHOTO.plating, 1100), alt: 'A chef plating a dish under warm light' },
  ],
  quote: {
    text: 'Great food is honest. Real fire, good ingredients and the patience to let both do their work.',
    by: 'Head chef and founder',
  },
};
