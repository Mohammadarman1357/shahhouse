# 3D model assets

The site renders **real WebGL** from two sources, chosen automatically at runtime:

1. A GLB file in this folder, if it exists.
2. Otherwise a procedural model built from Three.js geometry (`src/components/3d/Burger.jsx`, `Pizza.jsx`, `Doughnut.jsx`).

No GLB files are shipped. To upgrade to photoreal models, add these files and nothing else needs to change:

| File | Used by | Notes |
| --- | --- | --- |
| `burger.glb` | Hero, Showcase | Single mesh or grouped. Fitted to the scene automatically. |
| `pizza.glb` | Showcase | Whole pizza, flat side down. |
| `doughnut.glb` | Showcase | Glazed ring, hole facing up. |

Guidelines: Draco or Meshopt compressed, under about 2 MB each, under about 60k triangles, PBR materials, 1K textures (WebP/KTX2), +Y up.

## Exploded-view caveat

The scroll-controlled "craft" section separates layers of the **procedural** burger, because it needs each ingredient as its own object. A downloaded GLB only explodes if it is authored with separate layer nodes. To drive one, export it with these node names, bottom to top: `bottom-bun`, `patty`, `cheddar`, `tomato`, `onion`, `lettuce`, `top-bun`, and wire them into `StoryScene` in place of `<Burger />` (the layer list lives in `src/lib/burgerLayers.js`).
