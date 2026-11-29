<template>
  <div ref="container" class="relative select-none touch-none" :class="dragging ? 'cursor-grabbing' : 'cursor-grab'">
    <canvas ref="canvas" class="block w-full h-full transition-opacity duration-700" :class="ready ? 'opacity-100' : 'opacity-0'" aria-hidden="true"></canvas>
  </div>
</template>

<script setup>
// Code-generated 3D scene for the Hero (no external 3D assets).
// - A faceted emerald gem inside a glowing wireframe shell, ringed by orbiting particles
// - Leans toward the mouse; drag to spin (with inertia)
// - three.js is loaded lazily so it never blocks the first paint
// - Pauses when off-screen / tab hidden; static frame for reduced-motion users
import { ref, onMounted, onBeforeUnmount } from 'vue'

const container = ref(null)
const canvas = ref(null)
const ready = ref(false)
const dragging = ref(false)

let cleanup = () => {}

onMounted(async () => {
  let THREE
  try {
    THREE = await import('three')
  } catch {
    return // network issue: just show nothing
  }
  if (!canvas.value) return // unmounted while loading

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch {
    return // WebGL not available
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---------- Scene ----------
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.set(0, 0, 7.5)

  scene.add(new THREE.AmbientLight(0xffffff, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(3, 4, 5)
  scene.add(key)
  const rimCyan = new THREE.PointLight(0x22d3ee, 30, 20)
  rimCyan.position.set(-4, -2, 2)
  scene.add(rimCyan)
  const rimGreen = new THREE.PointLight(0x34d399, 25, 20)
  rimGreen.position.set(4, -3, -2)
  scene.add(rimGreen)

  const root = new THREE.Group() // follows mouse / drag
  scene.add(root)
  const spin = new THREE.Group() // constant slow spin
  root.add(spin)

  // Inner gem
  const gemGeo = new THREE.IcosahedronGeometry(1.05, 0)
  const gemMat = new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.35, roughness: 0.25, flatShading: true })
  const gem = new THREE.Mesh(gemGeo, gemMat)
  spin.add(gem)

  // Wireframe shell
  const shellGeo = new THREE.IcosahedronGeometry(1.75, 1)
  const edgesGeo = new THREE.EdgesGeometry(shellGeo)
  const shellMat = new THREE.LineBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.55 })
  const shell = new THREE.LineSegments(edgesGeo, shellMat)
  spin.add(shell)

  // Glowing nodes on the shell's vertices
  const nodeGeo = new THREE.BufferGeometry()
  nodeGeo.setAttribute('position', shellGeo.getAttribute('position').clone())
  const nodeMat = new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false })
  const nodes = new THREE.Points(nodeGeo, nodeMat)
  spin.add(nodes)

  // Orbiting particle ring (emerald → cyan gradient)
  const COUNT = 700
  const pos = new Float32Array(COUNT * 3)
  const col = new Float32Array(COUNT * 3)
  const cA = new THREE.Color(0x34d399)
  const cB = new THREE.Color(0x22d3ee)
  for (let i = 0; i < COUNT; i++) {
    const a = Math.random() * Math.PI * 2
    const r = 2.35 + (Math.random() - 0.5) * 0.7
    pos[i * 3] = Math.cos(a) * r
    pos[i * 3 + 1] = (Math.random() - 0.5) * 0.25
    pos[i * 3 + 2] = Math.sin(a) * r
    const c = cA.clone().lerp(cB, (Math.sin(a) + 1) / 2)
    col.set([c.r, c.g, c.b], i * 3)
  }
  const ringGeo = new THREE.BufferGeometry()
  ringGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  ringGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const ringMat = new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false })
  const ring = new THREE.Points(ringGeo, ringMat)
  ring.rotation.x = 0.45
  ring.rotation.z = -0.2
  root.add(ring)

  // ---------- Sizing ----------
  function resize() {
    const { clientWidth: w, clientHeight: h } = container.value
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container.value)
  resize()

  // ---------- Interaction ----------
  const mouse = { x: 0, y: 0 }          // -1..1 across the window
  const drag = { active: false, lastX: 0, lastY: 0, vx: 0, vy: 0 }
  const user = { x: 0, y: 0 }           // accumulated drag rotation

  const onWindowMove = (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  const onDown = (e) => {
    drag.active = true
    dragging.value = true
    drag.lastX = e.clientX
    drag.lastY = e.clientY
    container.value.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e) => {
    if (!drag.active) return
    drag.vx = (e.clientX - drag.lastX) * 0.008
    drag.vy = (e.clientY - drag.lastY) * 0.008
    user.y += drag.vx
    user.x += drag.vy
    drag.lastX = e.clientX
    drag.lastY = e.clientY
    if (reducedMotion) render()
  }
  const onUp = () => {
    drag.active = false
    dragging.value = false
  }

  window.addEventListener('pointermove', onWindowMove, { passive: true })
  container.value.addEventListener('pointerdown', onDown)
  container.value.addEventListener('pointermove', onMove)
  container.value.addEventListener('pointerup', onUp)
  container.value.addEventListener('pointercancel', onUp)

  // ---------- Loop ----------
  // Simple frame timer (THREE.Clock is deprecated)
  let last = performance.now()
  let elapsed = 0
  let raf = 0
  let visible = true
  let introT = reducedMotion ? 1 : 0

  function render() {
    root.rotation.x = user.x
    root.rotation.y = user.y
    renderer.render(scene, camera)
  }

  function frame() {
    raf = requestAnimationFrame(frame)
    const now = performance.now()
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    elapsed += dt
    const t = elapsed

    // Intro: scale up with a soft overshoot
    if (introT < 1) {
      introT = Math.min(introT + dt / 1.4, 1)
      const k = 1 - Math.pow(1 - introT, 3)
      const s = k + Math.sin(k * Math.PI) * 0.08
      root.scale.setScalar(Math.max(s, 0.001))
    }

    spin.rotation.y += dt * 0.25
    spin.rotation.x += dt * 0.08
    gem.rotation.y -= dt * 0.5
    ring.rotation.y += dt * 0.12
    root.position.y = Math.sin(t * 1.1) * 0.08

    // Drag inertia
    if (!drag.active) {
      user.y += drag.vx
      user.x += drag.vy
      drag.vx *= 0.94
      drag.vy *= 0.94
      user.x *= 0.98 // ease back toward upright
    }

    // Lean toward the mouse (smoothed)
    const targetX = user.x + mouse.y * 0.25
    const targetY = user.y + mouse.x * 0.35
    root.rotation.x += (targetX - root.rotation.x) * 0.06
    root.rotation.y += (targetY - root.rotation.y) * 0.06

    renderer.render(scene, camera)
  }

  function start() {
    if (reducedMotion || raf) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
  }

  // Pause when scrolled away or tab hidden
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    visible && !document.hidden ? start() : stop()
  })
  io.observe(container.value)
  const onVisibility = () => (visible && !document.hidden ? start() : stop())
  document.addEventListener('visibilitychange', onVisibility)

  if (reducedMotion) render()
  else start()
  ready.value = true

  cleanup = () => {
    stop()
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pointermove', onWindowMove)
    ;[gemGeo, shellGeo, edgesGeo, nodeGeo, ringGeo].forEach((g) => g.dispose())
    ;[gemMat, shellMat, nodeMat, ringMat].forEach((m) => m.dispose())
    renderer.dispose()
  }
})

onBeforeUnmount(() => cleanup())
</script>
