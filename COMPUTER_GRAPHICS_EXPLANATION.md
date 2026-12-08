# Computer Graphics Explanation — Aurelia Virtual Museum

## 1. 3D coordinate systems
**Definition:** Positions have X (left/right), Y (up/down), and Z (depth) coordinates. **Used:** Every room and artefact is positioned this way in `src/museum/MuseumBuilder.js`. **How:** `position.set(x,y,z)` locates each mesh. **Demonstrate:** Move through the museum and point to a pedestal’s placement in code.

## 2. Model, view and projection transforms
**Definition:** Model moves an object; view expresses the camera’s viewpoint; projection maps 3D to the 2D screen. **Used:** Three.js applies the model/view/projection matrices during `renderer.render` in `src/main.js`. **How:** Mesh transforms create model matrices; the camera supplies view/projection matrices. **Demonstrate:** Move and look around: the same model is transformed by a changing view matrix.

## 3. Camera and perspective projection
**Definition:** Perspective makes distant objects appear smaller. **Used:** `THREE.PerspectiveCamera` in `src/main.js`. **How:** 70° FOV and a resize-updated aspect ratio form its projection matrix. **Demonstrate:** Look down the gallery.

## 4. Vertex and fragment shaders
**Definition:** Vertex shaders transform vertices; fragment shaders calculate each pixel colour. **Used:** `MeshStandardMaterial` shaders run on the GPU in `Materials.js`. **How:** Three.js compiles its PBR shader programs for WebGL 2. **Demonstrate:** Explain that material and lights affect the fragment shading, rather than JavaScript drawing pixels.

## 5. Rasterization
**Definition:** GPU conversion of triangles into screen fragments. **Used:** Every box, cylinder, sphere, plane and cone mesh. **How:** WebGL rasterizes their triangles after vertex transformation. **Demonstrate:** Inspect a statue’s curved mesh geometry.

## 6. Lighting models
**Definition:** Lighting estimates how surfaces receive light. **Used:** hemisphere, directional, and per-exhibit spot lights in `MuseumBuilder.js`; flashlight in `main.js`. **How:** Standard materials react to light direction and material properties. **Demonstrate:** Toggle the flashlight with F.

## 7. Phong/Blinn-Phong versus PBR
**Definition:** Phong is an empirical diffuse/specular model; PBR uses physical material properties and energy-aware reflectance. **Used:** `MeshStandardMaterial` and `MeshPhysicalMaterial` in `Materials.js`. **How:** metallic/roughness values distinguish bronze, gold, marble, canvas and glass. **Demonstrate:** Compare matte canvas with polished metal. No custom Cook-Torrance shader is claimed; Three.js standard PBR provides its native implementation.

## 8. Texture mapping
**Definition:** UV coordinates map an image texture to a mesh. **Used:** the generated canvas title label has a `CanvasTexture` in `MuseumBuilder.js`. **How:** the plane’s UVs sample the dynamically rendered label. **Demonstrate:** Identify the museum title plane. Procedural material colours are used elsewhere rather than pretending external image textures exist.

## 9. Shadow mapping
**Definition:** A light-depth texture determines whether a fragment is shadowed. **Used:** renderer PCF shadows in `main.js` and `castShadow` lights/meshes in `MuseumBuilder.js`. **How:** per-exhibit spotlights use 512² maps and the renderer uses `PCFSoftShadowMap`. **Demonstrate:** Show a statue’s floor shadow.

## 10. Environment mapping
**Definition:** A cubemap/environment texture gives reflective objects scene surroundings. **Status:** Not implemented. The project does not claim IBL because it ships no external HDR/cubemap asset. **Future work:** load a royalty-free indoor HDR with `RGBELoader` and `PMREMGenerator`.

## 11. Reflection techniques
**Definition:** Reflections approximate light bouncing from surfaces. **Used:** material-level specular reflections only, via low roughness / high metalness in `Materials.js`. **How:** native PBR highlights make metal and polished stone read as reflective. **Demonstrate:** Observe The Sentinel. Planar/screen-space reflections are not implemented.

## 12. Raycasting
**Definition:** A ray is cast from the camera to find intersected meshes. **Used:** `src/controls/Interaction.js`. **How:** `Raycaster.setFromCamera` tests interactive groups; a nearby hit gains emissive highlight and E opens its record. **Demonstrate:** Aim at any exhibit and press E.

## 13. Collision detection
**Definition:** Collision prevents movement into forbidden space. **Used:** `src/controls/Collision.js`. **How:** a boundary test validates the proposed player X/Z position before moving. **Demonstrate:** Try walking beyond the museum perimeter. This is a deliberately lightweight boundary collision method, not per-mesh physics.

## 14. Framebuffer and post-processing
**Definition:** The framebuffer stores the rendered pixels; post-processing alters this rendered image. **Used:** WebGL’s default framebuffer is written by `renderer.render` in `main.js`; ACES filmic tone mapping is enabled before output. **Demonstrate:** Explain that tone mapping remaps high dynamic range lighting for the display. Multi-pass post effects such as SSAO/bloom are not implemented.

## 15. FPS measurement and optimization
**Definition:** FPS measures rendered frames each second. **Used:** animation loop in `main.js`. **How:** frame count over elapsed 500 ms updates the HUD. **Demonstrate:** Move and observe FPS. Optimizations include reusable materials, procedural low-poly assets, capped pixel ratio, fog, constrained shadows and no heavyweight asset downloads.
