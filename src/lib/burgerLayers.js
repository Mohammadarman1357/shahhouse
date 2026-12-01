// Bottom-to-top layer data shared by the 3D burger and the story UI.
// baseY is the layer centre when the burger is fully assembled.
export const BURGER_LAYERS = [
  { id: 'bottom-bun', name: 'Bottom bun', note: 'Brioche, baked each morning and toasted in butter.', baseY: 0.0 },
  { id: 'patty', name: 'Beef patty', note: '35-day dry-aged chuck, smashed hard on cast iron.', baseY: 0.34 },
  { id: 'cheddar', name: 'Aged cheddar', note: 'Draped on the patty and melted under a steam dome.', baseY: 0.52 },
  { id: 'tomato', name: 'Heritage tomato', note: 'Sliced thick, seasoned with smoked salt.', baseY: 0.61 },
  { id: 'onion', name: 'Red onion', note: 'Shaved thin and quick-pickled for a sharp bite.', baseY: 0.7 },
  { id: 'lettuce', name: 'Gem lettuce', note: 'Picked at dawn. Cold, crisp, ruffled.', baseY: 0.8 },
  { id: 'top-bun', name: 'Top bun', note: 'Sesame-crowned and glazed with ember butter.', baseY: 0.93 },
];

// Vertical distance between layers when fully exploded (multiplied by index offset).
export const EXPLODE_SPACING = 0.8;
export const EXPLODE_CENTER_INDEX = 3;

export function explodedY(index) {
  return BURGER_LAYERS[index].baseY + (index - EXPLODE_CENTER_INDEX) * EXPLODE_SPACING;
}
