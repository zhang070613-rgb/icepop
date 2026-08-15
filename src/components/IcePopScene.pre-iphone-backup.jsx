import { useEffect, useRef } from 'react'
import * as THREE from '../vendor/three.module.min.js'

function roundedRectShape(width, height, radius) {
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)
  const s = new THREE.Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + width - r, y)
  s.quadraticCurveTo(x + width, y, x + width, y + r)
  s.lineTo(x + width, y + height - r)
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  s.lineTo(x + r, y + height)
  s.quadraticCurveTo(x, y + height, x, y + height - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

export default function IcePopScene({ tone = '#ff594f', command = { action: 'idle' } }) {
  const host = useRef(null)
  const state = useRef(null)

  useEffect(() => {
    const mount = host.current
    if (!mount) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.set(0, 0.15, 11)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    mount.appendChild(renderer.domElement)

    const product = new THREE.Group()
    product.rotation.set(0.1, -0.38, 0)
    scene.add(product)

    const key = new THREE.DirectionalLight(0xffd6c6, 4.8)
    key.position.set(4, 6, 7)
    scene.add(key)
    const cool = new THREE.PointLight(0xa9deff, 7, 20)
    cool.position.set(-4, 1, 5)
    scene.add(cool)
    const rim = new THREE.PointLight(0xff5e9c, 5, 18)
    rim.position.set(3, -4, -3)
    scene.add(rim)
    scene.add(new THREE.HemisphereLight(0xd8edff, 0x18263b, 2.2))

    const iceGeometry = new THREE.ExtrudeGeometry(roundedRectShape(3.35, 4.75, 0.74), {
      depth: 0.42,
      bevelEnabled: true,
      bevelSegments: 7,
      bevelSize: 0.16,
      bevelThickness: 0.15,
      curveSegments: 48,
    })
    iceGeometry.center()
    const outer = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(tone),
      metalness: 0.02,
      roughness: 0.16,
      transmission: 0.16,
      thickness: 1.35,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.98,
    })
    const ice = new THREE.Mesh(iceGeometry, outer)
    ice.castShadow = true
    product.add(ice)

    const innerGeometry = new THREE.ExtrudeGeometry(roundedRectShape(2.76, 4.16, 0.56), {
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: 0.1,
      bevelThickness: 0.1,
      curveSegments: 40,
    })
    innerGeometry.center()
    const inner = new THREE.Mesh(innerGeometry, new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(tone).multiplyScalar(0.68),
      roughness: 0.28,
      clearcoat: 0.82,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.64,
    }))
    inner.position.z = 0.34
    product.add(inner)

    const gloss = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.18, 2.18, 12, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.23 })
    )
    gloss.scale.set(0.78, 1, 0.14)
    gloss.position.set(-0.91, 0.26, 0.57)
    gloss.rotation.z = -0.24
    product.add(gloss)

    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 3.8, 32),
      new THREE.MeshPhysicalMaterial({ color: 0xffe7bd, roughness: 0.47, clearcoat: 0.22 })
    )
    stick.position.set(0, -4.08, -0.03)
    product.add(stick)

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.012, 8, 100),
      new THREE.MeshBasicMaterial({ color: 0xd6f3ff, transparent: true, opacity: 0.32 })
    )
    halo.rotation.x = Math.PI / 2.15
    halo.position.z = -0.86
    product.add(halo)

    const particlesGeometry = new THREE.BufferGeometry()
    const points = []
    for (let i = 0; i < 340; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = 2.35 + Math.random() * 1.7
      points.push(Math.cos(angle) * radius, (Math.random() - 0.5) * 7.2, Math.sin(angle) * 1.25 - 1)
    }
    particlesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
    const particlesMaterial = new THREE.PointsMaterial({ color: 0xd8f4ff, size: 0.028, transparent: true, opacity: 0.72, sizeAttenuation: true })
    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    const target = { x: product.rotation.x, y: product.rotation.y }
    const drag = { active: false, x: 0, y: 0 }
    let spinEnergy = 0
    let pulse = 0
    let raf = 0
    const clock = new THREE.Clock()

    const onDown = (event) => {
      drag.active = true
      drag.x = event.clientX
      drag.y = event.clientY
      mount.classList.add('is-dragging')
    }
    const onMove = (event) => {
      if (!drag.active) return
      target.y += (event.clientX - drag.x) * 0.012
      target.x += (event.clientY - drag.y) * 0.006
      target.x = THREE.MathUtils.clamp(target.x, -0.5, 0.6)
      drag.x = event.clientX
      drag.y = event.clientY
    }
    const onUp = () => {
      drag.active = false
      mount.classList.remove('is-dragging')
    }
    const onWheel = (event) => {
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + event.deltaY * 0.006, 8.3, 14)
    }
    mount.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    mount.addEventListener('wheel', onWheel, { passive: true })

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()

    const frame = () => {
      const elapsed = clock.getElapsedTime()
      product.rotation.y += (target.y - product.rotation.y) * 0.07 + spinEnergy
      product.rotation.x += (target.x - product.rotation.x) * 0.07
      spinEnergy *= 0.94
      pulse *= 0.92
      product.position.y = Math.sin(elapsed * 1.3) * 0.08
      product.scale.setScalar(1 + pulse * 0.055)
      halo.rotation.z += 0.002 + spinEnergy * 0.8
      halo.scale.setScalar(1 + pulse * 0.23)
      halo.material.opacity = 0.15 + Math.min(pulse, 1) * 0.4
      particles.rotation.y = elapsed * 0.05
      particles.position.y = Math.sin(elapsed * 0.5) * 0.12
      renderer.render(scene, camera)
      raf = requestAnimationFrame(frame)
    }
    frame()

    state.current = {
      outer,
      inner: inner.material,
      particles: particlesMaterial,
      command: (next) => {
        if (next.action === 'spin') spinEnergy += next.power || 0.18
        if (next.action === 'focus') { target.x = 0.04; target.y = -0.12; camera.position.z = 9.4; pulse = 0.75 }
        if (next.action === 'explode') { spinEnergy += 0.43; pulse = 1.4 }
        if (next.action === 'freeze') { pulse = 0.85; particlesMaterial.size = 0.042 }
      },
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mount.removeEventListener('pointerdown', onDown)
      mount.removeEventListener('wheel', onWheel)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      renderer.dispose()
      iceGeometry.dispose(); innerGeometry.dispose(); outer.dispose(); inner.material.dispose(); gloss.material.dispose(); stick.material.dispose(); halo.geometry.dispose(); halo.material.dispose(); particlesGeometry.dispose(); particlesMaterial.dispose()
      renderer.domElement.remove()
    }
  }, [])

  useEffect(() => {
    if (!state.current) return
    state.current.outer.color.set(tone)
    state.current.inner.color.set(tone).multiplyScalar(0.68)
  }, [tone])

  useEffect(() => {
    state.current?.command(command)
  }, [command])

  return <div ref={host} className="icepop-canvas" aria-label="可拖拽旋转的 Ice Pop 三维模型" />
}
