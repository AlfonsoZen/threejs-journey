import * as THREE from 'three'
import { Timer } from 'three/addons/misc/Timer.js'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: 600,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

/** Animations
 * Can be done using Date, or Clocl as well
 */

// let time = Date.now()
const clock = new Timer()

const tick = () => {
    // Time
    // const currentTime = Date.now()
    // const deltaTime = currentTime - time
    // time = currentTime    
    
    // Clock
    const elapsedTime = clock.getElapsed()
    clock.update()
    
    // Update Objects
    mesh.rotation.y = elapsedTime * Math.PI
    camera.position.y = 2 * Math.sin(elapsedTime)
    camera.position.x = Math.cos(elapsedTime)
    camera.lookAt(mesh.position)
    // mesh.rotation.z = elapsedTime
    
    // Renderer
    renderer.render(scene, camera)
    
    // Request animation frame: Its purpose is to call the function provided on the next frame
    window.requestAnimationFrame(tick)
}
tick()