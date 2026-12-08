import * as THREE from 'three';
export const mats={
 marble:new THREE.MeshStandardMaterial({color:0xbfc6c6,roughness:.16,metalness:.08}),
 wall:new THREE.MeshStandardMaterial({color:0x282a31,roughness:.82}),
 wood:new THREE.MeshStandardMaterial({color:0x4b2719,roughness:.48}),
 bronze:new THREE.MeshStandardMaterial({color:0x643f26,metalness:.82,roughness:.24}),
 gold:new THREE.MeshStandardMaterial({color:0xd7a94b,metalness:.9,roughness:.2}),
 stone:new THREE.MeshStandardMaterial({color:0xc8c1b3,roughness:.73}),
 glass:new THREE.MeshPhysicalMaterial({color:0xbfe7f4,metalness:.05,roughness:.05,transmission:.22,transparent:true,opacity:.38,side:THREE.DoubleSide}),
 canvas:new THREE.MeshStandardMaterial({color:0x5c718c,roughness:.72}),
 dark:new THREE.MeshStandardMaterial({color:0x101216,roughness:.35,metalness:.25})
};
