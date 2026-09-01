/** Transfor Objects. All clases that inherit from the Object3D possess those properties like Perspective Camera or Mesh. 
 * Position
 * Scale
 * Rotation
 * Quartenion
 * 
 * Those properties will be compiled in matrices
 */

import * as THREE from 'three'

/**
 * Sizes
 */
const sizes = {
    width: 600,
    height: 600
}

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.set(1,1,3)
scene.add(camera)

/**
 * Objects
 * `position` inherit from Vector3 which has many useful methods, such as
 * `.set()`
 * `.length()` to get the length of a vector form the origin
 * `distanceTo()` to get the distance from another object
 * `normalize()` to normaliza the length of the vector
 */
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Position
mesh.position.set(.5, 1.3, 0)
console.log(mesh.position.length());
console.log(mesh.position.distanceTo(camera.position));
console.log(mesh.position.normalize());
console.log(mesh.position.length());

// Scale
mesh.scale.set(2, 0.5, 0.5)

// Rotation: can be done with 'rotation' or quaternion. Tough inherits from 'Euler', not Vector as the previous properties
mesh.rotation.reorder('YXZ')
mesh.rotation.y = Math.PI / 4
mesh.rotation.x= Math.PI / 2
// 'quaternion' also expresses rotation, but in a more matematical way. 

/** Look at method
 * Object3D instances have a 'lookAt()' method which rotates the object so that its -z faces the target you provided (the target must be a Vector3)
 */
camera.lookAt(mesh.position)

/** Axes Helper
 * An acis object to visualize the 3 axes in a simple way.
 */
const axesHelper = new THREE.AxesHelper(3)
scene.add(axesHelper)

/** Scene Graph
 * You can use Groups to position the elements/ojects, thus creating a 'Scene Graph' that allows you to permorf transformation to all elements within the group, instead of doing it individually
 */
const group = new THREE.Group()
scene.add(group)
group.scale.set(0.5,3,1)
group.position.set(0,1,0);

const cubeA = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0x0022f2})
)
group.add(cubeA)

const cubeB = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0x0022f2})
)
cubeB.position.set(2,0,0)
group.add(cubeB)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)