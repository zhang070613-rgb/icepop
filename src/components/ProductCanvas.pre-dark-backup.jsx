import { useEffect, useRef } from 'react'
import * as THREE from '../vendor/three.module.min.js'

function roundedRect(w, h, r) {
  const x = -w / 2
  const y = -h / 2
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
  for (let i = 0; i < 1800; i += 1) {
    const v = 205 + Math.floor(Math.random() * 50)
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * .18})`
    const p = Math.random() * 256
    ctx.fillRect(p, Math.random() * 256, 1, 1)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(2.2, 3.1)
  return t
}

const FLAVORS = {
  ruby: { color: '#f44354', core: '#ffacac', accent: '#ffd9e0' },
  lime: { color: '#b8e33b', core: '#ecff9b', accent: '#f8ffd6' },
  ocean: { color: '#36cbe8', core: '#8eeeff', accent: '#ddfbff' },
  grape: { color: '#6d55d9', core: '#baa9ff', accent: '#eeeaff' },
}

export default function ProductCanvas({ flavor = 'ruby', moment = 0 }) {
  const host = useRef(null)
  const runtime = useRef(null)

  useEffect(() => {
    const mount = host.current
    if (!mount) return undefined
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, .1, 100)
    camera.position.set(0, .25, 12)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.26
    mount.appendChild(renderer.domElement)

    const world = new THREE.Group()
    scene.add(world)
    const product = new THREE.Group()
    product.rotation.set(.05, -.34, 0)
    world.add(product)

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

    const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(3.45, 5.1, .78), { depth: .52, bevelEnabled: true, bevelSegments: 8, bevelSize: .15, bevelThickness: .17, curveSegments: 64 })
    bodyGeo.center()
    const frost = makeFrostTexture()
    const shell = new THREE.MeshPhysicalMaterial({ color: FLAVORS.ruby.color, roughness: .26, metalness: 0, clearcoat: 1, clearcoatRoughness: .16, transmission: .08, thickness: 1.5, map: frost })
    const body = new THREE.Mesh(bodyGeo, shell)
    product.add(body)

    const coreGeo = new THREE.ExtrudeGeometry(roundedRect(2.74, 4.37, .56), { depth: .08, bevelEnabled: true, bevelSegments: 5, bevelSize: .11, bevelThickness: .08, curveSegments: 48 })
    coreGeo.center()
    const coreMat = new THREE.MeshPhysicalMaterial({ color: FLAVORS.ruby.core, roughness: .18, clearcoat: 1, clearcoatRoughness: .12, transparent: true, opacity: .58, transmission: .22 })
    const core = new THREE.Mesh(coreGeo, coreMat)
    core.position.z = .42
    product.add(core)

    const highlight = new THREE.Mesh(new THREE.CapsuleGeometry(.18, 2.46, 12, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .25 }))
    highlight.scale.set(.72, 1, .12)
    highlight.position.set(-1.02, .28, .68)
    highlight.rotation.z = -.25
    product.add(highlight)

    const lowerHighlight = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .75, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .22 }))
    lowerHighlight.scale.set(.8, 1, .1)
    lowerHighlight.position.set(.72, -1.3, .69)
    lowerHighlight.rotation.z = .42
    product.add(lowerHighlight)

    const stick = new THREE.Mesh(new THREE.CylinderGeometry(.24, .28, 3.6, 32), new THREE.MeshPhysicalMaterial({ color: '#f6dcae', roughness: .48, clearcoat: .24 }))
    stick.position.set(0, -4.42, -.08)
    product.add(stick)

    const stamp = new THREE.Mesh(new THREE.TorusGeometry(.52, .025, 8, 64), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .32 }))
    stamp.position.set(0, -.15, .7)
    product.add(stamp)

    const iceDots = new THREE.Group()
    const dotMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .34 })
    for (let i = 0; i < 46; i += 1) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.018 + Math.random() * .032, 8, 8), dotMat)
      dot.position.set((Math.random() - .5) * 2.8, (Math.random() - .5) * 4.3, .73)
      iceDots.add(dot)
    }
    product.add(iceDots)

    const orbit = new THREE.Mesh(new THREE.TorusGeometry(4.1, .012, 8, 128), new THREE.MeshBasicMaterial({ color: '#cfeeff', transparent: true, opacity: .32 }))
    orbit.rotation.x = Math.PI / 2.06
    orbit.position.z = -1.4
    world.add(orbit)

    const fieldGeo = new THREE.BufferGeometry()
    const pts = []
    for (let i = 0; i < 450; i += 1) {
      const a = Math.random() * Math.PI * 2
      const r = 3.1 + Math.random() * 3.2
      pts.push(Math.cos(a) * r, (Math.random() - .5) * 10, Math.sin(a) * 1.5 - 1)
    }
    fieldGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    const particleMat = new THREE.PointsMaterial({ color: '#dff8ff', size: .028, transparent: true, opacity: .65 })
    const field = new THREE.Points(fieldGeo, particleMat)
    scene.add(field)

    const drag = { active: false, x: 0, y: 0, rx: product.rotation.x, ry: product.rotation.y }
    const target = { rx: product.rotation.x, ry: product.rotation.y, z: 12, y: .25 }
    let pulse = 0
    let raf = 0
    const clock = new THREE.Clock()
    const down = (e) => { drag.active = true; drag.x = e.clientX; drag.y = e.clientY; mount.classList.add('dragging') }
    const move = (e) => { if (!drag.active) return; target.ry += (e.clientX - drag.x) * .011; target.rx += (e.clientY - drag.y) * .006; target.rx = THREE.MathUtils.clamp(target.rx, -.45, .55); drag.x = e.clientX; drag.y = e.clientY }
    const up = () => { drag.active = false; mount.classList.remove('dragging') }
    const wheel = (e) => { target.z = THREE.MathUtils.clamp(target.z + e.deltaY * .0045, 8.5, 14) }
    mount.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    mount.addEventListener('wheel', wheel, { passive: true })

    const resize = () => { const r = mount.getBoundingClientRect(); camera.aspect = r.width / Math.max(r.height, 1); camera.updateProjectionMatrix(); renderer.setSize(r.width, r.height, false) }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()
    const loop = () => {
      const t = clock.getElapsedTime()
      product.rotation.x += (target.rx - product.rotation.x) * .07
      product.rotation.y += (target.ry - product.rotation.y) * .07
      product.position.y = Math.sin(t * 1.15) * .08
      product.scale.setScalar(1 + pulse * .035)
      pulse *= .9
      camera.position.z += (target.z - camera.position.z) * .075
      camera.position.y += (target.y - camera.position.y) * .075
      field.rotation.y = t * .025
      orbit.rotation.z += .0018
      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    loop()

    runtime.current = { shell, coreMat, particleMat, target, product, orbit, trigger: () => { pulse = 1 } }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mount.removeEventListener('pointerdown', down); mount.removeEventListener('wheel', wheel); removeEventListener('pointermove', move); removeEventListener('pointerup', up); bodyGeo.dispose(); coreGeo.dispose(); frost.dispose(); shell.dispose(); coreMat.dispose(); dotMat.dispose(); fieldGeo.dispose(); particleMat.dispose(); renderer.dispose(); renderer.domElement.remove() }
  }, [])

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
    if (moment === 0) { r.target.z = 12; r.target.y = .25; r.target.rx = .05; r.target.ry = -.34; r.orbit.visible = true }
    if (moment === 1) { r.target.z = 9.1; r.target.y = .1; r.target.rx = -.12; r.target.ry = .22; r.orbit.visible = false }
    if (moment === 2) { r.target.z = 10.4; r.target.y = -.45; r.target.rx = .34; r.target.ry = -.58; r.orbit.visible = true }
    r.trigger()
  }, [moment])

  return <div className="product-canvas" ref={host} aria-label="Interactive 3D Ice Pop product model" />
}
