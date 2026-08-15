import { useEffect, useRef } from 'react'
import * as THREE from '../vendor/three.module.min.js'

function roundedRect(w, h, r) {
  const x = -w / 2, y = -h / 2
  const s = new THREE.Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function makeFrostTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 1600; i += 1) {
    const v = 200 + Math.floor(Math.random() * 55)
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * .16})`
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 1)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(2.2, 3.1)
  return t
}

const FLAVORS = {
  ruby: { color: '#e8454f', core: '#ffc4c9', accent: '#ff7a2e' },
  lime: { color: '#a8d832', core: '#eeff9b', accent: '#3fffd6' },
  ocean: { color: '#2fb9e0', core: '#8eeeff', accent: '#6b4eff' },
  grape: { color: '#5f4ad1', core: '#c3b6ff', accent: '#ff6f3f' },
}

const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const lerp = (a, b, t) => a + (b - a) * t

export default function ProductCanvas({ flavor = 'ruby', moment = 0, dark = false, scroll = null, intro = false, onIntroDone = null }) {
  const host = useRef(null)
  const runtime = useRef(null)

  useEffect(() => {
    const mount = host.current
    if (!mount) return undefined
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, .1, 100)
    camera.position.set(0, .25, 12)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = dark ? 1.42 : 1.26
    mount.appendChild(renderer.domElement)

    const world = new THREE.Group()
    scene.add(world)
    const product = new THREE.Group()
    product.rotation.set(.05, -.34, 0)
    world.add(product)

    let lights = null
    if (dark) {
      const hemi = new THREE.HemisphereLight(0x223344, 0x000000, .55)
      scene.add(hemi)
      const rimWarm = new THREE.DirectionalLight(0xff7a2e, 10)
      rimWarm.position.set(-3.4, 4.2, 6)
      scene.add(rimWarm)
      const rimCool = new THREE.DirectionalLight(0xbfe8ff, 11)
      rimCool.position.set(3.2, -1.8, -6)
      scene.add(rimCool)
      const top = new THREE.PointLight(0xffffff, 4.5, 24)
      top.position.set(0, 6, 4)
      scene.add(top)
      const floor = new THREE.PointLight(0xffffff, 1.8, 16)
      floor.position.set(0, -6, 2)
      scene.add(floor)
      lights = { hemi, rimWarm, rimCool, top, floor }
    } else {
      scene.add(new THREE.HemisphereLight(0xffffff, 0x172332, 2.4))
      const key = new THREE.DirectionalLight(0xffffff, 5.1)
      key.position.set(5, 6, 8)
      scene.add(key)
      const side = new THREE.PointLight(0xbcecff, 7, 20)
      side.position.set(-5, 1, 5)
      scene.add(side)
      const back = new THREE.PointLight(0xffd1da, 4, 18)
      back.position.set(2, -4, -4)
      scene.add(back)
    }

    const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(3.45, 5.1, .78), { depth: .52, bevelEnabled: true, bevelSegments: 8, bevelSize: .15, bevelThickness: .17, curveSegments: 64 })
    bodyGeo.center()
    const frost = makeFrostTexture()
    const shell = new THREE.MeshPhysicalMaterial(
      dark
        ? { color: FLAVORS.ruby.color, metalness: .62, roughness: .24, clearcoat: 1, clearcoatRoughness: .1, transmission: 0, opacity: .93, transparent: true, map: frost, envMapIntensity: 1.15 }
        : { color: FLAVORS.ruby.color, roughness: .26, metalness: 0, clearcoat: 1, clearcoatRoughness: .16, transmission: 0, opacity: .97, transparent: true, map: frost }
    )
    const body = new THREE.Mesh(bodyGeo, shell)
    product.add(body)

    const coreGeo = new THREE.ExtrudeGeometry(roundedRect(2.74, 4.37, .56), { depth: .08, bevelEnabled: true, bevelSegments: 5, bevelSize: .11, bevelThickness: .08, curveSegments: 48 })
    coreGeo.center()
    const coreMat = new THREE.MeshPhysicalMaterial(
      dark
        ? { color: FLAVORS.ruby.core, roughness: .22, transmission: 0, opacity: .62, transparent: true, clearcoat: 1, clearcoatRoughness: .08 }
        : { color: FLAVORS.ruby.core, roughness: .2, clearcoat: 1, clearcoatRoughness: .12, transparent: true, opacity: .62 }
    )
    const core = new THREE.Mesh(coreGeo, coreMat)
    core.position.z = .42
    product.add(core)

    const highlight = new THREE.Mesh(new THREE.CapsuleGeometry(.18, 2.46, 12, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: dark ? .5 : .25 }))
    highlight.scale.set(.72, 1, .12)
    highlight.position.set(-1.02, .28, .68)
    highlight.rotation.z = -.25
    product.add(highlight)

    const lowerHighlight = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .75, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: dark ? .38 : .22 }))
    lowerHighlight.scale.set(.8, 1, .1)
    lowerHighlight.position.set(.72, -1.3, .69)
    lowerHighlight.rotation.z = .42
    product.add(lowerHighlight)

    const stick = new THREE.Mesh(new THREE.CylinderGeometry(.24, .28, 3.6, 32), new THREE.MeshPhysicalMaterial({ color: '#e6c49a', roughness: .44, clearcoat: .2, metalness: .08 }))
    stick.position.set(0, -4.42, -.08)
    product.add(stick)

    const stamp = new THREE.Mesh(new THREE.TorusGeometry(.52, .025, 8, 64), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: dark ? .55 : .32 }))
    stamp.position.set(0, -.15, .7)
    product.add(stamp)

    const iceDots = new THREE.Group()
    const dotMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: dark ? .5 : .34 })
    for (let i = 0; i < 46; i += 1) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.018 + Math.random() * .032, 8, 8), dotMat)
      dot.position.set((Math.random() - .5) * 2.8, (Math.random() - .5) * 4.3, .73)
      iceDots.add(dot)
    }
    product.add(iceDots)

    const orbit = new THREE.Mesh(new THREE.TorusGeometry(4.1, .012, 8, 128), new THREE.MeshBasicMaterial({ color: dark ? '#8fb4ff' : '#cfeeff', transparent: true, opacity: dark ? .45 : .32 }))
    orbit.rotation.x = Math.PI / 2.06
    orbit.position.z = -1.4
    world.add(orbit)

    const fieldGeo = new THREE.BufferGeometry()
    const pts = []
    for (let i = 0; i < 170; i += 1) {
      const a = Math.random() * Math.PI * 2
      const r = 3.1 + Math.random() * 3.2
      pts.push(Math.cos(a) * r, (Math.random() - .5) * 10, Math.sin(a) * 1.5 - 1)
    }
    fieldGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    const particleMat = new THREE.PointsMaterial({ color: dark ? '#aac6ff' : '#dff8ff', size: .028, transparent: true, opacity: dark ? .5 : .65 })
    const field = new THREE.Points(fieldGeo, particleMat)
    scene.add(field)

    const drag = { active: false, x: 0, y: 0 }
    const target = { rx: .05, ry: -.34, z: 12, y: .25 }
    const scrollBase = { ry: -.34 }
    let pulse = 0
    let raf = 0
    const clock = new THREE.Clock()
    const introRef = { start: 0, done: false }
    const down = (e) => { if (introRef.done === false) return; drag.active = true; drag.x = e.clientX; drag.y = e.clientY; mount.classList.add('dragging') }
    const move = (e) => {
      if (!drag.active) return
      target.ry += (e.clientX - drag.x) * .011
      target.rx = THREE.MathUtils.clamp(target.rx + (e.clientY - drag.y) * .006, -.45, .55)
      drag.x = e.clientX; drag.y = e.clientY
    }
    const up = () => { if (drag.active) scrollBase.ry = target.ry; drag.active = false; mount.classList.remove('dragging') }
    const wheel = (e) => { if (introRef.done === false) return; target.z = THREE.MathUtils.clamp(target.z + e.deltaY * .0045, 8.5, 14) }
    mount.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    mount.addEventListener('wheel', wheel, { passive: true })

    const resize = () => { const r = mount.getBoundingClientRect(); camera.aspect = r.width / Math.max(r.height, 1); camera.updateProjectionMatrix(); renderer.setSize(r.width, r.height, false) }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()
    let paused = false
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        paused = !entry.isIntersecting
        if (!paused) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
      })
    }, { threshold: 0.18 })
    io.observe(mount)
    const loop = () => {
      if (paused) return
      const t = clock.getElapsedTime()
      if (intro && !introRef.done) {
        if (introRef.start === 0) introRef.start = t
        orbit.visible = false
        const raw = (t - introRef.start) / 3.4
        const p = Math.min(Math.max(raw, 0), 1)
        const e = easeOut(p)
        camera.position.set(lerp(0, 0, e), lerp(-3.6, 0.25, e), lerp(4.4, 12, e))
        camera.lookAt(0, 0.15, 0)
        product.rotation.y = lerp(-2.6, -.34, e)
        product.rotation.x = lerp(-.34, .05, e)
        product.position.y = lerp(-1.35, 0, e) + Math.sin(t * 1.15) * .02
        product.scale.setScalar(lerp(1.22, 1, e))
        if (lights) {
          lights.rimWarm.intensity = 10 * e
          lights.rimCool.intensity = 11 * e
          lights.top.intensity = 4.5 * e
          lights.hemi.intensity = .55 * e
        }
        field.rotation.y = t * .025
        orbit.rotation.z += .0018
        renderer.render(scene, camera)
        if (p >= 1) { introRef.done = true; onIntroDone?.() }
        raf = requestAnimationFrame(loop)
        return
      }
      let progress = 0
      if (scroll && !drag.active) {
        const vh = Math.max(window.innerHeight, 1)
        const from = (scroll.from ?? 0) * vh
        const to = (scroll.to ?? 1.2) * vh
        progress = THREE.MathUtils.clamp((window.scrollY - from) / Math.max(to - from, 1), 0, 1)
        const turn = scroll.turn ?? Math.PI * 1.6
        const zoom = scroll.zoom ?? 3.4
        const tilt = scroll.tilt ?? .22
        target.ry = scrollBase.ry + progress * turn
        target.z = 12 - progress * zoom
        target.y = .25 - progress * .55
        target.rx = .05 + progress * tilt
      }
      product.rotation.x += (target.rx - product.rotation.x) * .055
      product.rotation.y += (target.ry - product.rotation.y) * .055
      product.position.y = Math.sin(t * 1.15) * .08
      product.scale.setScalar(1 + pulse * .035)
      pulse *= .9
      camera.position.z += (target.z - camera.position.z) * .06
      camera.position.y += (target.y - camera.position.y) * .06
      field.rotation.y = t * .025
      orbit.rotation.z += .0018
      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    loop()

    runtime.current = { shell, coreMat, particleMat, target, orbit, trigger: () => { pulse = 1 } }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mount.removeEventListener('pointerdown', down); mount.removeEventListener('wheel', wheel); removeEventListener('pointermove', move); removeEventListener('pointerup', up); bodyGeo.dispose(); coreGeo.dispose(); frost.dispose(); shell.dispose(); coreMat.dispose(); dotMat.dispose(); fieldGeo.dispose(); particleMat.dispose(); renderer.dispose(); renderer.domElement.remove() }
  }, [dark, scroll, intro, onIntroDone])

  useEffect(() => {
    const r = runtime.current
    if (!r) return
    const f = FLAVORS[flavor] || FLAVORS.ruby
    r.shell.color.set(f.color)
    r.coreMat.color.set(f.core)
    r.particleMat.color.set(f.accent)
    r.trigger()
  }, [flavor])

  useEffect(() => {
    const r = runtime.current
    if (!r) return
    if (intro) { r.orbit.visible = false; return }
    if (scroll || intro) return
    if (moment === 0) { r.target.z = 12; r.target.y = .25; r.target.rx = .05; r.target.ry = -.34; r.orbit.visible = true }
    if (moment === 1) { r.target.z = 9.1; r.target.y = .1; r.target.rx = -.12; r.target.ry = .22; r.orbit.visible = false }
    if (moment === 2) { r.target.z = 10.4; r.target.y = -.45; r.target.rx = .34; r.target.ry = -.58; r.orbit.visible = true }
    r.trigger()
  }, [moment, scroll, intro])

  return <div className="product-canvas" ref={host} aria-label="Interactive 3D Ice Pop product model" />
}
