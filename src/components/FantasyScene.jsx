import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function detectWebGL() {
  try {
    if (typeof window.WebGLRenderingContext === 'undefined') return false
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

// A hand-drawn arcane circle: rings, radial ticks, rune strokes and a heptagram.
function createRuneCircleTexture() {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const cx = size / 2
  const arcane = (a) => `rgba(167, 139, 250, ${a})`

  const ring = (radius, alpha, width = 2, dash = null) => {
    ctx.beginPath()
    ctx.setLineDash(dash || [])
    ctx.strokeStyle = arcane(alpha)
    ctx.lineWidth = width
    ctx.arc(cx, cx, radius, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
  }

  ring(470, 0.9, 3)
  ring(452, 0.5, 1.5)
  ring(360, 0.75, 1.5, [4, 12])
  ring(300, 0.6, 2)
  ring(210, 0.5, 1.5)

  // radial ticks
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    const long = i % 6 === 0
    const r1 = 372
    const r2 = long ? 398 : 386
    ctx.beginPath()
    ctx.strokeStyle = arcane(long ? 0.8 : 0.45)
    ctx.lineWidth = long ? 2.5 : 1.5
    ctx.moveTo(cx + Math.cos(a) * r1, cx + Math.sin(a) * r1)
    ctx.lineTo(cx + Math.cos(a) * r2, cx + Math.sin(a) * r2)
    ctx.stroke()
  }

  // runic glyphs around the band
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    const r = 336
    ctx.save()
    ctx.translate(cx + Math.cos(a) * r, cx + Math.sin(a) * r)
    ctx.rotate(a + Math.PI / 2)
    ctx.strokeStyle = arcane(0.75)
    ctx.lineWidth = 3
    const strokes = 2 + Math.floor(Math.random() * 3)
    for (let s = 0; s < strokes; s++) {
      ctx.beginPath()
      ctx.moveTo(-8 + Math.random() * 16, -12 + Math.random() * 8)
      ctx.lineTo(-8 + Math.random() * 16, 4 + Math.random() * 8)
      ctx.stroke()
    }
    ctx.restore()
  }

  // heptagram {7/3} in the center
  const points = []
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2
    points.push([cx + Math.cos(a) * 195, cx + Math.sin(a) * 195])
  }
  ctx.beginPath()
  ctx.strokeStyle = arcane(0.55)
  ctx.lineWidth = 1.8
  let idx = 0
  for (let i = 0; i <= 7; i++) {
    const [x, y] = points[idx % 7]
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
    idx += 3
  }
  ctx.stroke()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// A procedural rune glyph for floating 3D sprites.
function createRuneSpriteTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.95)'
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  const cx = size / 2

  const strokes = 3 + Math.floor(Math.random() * 3)
  for (let s = 0; s < strokes; s++) {
    ctx.beginPath()
    if (Math.random() > 0.35) {
      const x = cx - 24 + Math.random() * 48
      ctx.moveTo(x, 24 + Math.random() * 16)
      ctx.lineTo(x, 88 + Math.random() * 16)
    } else {
      const y = 30 + Math.random() * 60
      ctx.moveTo(28 + Math.random() * 20, y)
      ctx.lineTo(84 + Math.random() * 16, y)
    }
    ctx.stroke()
  }
  if (Math.random() > 0.4) {
    ctx.beginPath()
    ctx.moveTo(40 + Math.random() * 20, 36 + Math.random() * 20)
    ctx.lineTo(72 + Math.random() * 20, 76 + Math.random() * 20)
    ctx.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeEmbers({ count, spread, color, size, opacity }) {
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)
  const data = []
  for (let i = 0; i < count; i++) {
    const baseX = (Math.random() - 0.5) * spread.x
    positions[i * 3] = baseX
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread.y
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread.z
    data.push({
      baseX,
      speed: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      sway: 0.2 + Math.random() * 0.6,
    })
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
    fog: false,
  })
  const points = new THREE.Points(geometry, material)
  return { points, data, geometry, material }
}

export default function FantasyScene({ showCards = false }) {
  const mountRef = useRef(null)
  const [webglSupported] = useState(detectWebGL)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount || !webglSupported) return undefined

    let raf
    let disposed = false
    let dispose = () => {}

    try {
      const scene = new THREE.Scene()
      scene.fog = new THREE.Fog(0x0a0812, 9, 18)

      const camera = new THREE.PerspectiveCamera(
        55,
        mount.clientWidth / mount.clientHeight,
        0.1,
        60,
      )
      camera.position.set(0, 0, 9)

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(mount.clientWidth, mount.clientHeight)
      renderer.setClearColor(0x000000, 0)
      mount.appendChild(renderer.domElement)

      // arcane circles, slowly counter-rotating
      const circleTexture = createRuneCircleTexture()
      const circleGroup = new THREE.Group()
      circleGroup.position.set(0, 0.8, -3.5)
      scene.add(circleGroup)

      const circleMatA = new THREE.MeshBasicMaterial({
        map: circleTexture,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      })
      const circleA = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), circleMatA)
      circleGroup.add(circleA)

      const circleMatB = new THREE.MeshBasicMaterial({
        map: circleTexture,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      })
      const circleB = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), circleMatB)
      circleB.position.z = -1.5
      circleGroup.add(circleB)

      // rising embers
      const embersA = makeEmbers({
        count: 220,
        spread: { x: 30, y: 18, z: 8 },
        color: 0xa78bfa,
        size: 0.09,
        opacity: 0.7,
      })
      const embersB = makeEmbers({
        count: 80,
        spread: { x: 26, y: 16, z: 6 },
        color: 0x6d5bd0,
        size: 0.16,
        opacity: 0.28,
      })
      // cyan arcane sparkles
      const embersC = makeEmbers({
        count: 60,
        spread: { x: 24, y: 16, z: 6 },
        color: 0x7dd3fc,
        size: 0.06,
        opacity: 0.55,
      })
      scene.add(embersA.points, embersB.points, embersC.points)

      // floating rune glyphs, drifting and slowly turning
      const floatSprites = []
      for (let i = 0; i < 8; i++) {
        const texture = createRuneSpriteTexture()
        const baseOpacity = 0.3 + Math.random() * 0.25
        const material = new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          opacity: baseOpacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
        const sprite = new THREE.Sprite(material)
        const scale = 0.5 + Math.random() * 0.5
        sprite.scale.set(scale, scale, 1)
        sprite.position.set(
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 12,
          -2 + Math.random() * 4,
        )
        scene.add(sprite)
        floatSprites.push({
          sprite,
          material,
          texture,
          baseOpacity,
          phase: Math.random() * Math.PI * 2,
          rise: 0.1 + Math.random() * 0.2,
          spin: (Math.random() - 0.5) * 0.4,
        })
      }

      // floating Dominion cards, drifting like the runes
      const CARD_IMAGES = showCards
        ? [
            '/cartes/catapult.jpg',
            '/cartes/overlord.jpg',
            '/cartes/obelisk.jpg',
            '/cartes/archive.jpg',
            '/cartes/catapult_rocks.jpg',
            '/cartes/rocks.jpg',
          ]
        : []
      const loader = new THREE.TextureLoader()
      const cardMeshes = []
      CARD_IMAGES.forEach((src) => {
        loader.load(
          src,
          (texture) => {
            if (disposed) {
              texture.dispose()
              return
            }
            texture.colorSpace = THREE.SRGBColorSpace
            const baseOpacity = 0.35 + Math.random() * 0.2
            const material = new THREE.MeshBasicMaterial({
              map: texture,
              transparent: true,
              opacity: baseOpacity,
              depthWrite: false,
              fog: false,
              side: THREE.DoubleSide,
            })
            const aspect = texture.image.height / texture.image.width
            const w = 0.6
            const geometry = new THREE.PlaneGeometry(w, w * aspect)
            const card = new THREE.Mesh(geometry, material)
            card.position.set(
              (Math.random() - 0.5) * 16,
              (Math.random() - 0.5) * 10,
              -1 + Math.random() * 3,
            )
            scene.add(card)
            cardMeshes.push({
              mesh: card,
              geometry,
              material,
              texture,
              baseOpacity,
              phase: Math.random() * Math.PI * 2,
              rise: 0.08 + Math.random() * 0.12,
              tumbleX: (Math.random() - 0.5) * 0.8,
              spin: (Math.random() - 0.5) * 0.6,
            })
          },
          undefined,
          () => console.warn(`FantasyScene: impossible de charger ${src}`),
        )
      })

      // scroll parallax
      let scrollTarget = 0
      const onScroll = () => {
        scrollTarget = window.scrollY
      }
      window.addEventListener('scroll', onScroll, { passive: true })

      const clock = new THREE.Clock()
      const emberLayers = [embersA, embersB, embersC]

      function stepEmbers(embers, dt, t) {
        const positions = embers.geometry.attributes.position
        for (let i = 0; i < embers.data.length; i++) {
          const d = embers.data[i]
          let y = positions.getY(i) + d.speed * dt
          if (y > 10) y = -10
          positions.setY(i, y)
          positions.setX(i, d.baseX + Math.sin(t * 0.5 + d.phase) * d.sway * 0.3)
        }
        positions.needsUpdate = true
      }

      const animate = () => {
        const dt = Math.min(clock.getDelta(), 0.1)
        const t = clock.elapsedTime

        circleA.rotation.z += dt * 0.05
        circleB.rotation.z -= dt * 0.03
        // arcane pulse on the circles
        circleMatA.opacity = 0.34 + 0.14 * Math.sin(t * 1.2)
        circleMatB.opacity = 0.14 + 0.08 * Math.sin(t * 0.9 + 1)

        for (const embers of emberLayers) stepEmbers(embers, dt, t)

        for (const r of floatSprites) {
          r.sprite.position.y += r.rise * dt
          if (r.sprite.position.y > 7) r.sprite.position.y = -7
          r.material.rotation += r.spin * dt
          r.material.opacity =
            r.baseOpacity * (0.7 + 0.3 * Math.sin(t * 1.5 + r.phase))
        }

        for (const c of cardMeshes) {
          c.mesh.position.y += c.rise * dt
          if (c.mesh.position.y > 7) c.mesh.position.y = -7
          // roulement : la carte bascule sur ses axes comme une carte qui roule
          c.mesh.rotation.x += c.tumbleX * dt
          c.mesh.rotation.z += c.spin * dt
          c.material.opacity =
            c.baseOpacity * (0.7 + 0.3 * Math.sin(t * 1.5 + c.phase))
        }

        // camera drifts up as the page scrolls
        const targetY = -scrollTarget * 0.0016
        camera.position.y += (targetY - camera.position.y) * Math.min(1, dt * 3)

        renderer.render(scene, camera)
        raf = requestAnimationFrame(animate)
      }
      animate()

      const observer = new ResizeObserver(() => {
        const w = mount.clientWidth
        const h = mount.clientHeight
        if (w === 0 || h === 0) return
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      })
      observer.observe(mount)

      dispose = () => {
        disposed = true
        cancelAnimationFrame(raf)
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement)
        }
        renderer.dispose()
        circleTexture.dispose()
        embersA.geometry.dispose()
        embersA.material.dispose()
        embersB.geometry.dispose()
        embersB.material.dispose()
        embersC.geometry.dispose()
        embersC.material.dispose()
        circleMatA.dispose()
        circleMatB.dispose()
        circleA.geometry.dispose()
        circleB.geometry.dispose()
        for (const r of floatSprites) {
          r.texture.dispose()
          r.material.dispose()
        }
        for (const c of cardMeshes) {
          c.texture.dispose()
          c.geometry.dispose()
          c.material.dispose()
        }
      }
    } catch (err) {
      console.error('FantasyScene: WebGL failed, background disabled.', err)
    }

    return () => dispose()
  }, [webglSupported, showCards])

  if (!webglSupported) return null

  return <div className="realm-scene" ref={mountRef} aria-hidden="true" />
}
