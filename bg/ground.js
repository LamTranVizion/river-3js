// import * as THREE from "three";

// const tloader = new THREE.TextureLoader();
// let s = 1;

// // const colorMap = tloader.load("./colorMap.jpg");
// // colorMap.wrapS = colorMap.wrapT = THREE.RepeatWrapping;
// // colorMap.repeat.set(s, s);

// // const dispMap = tloader.load("./bg/river/test.png");
// // dispMap.wrapS = dispMap.wrapT = THREE.RepeatWrapping;
// // dispMap.repeat.set(s, s);

// // const normMap = tloader.load("./normMap.jpg");
// // normMap.wrapS = normMap.wrapT = THREE.RepeatWrapping;
// // normMap.repeat.set(s, s);

// // const roughMap = tloader.load("./roughMap.jpg");
// // roughMap.wrapS = roughMap.wrapT = THREE.RepeatWrapping;
// // roughMap.repeat.set(s, s);

// // const aoMap = tloader.load("./aoMap.jpg");
// // aoMap.wrapS = aoMap.wrapT = THREE.RepeatWrapping;
// // aoMap.repeat.set(s, s);

// const groundGeomestry = new THREE.PlaneGeometry(20, 40);
// groundGeomestry.attributes.uv2 = groundGeomestry.attributes.uv;

// const groundMaterial = new THREE.MeshStandardMaterial({
//   // map: colorMap,
//   // displacementMap: dispMap,
//   // displacementScale: 2,
//   // normalMap: normMap,
//   // roughnessMap: roughMap,
//   // roughness: 1,
//   // aoMap: aoMap,
// });

// export const ground = new THREE.Mesh(groundGeomestry, groundMaterial);
// ground.rotation.x = -Math.PI / 2;
// ground.position.set(0, 0, 0);
