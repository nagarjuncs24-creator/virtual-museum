import * as THREE from 'three';
import './style.css';
import { MuseumBuilder } from './museum/MuseumBuilder.js';
import { PlayerController } from './controls/PlayerController.js';
import { Collision } from './controls/Collision.js';
import { Interaction } from './controls/Interaction.js';

const app = document.querySelector('#app');
app.innerHTML = `<canvas id="scene"></canvas><main id="menu"><div class="eyebrow">EST. IN DIGITAL SPACE</div><h1>AURELIA<br><i>VIRTUAL MUSEUM</i></h1><p>Walk through a living collection of history, art, and computer graphics.</p><button id="enter">ENTER MUSEUM</button><button class="quiet" id="how">HOW TO PLAY</button><button class="quiet" id="about">ABOUT PROJECT</button><small>Three.js · WebGL 2 · Interactive academic prototype</small></main><div id="hud"><div id="gallery">ENTRANCE HALL</div><div id="fps">FPS —</div><div id="cross">+</div><div id="prompt">Press E to Explore</div><div id="hint">WASD move · Mouse look · E explore · F flashlight · ESC pause</div></div><section id="panel"><button class="x">×</button><div class="eyebrow">COLLECTION RECORD</div><h2></h2><dl></dl><p></p></section><section id="pause"><h2>Walkthrough paused</h2><button id="resume">RESUME</button><button id="restart">RESTART</button><button id="exit">EXIT TO MENU</button></section><section id="modal"><button class="x">×</button><h2></h2><p></p></section>`;
app.insertAdjacentHTML('beforeend', `<button id="customize">PRESENTATION CONTROLS</button><aside id="customizer"><button class="x">×</button><div class="eyebrow">LIVE DEMONSTRATION</div><h2>Presentation Controls</h2><label>Accent colour <input id="accent" type="color" value="#d7a94b"></label><label>Typeface <select id="font"><option value="'DM Sans',sans-serif">Modern Sans</option><option value="Georgia,serif">Classic Serif</option><option value="Arial,sans-serif">Clean Arial</option></select></label><label>Information-card width <input id="cardWidth" type="range" min="22" max="42" value="28"><output id="widthValue">28rem</output></label><div class="presets"><button data-theme="gold">Gold</button><button data-theme="ocean">Ocean</button><button data-theme="crimson">Crimson</button></div><p>Use these controls during your viva to demonstrate responsive UI styling and real-time visual configuration.</p></aside>`);
document.querySelector('#customizer').insertAdjacentHTML('beforeend', `<hr><div class="eyebrow">ARTWORK CONFIGURATOR</div><label>Artwork <select id="artSelect"></select></label><label>Frame colour <input id="frameColor" type="color" value="#4b2719"></label><label>Artwork width <input id="artWidth" type="range" min="2" max="5" step=".1" value="3"><output id="artWidthOut">3.0</output></label><label>Spotlight intensity <input id="artLight" type="range" min="15" max="90" value="52"><output id="artLightOut">52</output></label><p>Choose a painting, then change its real 3D frame, width and light in the scene.</p>`);
const canvas = document.querySelector('#scene');
const gl = canvas.getContext('webgl2');
if (!gl) { document.querySelector('#menu p').textContent = 'WebGL 2 is required. Please use a current desktop browser.'; document.querySelector('#enter').disabled = true; throw Error('WebGL2 unavailable'); }
const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#090b10'); scene.fog = new THREE.Fog('#090b10', 25, 62);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .1, 100); camera.position.set(0, 1.7, -2); scene.add(new THREE.HemisphereLight('#b9c9e5', '#191009', 1.3));
const data = new MuseumBuilder(scene).build();
const artExhibits = data.interactives.filter(item => item.userData.exhibit?.category?.includes('painting') || item.userData.exhibit?.category?.includes('art'));
// A simple animated museum visitor; it pauses at the gallery's viewing positions.
const visitor = new THREE.Group();
const visitorMaterial = new THREE.MeshStandardMaterial({ color: '#324a66', roughness: .7 });
const skin = new THREE.MeshStandardMaterial({ color: '#9c674f', roughness: .8 });
const torso = new THREE.Mesh(new THREE.BoxGeometry(.55, .9, .28), visitorMaterial); torso.position.y = 1.6;
const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), skin); head.position.y = 2.25;
const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(.18, .8, .18), new THREE.MeshStandardMaterial({ color: '#151923', roughness: .8 })); leftLeg.position.set(-.16, .45, 0);
const rightLeg = leftLeg.clone(); rightLeg.position.x = .16;
const leftArm = new THREE.Mesh(new THREE.BoxGeometry(.15, .72, .15), visitorMaterial); leftArm.position.set(-.4, 1.55, 0);
const rightArm = leftArm.clone(); rightArm.position.x = .4;
visitor.add(torso, head, leftLeg, rightLeg, leftArm, rightArm); visitor.position.set(5, 0, -17); visitor.castShadow = true; scene.add(visitor);
const visitorStops = [new THREE.Vector3(8, 0, -18), new THREE.Vector3(17, 0, -18), new THREE.Vector3(24, 0, -18), new THREE.Vector3(17, 0, -15)]; let visitorStop = 0, visitorWait = 0;
const controller = new PlayerController(camera, new Collision(data.bounds));
const flashlight = new THREE.SpotLight(0xe7efff, 0, 14, .45, .5); flashlight.castShadow = true; camera.add(flashlight); camera.add(flashlight.target); flashlight.target.position.set(0, 0, -5);
let playing = false;
const hud = document.querySelector('#hud'), prompt = document.querySelector('#prompt'), panel = document.querySelector('#panel');
const interaction = new Interaction(camera, data.interactives, exhibit => prompt.classList.toggle('show', !!exhibit), exhibit => { if (!exhibit) return; controller.active = false; document.exitPointerLock(); panel.querySelector('h2').textContent = exhibit.name; panel.querySelector('dl').innerHTML = `<dt>PERIOD</dt><dd>${exhibit.period}</dd><dt>MATERIAL</dt><dd>${exhibit.material}</dd><dt>CATEGORY</dt><dd>${exhibit.category}</dd>`; panel.querySelector('p').textContent = exhibit.description; panel.classList.add('show'); });
interaction.onOpen = exhibit => {
  if (!exhibit) return; controller.active = false; document.exitPointerLock();
  const isArt = exhibit.atlas !== undefined;
  panel.querySelector('h2').textContent = exhibit.name;
  panel.querySelector('dl').innerHTML = `<dt>ARTIST</dt><dd>${exhibit.artist || 'Unknown maker'}</dd><dt>YEAR</dt><dd>${exhibit.period}</dd><dt>STYLE</dt><dd>${exhibit.style || exhibit.category}</dd><dt>MEDIUM</dt><dd>${exhibit.material}</dd>`;
  panel.querySelector('p').innerHTML = `${isArt ? `<div class="artPreview art${exhibit.atlas}"></div><label class="zoomLabel">Inspect zoom <input id="artZoom" type="range" min="100" max="240" value="150"></label>` : ''}${exhibit.description}`;
  panel.classList.add('show');
  const zoom = document.querySelector('#artZoom'); if (zoom) zoom.oninput = event => document.querySelector('.artPreview').style.backgroundSize = `${event.target.value}%`;
};
function resumeWalkthrough() { if (playing) canvas.requestPointerLock(); }
function start() { playing = true; document.querySelector('#menu').classList.add('hide'); hud.classList.add('show'); resumeWalkthrough(); }
document.querySelector('#enter').onclick = start;
document.querySelector('#resume').onclick = resumeWalkthrough;
document.querySelector('#restart').onclick = () => { camera.position.set(0, 1.7, -2); resumeWalkthrough(); };
document.querySelector('#exit').onclick = () => { playing = false; document.querySelector('#pause').classList.remove('show'); hud.classList.remove('show'); document.querySelector('#menu').classList.remove('hide'); };
document.querySelectorAll('.x').forEach(button => button.onclick = () => { button.parentElement.classList.remove('show'); resumeWalkthrough(); });
const customizer = document.querySelector('#customizer');
const artSelect = document.querySelector('#artSelect');
artExhibits.forEach((item, index) => artSelect.add(new Option(item.userData.exhibit.name, index)));
function selectedArtwork() { return artExhibits[Number(artSelect.value)]?.userData.artwork; }
function resizeArtwork(width) { const art = selectedArtwork(); if (!art) return; const scale = width / art.width; art.canvas.scale.x = scale; art.mount.scale.x = scale; art.inner.scale.x = scale; document.querySelector('#artWidthOut').textContent = width.toFixed(1); }
artSelect.onchange = () => { const art = selectedArtwork(); if (!art) return; document.querySelector('#artWidth').value = art.width; document.querySelector('#frameColor').value = '#' + art.mount.material.color.getHexString(); document.querySelector('#artLight').value = art.spotlight.intensity; resizeArtwork(art.width); };
document.querySelector('#frameColor').oninput = event => { const art = selectedArtwork(); if (!art) return; art.mount.material.color.set(event.target.value); };
document.querySelector('#artWidth').oninput = event => resizeArtwork(Number(event.target.value));
document.querySelector('#artLight').oninput = event => { const art = selectedArtwork(); if (!art) return; art.spotlight.intensity = Number(event.target.value); document.querySelector('#artLightOut').textContent = event.target.value; };
document.querySelector('#customize').onclick = () => { customizer.classList.add('show'); document.exitPointerLock(); };
customizer.querySelector('.x').onclick = () => { customizer.classList.remove('show'); resumeWalkthrough(); };
document.querySelector('#accent').oninput = event => document.documentElement.style.setProperty('--accent', event.target.value);
document.querySelector('#font').onchange = event => document.body.style.fontFamily = event.target.value;
document.querySelector('#cardWidth').oninput = event => { document.documentElement.style.setProperty('--card-width', `${event.target.value}rem`); document.querySelector('#widthValue').textContent = `${event.target.value}rem`; };
const themeColours = { gold: '#d7a94b', ocean: '#5fc5e5', crimson: '#e36c68' };
customizer.querySelectorAll('[data-theme]').forEach(button => button.onclick = () => { const colour = themeColours[button.dataset.theme]; document.querySelector('#accent').value = colour; document.documentElement.style.setProperty('--accent', colour); });
document.querySelector('#how').onclick = () => showModal('How to play', 'Click Enter, then use WASD to walk and the mouse to look. Aim at a highlighted artefact and press E to read its record. F toggles a flashlight; Esc pauses.');
document.querySelector('#about').onclick = () => showModal('About this project', 'A modular Three.js museum prototype using WebGL 2, PBR materials, shadow mapping, raycasting, collision bounds, and procedural 3D geometry.');
function showModal(title, text) { const modal = document.querySelector('#modal'); modal.querySelector('h2').textContent = title; modal.querySelector('p').textContent = text; modal.classList.add('show'); }
document.addEventListener('pointerlockchange', () => { controller.active = document.pointerLockElement === canvas; if (playing && !controller.active && !panel.classList.contains('show')) document.querySelector('#pause').classList.add('show'); else document.querySelector('#pause').classList.remove('show'); });
addEventListener('keydown', event => { if (event.code === 'KeyF' && playing) flashlight.intensity = flashlight.intensity ? 0 : 35; });
let last = performance.now(), frames = 0, mark = last;
function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; controller.update(dt); if (controller.active) interaction.update(); const { x, z } = camera.position; document.querySelector('#gallery').textContent = z < -5 ? (x < 0 ? 'ANCIENT HISTORY' : 'ART GALLERY') : z > 16 ? 'SPECIAL EXHIBITION' : z > 3 ? 'SCULPTURE COURTYARD' : 'ENTRANCE HALL'; if (++frames && now - mark > 500) { document.querySelector('#fps').textContent = 'FPS ' + Math.round(frames * 1000 / (now - mark)); frames = 0; mark = now; } renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.render(scene, camera); }
function animateVisitor(now) { const target = visitorStops[visitorStop]; const distance = visitor.position.distanceTo(target); if (distance < .18) { visitorWait += .016; visitor.lookAt(target.x, visitor.position.y, target.z - 2); if (visitorWait > 3) { visitorWait = 0; visitorStop = (visitorStop + 1) % visitorStops.length; } } else { visitor.position.lerp(target, .012); visitor.lookAt(target.x, visitor.position.y, target.z); const swing = Math.sin(now * .008) * .55; leftLeg.rotation.x = swing; rightLeg.rotation.x = -swing; leftArm.rotation.x = -swing; rightArm.rotation.x = swing; } requestAnimationFrame(animateVisitor); }
requestAnimationFrame(animateVisitor); requestAnimationFrame(loop);
