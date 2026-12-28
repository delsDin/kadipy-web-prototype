import * as THREE from 'three'

function createSeedGeometry() {
  const geometry = new THREE.SphereGeometry(1, 112, 96)
  const points = geometry.attributes.position
  const colors: number[] = []
  const dark = new THREE.Color('#3a643c')
  const light = new THREE.Color('#a8b969')
  const seam = new THREE.Color('#c2b16b')
  const shadow = new THREE.Color('#263f2a')
  const color = new THREE.Color()
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), y = points.getY(i), z = points.getZ(i)
    const theta = Math.atan2(x, z)
    const seamCenter = .18 + .24 * Math.sin(y * 2.4)
    const distance = Math.atan2(Math.sin(theta - seamCenter), Math.cos(theta - seamCenter))
    const split = Math.exp(-Math.pow(distance / .18, 2)) * Math.pow(1 - y * y, .65)
    const ridges = Math.sin(theta * 36 + y * 7 + Math.sin(y * 5) * 1.1) * (1 - y * y)
    const grain = Math.sin(x * 139 + y * 144) * Math.cos(z * 167 - x * 29)
    const ripple = .009 * ridges + .003 * grain
    const curl = .29 * (y*y - .4) - .13 * y
    points.setXYZ(i, x * (.78 + .11 * y + ripple) + curl, y * 1.43 + .07 * x, z * (.58 - split * .19 + ripple) - y * .085)
    color.copy(dark).lerp(light, THREE.MathUtils.clamp(.48 + .20 * y - .18 * x + ridges * .085 + grain * .09 + .045 * Math.sin(theta * 7 + y * 19), 0, 1))
    const grooveEdge = Math.exp(-Math.pow((distance + .075) / .043, 2)) * (1 - y*y)
    color.lerp(shadow, split * .83).lerp(seam, grooveEdge * .98)
    colors.push(color.r, color.g, color.b)
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}

export function mountSeed(host: HTMLElement, onReady: (ready: boolean) => void, input: { x: number; y: number }, initiallyPaused: boolean) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-3, 3, 2.35, -2.35, .1, 20)
  camera.position.z = 8
  const geometry = createSeedGeometry()
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .58 })
  const seed = new THREE.Mesh(geometry, material)
  const tilt = new THREE.Group()
  tilt.rotation.z = -.63
  tilt.position.y = .13
  tilt.add(seed)
  scene.add(tilt, new THREE.HemisphereLight('#fff4dd', '#739173', 1.15))
  const key = new THREE.DirectionalLight('#fff2d5', 2.45)
  key.position.set(-3.5, 5, 4)
  const fill = new THREE.DirectionalLight('#e3f3d4', 1.28)
  fill.position.set(3, 2, -4)
  scene.add(key, fill)
  const canvas = renderer.domElement
  host.append(canvas)
  let visible = false
  let paused = initiallyPaused
  let lost = false
  let disposed = false
  let painted = false
  let needsPaint = true
  let width = 0, height = 0
  let frame: number | null = null
  let elapsed = 0
  let last = 0
  let x = 0, y = 0
  const canPaint = () => !disposed && visible && !document.hidden && !lost
  const canAnimate = () => canPaint() && !paused && width > 0 && height > 0
  const stop = () => {
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    last = 0
  }
  const animate = (now: number) => {
    frame = null
    if (!canAnimate()) { stop(); return }
    if (!last) last = now
    if (now - last >= 31) {
      const delta = Math.min(now - last, 48)
      last = now
      elapsed += delta
      x = THREE.MathUtils.damp(x, input.x, 4.5, delta / 1000)
      y = THREE.MathUtils.damp(y, input.y, 4.5, delta / 1000)
      seed.rotation.y = .18 + elapsed * .000103 + x * .2
      seed.rotation.x = .09 + Math.sin(elapsed * .00065) * .07 + y * .13
      tilt.position.x = x * .11
      tilt.position.y = .13 + Math.sin(elapsed * .00102) * .07 - y * .12
      renderer.render(scene, camera)
    }
    if (canAnimate() && frame === null) frame = requestAnimationFrame(animate)
  }
  const sync = () => {
    if (!canPaint()) { stop(); return }
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) { stop(); return }
    if (width !== w || height !== h) {
      width = w
      height = h
      camera.left = -2.35 * w / h
      camera.right = 2.35 * w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      needsPaint = true
    }
    // Resizing or restoring a paused canvas needs one still frame, not a loop.
    if (needsPaint) {
      needsPaint = false
      renderer.render(scene, camera)
      if (!painted) { painted = true; onReady(true) }
    }
    if (!canAnimate()) stop()
    else if (frame === null) frame = requestAnimationFrame(animate)
  }
  const contextLost = (event: Event) => {
    if (disposed) return
    event.preventDefault()
    lost = true
    painted = false
    needsPaint = true
    stop()
    onReady(false)
  }
  const contextRestored = () => { lost = false; sync() }
  canvas.addEventListener('webglcontextlost', contextLost)
  canvas.addEventListener('webglcontextrestored', contextRestored)
  document.addEventListener('visibilitychange', sync)
  const size = new ResizeObserver(sync)
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  size.observe(host)
  intersection.observe(host)
  return {
    setPaused(value: boolean) {
      paused = value
      sync()
    },
    dispose() {
      if (disposed) return
      disposed = true
      stop()
      size.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', sync)
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
