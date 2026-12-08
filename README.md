# Aurelia Virtual Museum

A self-contained WebGL 2 / Three.js academic walkthrough. Museum architecture, exhibits, cases, furniture, materials and plants are procedural meshes, so it does not require external paid assets.

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite displays. For a production check, run `npm run build`.

## Controls

WASD moves, mouse looks, **E** opens an exhibit record, **F** switches the flashlight, and **Esc** pauses/releases the mouse. Eight distinct exhibits are interactive.

## Implemented graphics

WebGL 2 compatibility check, perspective rendering, Three.js metallic-roughness PBR materials, tone mapping, hemisphere/directional/spot lights, PCF soft shadow mapping, transparent physical glass, fog, raycasting highlights, procedural 3D geometry, and FPS measurement are implemented. SSAO, imported glTF assets, planar reflections, and bloom are intentionally not claimed or included, keeping the prototype reliable on an ordinary laptop.

## Structure

`src/museum` constructs the environment; `src/controls` handles movement, bounds and interaction; `src/graphics` contains material definitions; `src/exhibits` contains collection data. See `COMPUTER_GRAPHICS_EXPLANATION.md` for an assessment-ready explanation.
