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
function createRuneCircleTexture(theme) {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const cx = size / 2
  const isChristmas = theme === 'christmas'
  const isArcade = theme === 'arcade'
  const arcane = (a) =>
    isChristmas
      ? `rgba(237, 204, 121, ${a})`
      : isArcade
        ? `rgba(73, 242, 228, ${a})`
        : `rgba(167, 139, 250, ${a})`
  const evergreen = (a) => `rgba(141, 187, 138, ${a})`
  const berry = (a) => `rgba(201, 88, 69, ${a})`

  const ring = (radius, alpha, width = 2, dash = null, color = arcane(alpha)) => {
    ctx.beginPath()
    ctx.setLineDash(dash || [])
    ctx.strokeStyle = color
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
  if (isChristmas) ring(420, 0.8, 2, [3, 10], evergreen(0.8))

  // radial ticks
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    const long = i % 6 === 0
    const r1 = 372
    const r2 = long ? 398 : 386
    ctx.beginPath()
    ctx.strokeStyle = isChristmas && long ? evergreen(0.85) : arcane(long ? 0.8 : 0.45)
    ctx.lineWidth = long ? 2.5 : 1.5
    ctx.moveTo(cx + Math.cos(a) * r1, cx + Math.sin(a) * r1)
    ctx.lineTo(cx + Math.cos(a) * r2, cx + Math.sin(a) * r2)
    ctx.stroke()
  }

  if (isChristmas) {
    const ornamentColors = [berry(0.9), arcane(0.95), evergreen(0.9)]
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2
      ctx.beginPath()
      ctx.fillStyle = ornamentColors[i % ornamentColors.length]
      ctx.arc(cx + Math.cos(a) * 430, cx + Math.sin(a) * 430, 5, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // seasonal snowflakes or runic glyphs around the band
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    const r = 336
    ctx.save()
    ctx.translate(cx + Math.cos(a) * r, cx + Math.sin(a) * r)
    ctx.rotate(a + Math.PI / 2)
    if (isChristmas) {
      ctx.strokeStyle = [evergreen(0.9), arcane(0.95), berry(0.9)][i % 3]
      ctx.lineWidth = 2.5
      for (let arm = 0; arm < 6; arm++) {
      ctx.save()
      ctx.rotate((arm * Math.PI) / 3)
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, -13)
      ctx.moveTo(0, -7)
      ctx.lineTo(-4, -11)
      ctx.moveTo(0, -7)
      ctx.lineTo(4, -11)
      ctx.stroke()
      ctx.restore()
      }
    } else {
      ctx.strokeStyle = arcane(0.75)
      ctx.lineWidth = 3
      const strokes = 2 + Math.floor(Math.random() * 3)
      for (let s = 0; s < strokes; s++) {
      ctx.beginPath()
      ctx.moveTo(-8 + Math.random() * 16, -12 + Math.random() * 8)
      ctx.lineTo(-8 + Math.random() * 16, 4 + Math.random() * 8)
      ctx.stroke()
      }
    }
    ctx.restore()
  }

  if (isChristmas) {
    for (let arm = 0; arm < 6; arm++) {
      ctx.save()
      ctx.translate(cx, cx)
      ctx.rotate((arm * Math.PI) / 3)
      ctx.strokeStyle = arm % 2 === 0 ? arcane(0.9) : evergreen(0.9)
      ctx.lineWidth = 5
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, -185)
      ctx.moveTo(0, -118)
      ctx.lineTo(-32, -150)
      ctx.moveTo(0, -118)
      ctx.lineTo(32, -150)
      ctx.moveTo(0, -153)
      ctx.lineTo(-20, -173)
      ctx.moveTo(0, -153)
      ctx.lineTo(20, -173)
      ctx.stroke()
      ctx.restore()
    }
    ctx.beginPath()
    ctx.fillStyle = berry(0.95)
    ctx.arc(cx, cx, 24, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = arcane(0.95)
    ctx.lineWidth = 4
    ctx.stroke()
  } else {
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
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// A procedural rune glyph for floating 3D sprites.
function createRuneSpriteTexture(theme) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.strokeStyle =
    theme === 'arcade' ? 'rgba(73, 242, 228, 0.95)' : 'rgba(196, 181, 253, 0.95)'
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

function createSnowflakeTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.translate(size / 2, size / 2)
  ctx.strokeStyle = 'rgba(245, 248, 255, 0.95)'
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.shadowColor = '#d9edff'
  ctx.shadowBlur = 10

  for (let i = 0; i < 6; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI) / 3)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -48)
    ctx.moveTo(0, -30)
    ctx.lineTo(-11, -40)
    ctx.moveTo(0, -30)
    ctx.lineTo(11, -40)
    ctx.moveTo(0, -40)
    ctx.lineTo(-7, -47)
    ctx.moveTo(0, -40)
    ctx.lineTo(7, -47)
    ctx.stroke()
    ctx.restore()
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

export default function FantasyScene({ showCards = false, theme = 'dark' }) {
  const mountRef = useRef(null)
  const [webglSupported] = useState(detectWebGL)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount || !webglSupported) return undefined

    let raf
    let disposed = false
    let dispose = () => {}

    try {
      const isChristmas = theme === 'christmas'
      const isArcade = theme === 'arcade'
      const scene = new THREE.Scene()
      scene.fog = new THREE.Fog(
        isChristmas ? 0x09150f : isArcade ? 0x080a18 : 0x0a0812,
        9,
        18,
      )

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
      const circleTexture = createRuneCircleTexture(theme)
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

      const emberLayers = isChristmas
        ? []
        : [
            makeEmbers({
              count: 220,
              spread: { x: 30, y: 18, z: 8 },
              color: isArcade ? 0x49f2e4 : 0xa78bfa,
              size: 0.09,
              opacity: 0.7,
            }),
            makeEmbers({
              count: 80,
              spread: { x: 26, y: 16, z: 6 },
              color: isArcade ? 0xff55cf : 0x6d5bd0,
              size: 0.16,
              opacity: 0.28,
            }),
            makeEmbers({
              count: 60,
              spread: { x: 24, y: 16, z: 6 },
              color: isArcade ? 0x7867ff : 0x7dd3fc,
              size: 0.06,
              opacity: 0.55,
            }),
          ]
      scene.add(...emberLayers.map((embers) => embers.points))

      // Christmas snow falls while rune glyphs drift in the other themes.
      const floatSprites = []
      const spriteCount = isChristmas ? 42 : 8
      for (let i = 0; i < spriteCount; i++) {
        const texture = isChristmas
          ? createSnowflakeTexture()
          : createRuneSpriteTexture(theme)
        const baseOpacity = isChristmas ? 0.45 + Math.random() * 0.4 : 0.3 + Math.random() * 0.25
        const material = new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          opacity: baseOpacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
        const sprite = new THREE.Sprite(material)
        const scale = isChristmas ? 0.18 + Math.random() * 0.24 : 0.5 + Math.random() * 0.5
        sprite.scale.set(scale, scale, 1)
        sprite.position.set(
          (Math.random() - 0.5) * (isChristmas ? 22 : 18),
          (Math.random() - 0.5) * (isChristmas ? 16 : 12),
          -2 + Math.random() * 4,
        )
        scene.add(sprite)
        floatSprites.push({
          sprite,
          material,
          texture,
          baseOpacity,
          phase: Math.random() * Math.PI * 2,
          fall: 0.25 + Math.random() * 0.55,
          drift: 0.08 + Math.random() * 0.2,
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
          if (isChristmas) {
            r.sprite.position.y -= r.fall * dt
            r.sprite.position.x += Math.sin(t * 0.7 + r.phase) * r.drift * dt
            if (r.sprite.position.y < -7) r.sprite.position.y = 7
          } else {
            r.sprite.position.y += r.rise * dt
            if (r.sprite.position.y > 7) r.sprite.position.y = -7
          }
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
        for (const embers of emberLayers) {
          embers.geometry.dispose()
          embers.material.dispose()
        }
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
  }, [webglSupported, showCards, theme])

  if (!webglSupported) return null

  return <div className="realm-scene" ref={mountRef} aria-hidden="true" />
}
