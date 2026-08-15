import { useEffect, useRef } from 'react'
import * as THREE from '../vendor/three.module.min.js'

const FLAVOR_COLORS = {
  ruby: '#e8454f',
  lime: '#a8d832',
  ocean: '#2fb9e0',
  grape: '#5f4ad1',
}

/**
 * AmbientShader — a fixed full-screen WebGL void that sits behind the dark
 * sections. Its base color is synchronised with the scroll position:
 * Section A (Navy #020005) at the top  ->  Section B (Deep Ruby #0A0002)
 * when the Flavor territory comes into view, interpolated with smoothstep.
 * A drifting noise field simulates micro-frost on the canvas.
 */
export default function AmbientShader({ flavor = 'ruby' }) {
  const host = useRef(null)
  const materialRef = useRef(null)

  useEffect(() => {
    const mount = host.current
    if (!mount) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight, false)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const geometry = new THREE.PlaneGeometry(2, 2)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        u_progress: { value: 0 },
        u_colorA: { value: new THREE.Color('#020005') },
        u_colorB: { value: new THREE.Color('#0A0002') },
        u_accent: { value: new THREE.Color(FLAVOR_COLORS[flavor] || FLAVOR_COLORS.ruby) },
        u_noise: { value: Math.random() * 100 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform float u_progress;
        uniform vec3 u_colorA;
        uniform vec3 u_colorB;
        uniform vec3 u_accent;
        uniform float u_noise;

        float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec2 uv = vUv;
          // base color: Navy -> Deep Ruby, smoothstepped by the scroll offset
          vec3 base = mix(u_colorA, u_colorB, u_progress);
          // subtle radial lift keeps the void deep instead of flat
          float d = distance(uv, vec2(0.5, 0.46));
          base += (0.5 - d) * 0.012 * (1.0 + u_progress);
          // micro-frost: two octaves of drifting noise
          float n1 = noise(uv * vec2(5.0, 7.0) + u_noise + vec2(0.0, u_time * 0.014));
          float n2 = noise(uv * vec2(23.0, 31.0) + u_noise * 2.7 - vec2(u_time * 0.022, u_time * 0.011));
          float frost = n1 * 0.030 + n2 * 0.014;
          base += vec3(frost);
          // the selected flavour barely tints the void while in its territory
          base += u_accent * u_progress * 0.022;
          // vertical frost streaks, like light caught on a frosted pane
          float streak = smoothstep(0.42, 0.0, abs(fract(uv.y * 4.0 - u_time * 0.006) - 0.5));
          base += vec3(0.55, 0.66, 0.85) * streak * 0.008;
          // vignette keeps the content as the hero
          float vig = smoothstep(1.05, 0.45, d);
          base *= 0.55 + 0.45 * vig;
          gl_FragColor = vec4(base, 1.0);
        }
      `,
    })
    materialRef.current = material

    const quad = new THREE.Mesh(geometry, material)
    scene.add(quad)

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h, false)
      material.uniforms.u_resolution.value.set(w, h)
    }
    window.addEventListener('resize', resize)

    const flavorsEl = document.getElementById('flavors')
    const computeProgress = () => {
      if (!flavorsEl) return 0
      const vh = window.innerHeight
      const start = flavorsEl.offsetTop - vh * 0.72
      const end = flavorsEl.offsetTop + flavorsEl.offsetHeight * 0.25
      const raw = (window.scrollY - start) / Math.max(end - start, 1)
      return THREE.MathUtils.smoothstep(raw, 0, 1)
    }

    const clock = new THREE.Clock()
    let raf = 0
    const loop = () => {
      const t = clock.getElapsedTime()
      material.uniforms.u_time.value = t
      material.uniforms.u_progress.value = computeProgress()
      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      materialRef.current = null
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [flavor])

  useEffect(() => {
    const m = materialRef.current
    if (m) m.uniforms.u_accent.value.set(FLAVOR_COLORS[flavor] || FLAVOR_COLORS.ruby)
  }, [flavor])

  return <div className="ambient-shader" ref={host} aria-hidden="true" />
}
