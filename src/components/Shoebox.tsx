import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Eyebrow, Highlight } from './ui'

/* ---------- data ---------- */
const N = 44
const CATS = [
  { name: 'Meals 50%', color: '#dda13a', per: 31.4 },
  { name: 'Vehicle', color: '#cf5a4c', per: 58.2 },
  { name: 'Office', color: '#4a7c62', per: 44.9 },
  { name: 'Home office', color: '#2b5541', per: 112.6 },
]
const TRAYS: [number, number][] = [
  [0.85, -0.85],
  [2.45, -0.85],
  [0.85, 0.8],
  [2.45, 0.8],
]
const BOX = { x: -1.75, z: 0, w: 2.2, d: 1.5, h: 0.95 }

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

type R = {
  cat: number
  variant: number
  start: THREE.Vector3
  startQ: THREE.Quaternion
  end: THREE.Vector3
  endQ: THREE.Quaternion
  t0: number
  seeds: [number, number, number]
  arc: number
}

const sched = (i: number) => 0.05 + (i / N) * 0.72
const DUR = 0.15
const sm = (x: number) => x * x * (3 - 2 * x)
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

function buildReceipts(): R[] {
  const r = rng(7)
  const stack = [0, 0, 0, 0]
  return Array.from({ length: N }).map((_, i) => {
    const cat = (i * 3 + Math.floor(i / 4)) % 4
    const k = stack[cat]++
    const start = new THREE.Vector3(BOX.x + (r() - 0.5) * (BOX.w - 0.45), 0.32 + r() * 0.55, BOX.z + (r() - 0.5) * (BOX.d - 0.45))
    const startQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (r() - 0.5) * 2.3, (r() - 0.5) * 1.4, r() * Math.PI * 2))
    const [tx, tz] = TRAYS[cat]
    const end = new THREE.Vector3(tx + (r() - 0.5) * 0.12, 0.1 + k * 0.016, tz + (r() - 0.5) * 0.1)
    const endQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, (r() - 0.5) * 0.4 + 0.1))
    return { cat, variant: i % 2, start, startQ, end, endQ, t0: sched(i), seeds: [r() * 10, r() * 10, r() * 10], arc: 1.1 + r() * 0.7 }
  })
}

/* ---------- canvas textures ---------- */
const shops = [
  [
    ['CAFE MERIDIAN', ['Flat white', '5.25'], ['Club sandwich', '14.50'], ['Soup of the day', '8.00']],
    ['NOODLE HOUSE', ['Dan dan noodles', '16.00'], ['Bok choy', '7.50'], ['Tea', '3.00']],
  ],
  [
    ['NORTHWAY FUEL', ['Regular 41.2 L', '64.32'], ['Car wash', '12.00']],
    ['CITY PARKING', ['Lot 14, 3 hrs', '18.00'], ['Validation', '0.00']],
  ],
  [
    ['PAPER & PORT', ['Printer ink XL', '42.99'], ['A4 paper x2', '19.98'], ['Folders', '6.49']],
    ['DESK DEPOT', ['Monitor arm', '89.00'], ['Cable kit', '14.99']],
  ],
  [
    ['TORONTO HYDRO*', ['Electricity, Nov', '96.40'], ['Delivery', '41.10']],
    ['FIBRE NET', ['Home internet', '85.00'], ['Modem rental', '10.00']],
  ],
] as const

function receiptTexture(cat: number, v: number) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 512
  const g = c.getContext('2d')!
  const draw = () => {
    g.fillStyle = '#fbfaf3'
    g.fillRect(0, 0, 256, 512)
    // faint thermal fade
    const fade = g.createLinearGradient(0, 0, 256, 512)
    fade.addColorStop(0, 'rgba(230,220,190,.0)')
    fade.addColorStop(1, 'rgba(230,220,190,.35)')
    g.fillStyle = fade
    g.fillRect(0, 0, 256, 512)
    const [name, ...items] = shops[cat][v] as unknown as [string, ...[string, string][]]
    g.fillStyle = '#2a2a28'
    g.textAlign = 'center'
    g.font = '700 22px "IBM Plex Mono", monospace'
    g.fillText(name.replace('*', ''), 128, 52)
    g.font = '400 13px "IBM Plex Mono", monospace'
    g.fillText('TORONTO, ON', 128, 74)
    g.fillText(`2026-${String(3 + ((cat * 3 + v * 5) % 9)).padStart(2, '0')}-${String(4 + cat * 6 + v).padStart(2, '0')}  12:4${cat}`, 128, 94)
    g.setLineDash([4, 4])
    g.strokeStyle = '#555'
    g.beginPath()
    g.moveTo(16, 112)
    g.lineTo(240, 112)
    g.stroke()
    g.textAlign = 'left'
    g.font = '400 15px "IBM Plex Mono", monospace'
    let y = 140
    let sub = 0
    items.forEach(([a, b]) => {
      g.fillText(a, 18, y)
      g.textAlign = 'right'
      g.fillText(b, 238, y)
      g.textAlign = 'left'
      sub += parseFloat(b)
      y += 26
    })
    g.beginPath()
    g.moveTo(16, y - 6)
    g.lineTo(240, y - 6)
    g.stroke()
    y += 18
    const hst = sub * 0.13
    ;[
      ['SUBTOTAL', sub],
      ['HST 13%', hst],
    ].forEach(([a, b]) => {
      g.fillText(a as string, 18, y)
      g.textAlign = 'right'
      g.fillText((b as number).toFixed(2), 238, y)
      g.textAlign = 'left'
      y += 24
    })
    g.font = '700 22px "IBM Plex Mono", monospace'
    g.fillText('TOTAL', 18, y + 10)
    g.textAlign = 'right'
    g.fillText((sub + hst).toFixed(2), 238, y + 10)
    g.textAlign = 'center'
    g.font = '400 12px "IBM Plex Mono", monospace'
    g.fillText('HST# 81234 5678 RT0001', 128, y + 46)
    // barcode
    const bx = 40
    for (let i = 0; i < 60; i++) {
      const w = ((i * 7 + cat) % 3) + 1
      if ((i * 13 + v) % 4 !== 0) g.fillRect(bx + i * 3, 420, w, 46)
    }
    g.fillText('THANK YOU', 128, 492)
    // category ink dot (bookkeeper tick)
    g.strokeStyle = CATS[cat].color
    g.lineWidth = 5
    g.setLineDash([])
    g.beginPath()
    g.moveTo(196, 30)
    g.lineTo(208, 44)
    g.lineTo(232, 14)
    g.stroke()
  }
  draw()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  document.fonts?.ready.then(() => {
    draw()
    t.needsUpdate = true
  })
  return t
}

function cardboardTexture(label?: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 512
  const g = c.getContext('2d')!
  const draw = () => {
    g.fillStyle = '#b98b57'
    g.fillRect(0, 0, 512, 512)
    const r = rng(3)
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 40},${30 + r() * 20},${0.08 + r() * 0.1})`
      g.fillRect(r() * 512, r() * 512, 1 + r() * 18, 1)
    }
    // corrugation hints
    for (let x = 0; x < 512; x += 9) {
      g.fillStyle = 'rgba(80,50,20,.05)'
      g.fillRect(x, 0, 3, 512)
    }
    // tape strip
    g.fillStyle = 'rgba(214,190,140,.75)'
    g.fillRect(226, 0, 60, 512)
    g.fillStyle = 'rgba(255,255,255,.12)'
    g.fillRect(232, 0, 10, 512)
    if (label) {
      g.save()
      g.translate(256, 262)
      g.rotate(-0.06)
      g.fillStyle = '#1b1b1b'
      g.textAlign = 'center'
      g.font = '700 70px Caveat, cursive'
      g.fillText(label, 0, 0)
      g.font = '700 50px Caveat, cursive'
      g.fillText('(all of them??)', 10, 60)
      g.restore()
    }
  }
  draw()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  document.fonts?.ready.then(() => {
    draw()
    t.needsUpdate = true
  })
  return t
}

function trayLabel(text: string, color: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 96
  const g = c.getContext('2d')!
  const draw = () => {
    g.fillStyle = '#fbf8ef'
    g.fillRect(0, 0, 512, 96)
    g.fillStyle = color
    g.fillRect(0, 0, 18, 96)
    g.fillStyle = '#17201b'
    g.font = '600 46px Geist, sans-serif'
    g.textBaseline = 'middle'
    g.fillText(text, 40, 50)
  }
  draw()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  document.fonts?.ready.then(() => {
    draw()
    t.needsUpdate = true
  })
  return t
}

/* ---------- scene pieces ---------- */
function Receipts({ p }: { p: RefObject<number> }) {
  const data = useMemo(buildReceipts, [])
  const tex = useMemo(() => CATS.map((_, c) => [receiptTexture(c, 0), receiptTexture(c, 1)]), [])
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const geos = useMemo(
    () =>
      data.map(() => {
        const g = new THREE.PlaneGeometry(0.36, 0.72, 6, 12)
        g.userData.base = (g.attributes.position.array as Float32Array).slice()
        g.userData.c = -1
        return g
      }),
    [data],
  )
  const tmpQ = useMemo(() => new THREE.Quaternion(), [])
  const cur = useRef(0)
  useFrame((_, dt) => {
    cur.current += (p.current - cur.current) * Math.min(1, dt * 7)
    const P = cur.current
    data.forEach((r, i) => {
      const m = meshes.current[i]
      if (!m) return
      const t = sm(clamp01((P - r.t0) / DUR))
      m.position.lerpVectors(r.start, r.end, t)
      m.position.y += Math.sin(Math.PI * t) * r.arc
      tmpQ.slerpQuaternions(r.startQ, r.endQ, t)
      m.quaternion.copy(tmpQ)
      // a flourish of spin mid-flight
      m.rotateZ(Math.sin(Math.PI * t) * 1.2)
      const crumple = 1 - sm(clamp01((t - 0.15) / 0.6))
      m.scale.setScalar(1 - crumple * 0.22)
      const g = geos[i]
      if (Math.abs(g.userData.c - crumple) > 0.004) {
        g.userData.c = crumple
        const base = g.userData.base as Float32Array
        const pos = g.attributes.position.array as Float32Array
        const [a, b, c] = r.seeds
        for (let v = 0; v < pos.length; v += 3) {
          const x = base[v]
          const y = base[v + 1]
          pos[v] = x * (1 - crumple * 0.18)
          pos[v + 1] = y * (1 - crumple * 0.12)
          pos[v + 2] =
            crumple * (0.05 * Math.sin(x * 19 + a) * Math.cos(y * 14 + b) + 0.035 * Math.sin(x * 37 + y * 29 + c) + 0.16 * (y / 0.36) ** 2) +
            (1 - crumple) * 0.012 * (y / 0.36) ** 2
        }
        g.attributes.position.needsUpdate = true
        g.computeVertexNormals()
      }
    })
  })
  return (
    <group>
      {data.map((r, i) => (
        <mesh key={i} ref={(m) => void (meshes.current[i] = m)} geometry={geos[i]} castShadow receiveShadow>
          <meshStandardMaterial map={tex[r.cat][r.variant]} roughness={0.75} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

function Shoebox() {
  const card = useMemo(() => cardboardTexture(), [])
  const lidTex = useMemo(() => cardboardTexture('RECEIPTS 2026'), [])
  const mat = <meshStandardMaterial map={card} roughness={0.95} />
  const t = 0.04
  const { x, z, w, d, h } = BOX
  return (
    <group>
      <group position={[x, 0, z]}>
        <mesh position={[0, t / 2, 0]} receiveShadow>
          <boxGeometry args={[w, t, d]} />
          {mat}
        </mesh>
        <mesh position={[0, h / 2, d / 2]} castShadow receiveShadow>
          <boxGeometry args={[w, h, t]} />
          {mat}
        </mesh>
        <mesh position={[0, h / 2, -d / 2]} castShadow receiveShadow>
          <boxGeometry args={[w, h, t]} />
          {mat}
        </mesh>
        <mesh position={[w / 2, h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[t, h, d]} />
          {mat}
        </mesh>
        <mesh position={[-w / 2, h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[t, h, d]} />
          {mat}
        </mesh>
        {/* open flaps */}
        <group position={[0, h, -d / 2]} rotation={[-0.5, 0, 0]}>
          <mesh position={[0, 0.32, 0]} castShadow>
            <boxGeometry args={[w, 0.64, t * 0.8]} />
            {mat}
          </mesh>
        </group>
        <group position={[-w / 2, h, 0]} rotation={[0, 0, 0.55]}>
          <mesh position={[0, 0.32, 0]} castShadow>
            <boxGeometry args={[t * 0.8, 0.64, d]} />
            {mat}
          </mesh>
        </group>
      </group>
      {/* lid on the desk */}
      <group position={[x - 0.15, 0.06, 1.75]} rotation={[0, 0.12, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[w + 0.08, 0.1, d * 0.72]} />
          <meshStandardMaterial attach="material-0" map={card} roughness={0.95} />
          <meshStandardMaterial attach="material-1" map={card} roughness={0.95} />
          <meshStandardMaterial attach="material-2" map={lidTex} roughness={0.95} />
          <meshStandardMaterial attach="material-3" map={card} roughness={0.95} />
          <meshStandardMaterial attach="material-4" map={card} roughness={0.95} />
          <meshStandardMaterial attach="material-5" map={card} roughness={0.95} />
        </mesh>
      </group>
    </group>
  )
}

function Trays() {
  const labels = useMemo(() => CATS.map((c) => trayLabel(c.name, c.color)), [])
  const W = 1.3
  const D = 1.0
  const H = 0.12
  const t = 0.03
  return (
    <group>
      {TRAYS.map(([tx, tz], i) => (
        <group key={i} position={[tx, 0, tz]}>
          <mesh position={[0, 0.015, 0]} receiveShadow castShadow>
            <boxGeometry args={[W, 0.03, D]} />
            <meshStandardMaterial color={CATS[i].color} roughness={0.6} />
          </mesh>
          {[
            [0, H / 2, D / 2, W, H, t],
            [0, H / 2, -D / 2, W, H, t],
            [W / 2, H / 2, 0, t, H, D],
            [-W / 2, H / 2, 0, t, H, D],
          ].map(([px, py, pz, sx, sy, sz], k) => (
            <mesh key={k} position={[px, py, pz]} castShadow receiveShadow>
              <boxGeometry args={[sx, sy, sz]} />
              <meshStandardMaterial color={CATS[i].color} roughness={0.55} />
            </mesh>
          ))}
          <mesh position={[0, H * 0.55, D / 2 + t / 2 + 0.002]}>
            <planeGeometry args={[0.72, 0.135]} />
            <meshStandardMaterial map={labels[i]} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Mug() {
  return (
    <group position={[1.65, 0, -2.25]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.22, 0.6, 32, 1, true]} />
        <meshStandardMaterial color="#1d3a2b" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
        <meshStandardMaterial color="#1d3a2b" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.225, 32]} />
        <meshStandardMaterial color="#3b2412" roughness={0.15} />
      </mesh>
      <mesh position={[0.27, 0.32, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.12, 0.035, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#1d3a2b" roughness={0.35} />
      </mesh>
    </group>
  )
}

function Calculator() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 384
    const g = c.getContext('2d')!
    g.fillStyle = '#2b2f2c'
    g.fillRect(0, 0, 256, 384)
    g.fillStyle = '#c9d3b8'
    g.fillRect(20, 22, 216, 70)
    g.fillStyle = '#26301f'
    g.font = '600 44px "IBM Plex Mono", monospace'
    g.textAlign = 'right'
    g.fillText('0.00', 222, 74)
    for (let r = 0; r < 5; r++)
      for (let k = 0; k < 4; k++) {
        g.fillStyle = k === 3 ? '#dda13a' : r === 0 ? '#5b625d' : '#e9e4d6'
        g.beginPath()
        g.roundRect(22 + k * 55, 116 + r * 52, 46, 40, 8)
        g.fill()
      }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
  return (
    <group position={[3.45, 0.05, 1.25]} rotation={[0, -0.35, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.1, 0.92]} />
        <meshStandardMaterial attach="material-0" color="#2b2f2c" />
        <meshStandardMaterial attach="material-1" color="#2b2f2c" />
        <meshStandardMaterial attach="material-2" map={tex} roughness={0.5} />
        <meshStandardMaterial attach="material-3" color="#2b2f2c" />
        <meshStandardMaterial attach="material-4" color="#2b2f2c" />
        <meshStandardMaterial attach="material-5" color="#2b2f2c" />
      </mesh>
    </group>
  )
}

function Rig({ p }: { p: RefObject<number> }) {
  const { camera, size } = useThree()
  const cur = useRef(0)
  useFrame((_, dt) => {
    cur.current += (p.current - cur.current) * Math.min(1, dt * 4)
    const a = size.width / size.height
    const narrow = size.width < 820
    const k = narrow ? Math.min(3.6, Math.max(1.6, 1.7 / Math.max(a, 0.3))) : a < 1.45 ? 1.85 : 1.6
    const dolly = 1.04 - cur.current * 0.07
    const lookX = narrow ? -0.4 : -1.55 - Math.max(0, a - 1.6) * 0.6
    camera.position.set(lookX + 1.6 * k, 4.4 * k * dolly, 6.4 * k * dolly)
    camera.lookAt(lookX, narrow ? 1.3 : -0.2, 0.25)
  })
  return null
}

function Scene({ p }: { p: RefObject<number> }) {
  return (
    <>
      <Rig p={p} />
      <hemisphereLight args={['#fff6e4', '#b5a37f', 1.1]} />
      <directionalLight
        position={[-3.5, 7, 4.5]}
        intensity={2.3}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
        shadow-radius={4}
      />
      <directionalLight position={[5, 3, -2]} intensity={0.5} color="#f3d58f" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#e6dcc0" roughness={1} />
      </mesh>
      <Shoebox />
      <Trays />
      <Mug />
      <Calculator />
      <Receipts p={p} />
    </>
  )
}

export default function ShoeboxSection() {
  const ref = useRef<HTMLElement>(null)
  const p = useRef(0)
  const data = useMemo(buildReceipts, [])
  const [prog, setProg] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    p.current = v
    setProg(Math.round(v * 200) / 200)
  })
  const [mount, setMount] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setMount(true), { rootMargin: '400px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const counts = CATS.map((_, c) => data.filter((r) => r.cat === c && prog >= r.t0 + DUR).length)
  const sorted = counts.reduce((a, b) => a + b, 0)
  const SCALE = 5

  return (
    <section ref={ref} id="shoebox" className="relative h-[330vh] bg-[#e6dcc0]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">{mount && <Canvas shadows dpr={[1, 1.75]} camera={{ fov: 30, position: [0.7, 4.6, 6.4] }}>
          <Scene p={p} />
        </Canvas>}</div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,transparent_40%,rgba(120,95,50,.25))]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-[#e6dcc0] via-[#e6dcc0]/75 to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#e6dcc0] via-[#e6dcc0]/80 to-transparent md:hidden" />

        <div className="pointer-events-none relative mx-auto flex h-full max-w-[1240px] flex-col px-5 pt-24 sm:px-8 md:pt-28">
          <div className="max-w-[400px]">
            <Eyebrow n="03">Bring the shoebox</Eyebrow>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1] text-pine">
              A year of receipts, <Highlight>sorted for you.</Highlight>
            </h2>
            <p className="mt-4 hidden text-[15.5px] leading-relaxed text-ink/70 md:block">
              Late on your books? Drop off the box, or send photos. Every receipt is read, matched to the bank and filed under the right category, with the HST pulled out for your return.
            </p>
          </div>

          <div className="pointer-events-auto mt-auto mb-8 w-full max-w-[340px] rounded-2xl border border-pine/15 bg-card/90 p-4 shadow-[0_20px_40px_-24px_rgba(29,58,43,.6)] backdrop-blur md:mb-12">
            <div className="flex items-baseline justify-between">
              <p className="num text-[10.5px] uppercase tracking-[0.18em] text-muted">Receipts sorted</p>
              <p className="num text-[20px] font-medium text-pine">
                {sorted * SCALE}
                <span className="text-[12px] text-muted">/{N * SCALE}</span>
              </p>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-pine/10">
              <div className="h-full rounded-full bg-pine transition-[width] duration-300" style={{ width: `${(sorted / N) * 100}%` }} />
            </div>
            <ul className="mt-3 hidden space-y-1.5 sm:block">
              {CATS.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2 text-[13px]">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c.color }} />
                  <span className="text-ink/80">{c.name}</span>
                  <span className="dot-leader" />
                  <span className="num text-muted">{counts[i] * SCALE}</span>
                  <span className="num w-[76px] text-right text-pine">${(counts[i] * SCALE * c.per).toLocaleString('en-CA', { maximumFractionDigits: 0 })}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-rule pt-2 text-[12px] text-muted">
              {sorted === N ? 'All filed. HST pulled out and ready for the return.' : 'Keep scrolling to empty the box.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
