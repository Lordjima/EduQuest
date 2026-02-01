<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue"
import * as THREE from "three"

let renderer: THREE.WebGLRenderer
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let particles: THREE.Points
let animationId = 0

const container = ref<HTMLDivElement | null>(null)

onMounted(() => {
  if (!container.value) return

  /* SCENE SETUP */
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.z = 2.5

  renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  container.value.appendChild(renderer.domElement)

  /* PARTICLES */
  const particlesCount = 2000
  const positions = new Float32Array(particlesCount * 3)

  for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 4 // spread
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

  const material = new THREE.PointsMaterial({
    color: 0x06b6d4,
    size: 0.01,
  })

  particles = new THREE.Points(geometry, material)
  scene.add(particles)

  /* ANIMATION */
  const animate = () => {
    animationId = requestAnimationFrame(animate)

    particles.rotation.x += 0.0007
    particles.rotation.y += 0.0004

    renderer.render(scene, camera)
  }

  animate()

  /* RESPONSIVE */
  window.addEventListener("resize", onResize)
})

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  renderer.dispose()
  window.removeEventListener("resize", onResize)
})
</script>

<template>
  <div ref="container" class="particles-container"></div>
</template>

<style scoped>
.particles-container {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
</style>
