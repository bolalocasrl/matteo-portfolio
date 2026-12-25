import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// ---------- Containers of the pile ----------

export type ContainerId = 'klienta' | 'sciaram33' | 'wth' | 'semmi' | 'nicole' | 'ponte' | 'about'

type Size = 'std' | 'hero' | 'cube' | 'about'
const SIZES: Record<Size, { L: number; H: number; D: number }> = {
  std: { L: 252, H: 104, D: 104 },
  hero: { L: 430, H: 158, D: 140 },
  cube: { L: 142, H: 96, D: 112 },
  about: { L: 196, H: 100, D: 112 },
}

interface Spec {
  id: ContainerId
  size: Size
  color: string
  ink: string
  pos: [number, number, number] // design x, design y (down), z
  rot: [number, number, number]
}

// Pile, in the 1440 × 900 design frame
const SPECS: Spec[] = [
  { id: 'semmi', size: 'std', color: '#B5412F', ink: '#FFFFFF', pos: [352, 575, 34], rot: [0.22, -0.52, 0.27] },
  { id: 'about', size: 'hero', color: '#7621B0', ink: '#FFFFFF', pos: [676, 620, 0], rot: [0.14, 0.06, 0] },
  { id: 'klienta', size: 'about', color: '#1F7A4A', ink: '#FFFFFF', pos: [560, 492, -6], rot: [0.16, 0.2, 0] },
  { id: 'sciaram33', size: 'std', color: '#8C3B3B', ink: '#FFFFFF', pos: [792, 474, -40], rot: [0.24, -0.2, -0.4] },
  { id: 'wth', size: 'std', color: '#6E4B2E', ink: '#FFFFFF', pos: [1000, 592, 28], rot: [0.22, -0.4, -0.4] },
  { id: 'nicole', size: 'std', color: '#2E6B5E', ink: '#FFFFFF', pos: [1196, 616, 120], rot: [0.2, -0.28, -0.32] },
  { id: 'ponte', size: 'std', color: '#D9A23A', ink: '#1F1503', pos: [372, 688, 190], rot: [0.12, 0.36, 0.04] },
]

// Who drops when a support is lifted
const DEPENDENTS: Partial<Record<ContainerId, { id: ContainerId; dy: number; rz?: number; rx?: number }[]>> = {
  about: [
    { id: 'klienta', dy: 194 },
    { id: 'sciaram33', dy: 126, rz: 0.3, rx: -0.05 },
  ],
}

const T = 4
const F = 7
const INSIDE = '#1A1D2B'
const STEEL = '#E4E1DC'
const REST_CABLE = 118
const SPREADER_H = 24

// ---------- Easing and tweens ----------

const ease = {
  linear: (t: number) => t,
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outQuad: (t: number) => 1 - (1 - t) * (1 - t),
  inQuad: (t: number) => t * t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutQuad: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
}

interface Tween { dur: number; t: number; ease: (t: number) => number; update?: (v: number) => void; done: () => void }

// ---------- Public API ----------

export interface Rect { left: number; top: number; width: number; height: number }

export interface DepotOptions {
  canvas: HTMLCanvasElement
  wordEl: HTMLElement
  labels: Record<ContainerId, LabelText>
  reducedMotion: boolean
  onCard: (id: ContainerId | null, rect: Rect | null) => void
  onOpen: (id: ContainerId | null, fullyOpen: boolean) => void
  onDoor?: (dir: -1 | 1) => void
  onPick: (id: ContainerId) => void // a container was clicked: the page decides what to open
}

// What is painted on the doors: big category + small client name
export interface LabelText { title: string[]; sub: string }

export interface Depot {
  show: (id: ContainerId | null) => void
  setLabels: (labels: Record<ContainerId, LabelText>) => void
  setScroll: (p: number) => void
  setDoorImages: (id: ContainerId, prev: string | null, next: string | null) => void
  relayout: () => void
  destroy: () => void
}

interface Box {
  spec: Spec
  L: number; H: number; D: number
  group: THREE.Group
  doorL: THREE.Group
  doorR: THREE.Group
  label: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>
  doorImgL: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>
  doorImgR: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>
  homePos: THREE.Vector3
  homeQuat: THREE.Quaternion
  doorOpen: number
  // phones: floating ("bubbles") state
  anim: boolean
  floatPos: THREE.Vector3
  floatQuat: THREE.Quaternion
  floatS: number
  drag: THREE.Vector3
  dragV: THREE.Vector3
  drop: number
  dropTarget: number
  phase: number
  order: number
}

export function createDepot(opts: DepotOptions): Depot {
  const { canvas, wordEl } = opts
  const reduced = opts.reducedMotion

  // Phones: lighter rendering (fewer pixels, cheaper shadows), same look
  const lowPower = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower || window.devicePixelRatio < 2, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(20, 1, 1, 10000)

  const ambient = new THREE.AmbientLight('#ffffff', 2.2)
  const hemi = new THREE.HemisphereLight('#ffffff', '#3a3340', 0.22)
  const key = new THREE.DirectionalLight('#fffaf4', 0.78)
  key.castShadow = true
  key.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048)
  key.shadow.radius = 6
  key.shadow.bias = -0.0006
  key.shadow.normalBias = 0.6
  const fill = new THREE.DirectionalLight('#ffe6d8', 0.35)
  scene.add(ambient, hemi, key, key.target, fill, fill.target)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), new THREE.ShadowMaterial({ opacity: 0.45 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -742
  floor.receiveShadow = true
  scene.add(floor)

  // ---------- Materials ----------

  const normalTex = (() => {
    const c = document.createElement('canvas')
    c.width = 64; c.height = 4
    const g = c.getContext('2d')!
    const img = g.createImageData(64, 4)
    for (let u = 0; u < 64; u++) {
      const nx = Math.cos((2 * Math.PI * u) / 64) * 0.62
      const nz = Math.sqrt(1 - nx * nx)
      for (let v = 0; v < 4; v++) {
        const i = (v * 64 + u) * 4
        img.data[i] = (nx * 0.5 + 0.5) * 255
        img.data[i + 1] = 128
        img.data[i + 2] = (nz * 0.5 + 0.5) * 255
        img.data[i + 3] = 255
      }
    }
    g.putImageData(img, 0, 0)
    return c
  })()

  const matCache = new Map<string, THREE.MeshStandardMaterial>()
  function corrugated(color: string, length: number, rotate = false) {
    const keyName = `${color}|${Math.round(length)}|${rotate}`
    let m = matCache.get(keyName)
    if (!m) {
      const tex = new THREE.CanvasTexture(normalTex)
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(Math.max(1, Math.round(length / 10)), 1)
      if (rotate) { tex.center.set(0.5, 0.5); tex.rotation = Math.PI / 2 }
      m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, normalMap: tex, normalScale: new THREE.Vector2(0.55, 0.55) })
      matCache.set(keyName, m)
    }
    return m
  }
  const plainCache = new Map<string, THREE.MeshStandardMaterial>()
  function plain(color: string | THREE.Color, roughness = 0.45, metalness = 0) {
    const c = new THREE.Color(color)
    const k = `${c.getHexString()}|${roughness}|${metalness}`
    let m = plainCache.get(k)
    if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness, metalness }); plainCache.set(k, m) }
    return m
  }

  // Box with one material per face (+x, -x, +y, -y, +z, -z); "inner" marks the face that looks into the container
  function wall(w: number, h: number, d: number, color: string, inner: number, faceLen: number, rotate = false) {
    const out = corrugated(color, faceLen, rotate)
    const ins = corrugated(INSIDE, faceLen, rotate)
    const mats = [0, 1, 2, 3, 4, 5].map(i => (i === inner ? ins : out))
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats)
    m.castShadow = true
    m.receiveShadow = true
    return m
  }

  // Images (logos, slides) loaded once and shared
  const imgCache = new Map<string, HTMLImageElement>()
  function loadImg(src: string, onLoad: () => void) {
    let im = imgCache.get(src)
    if (im && im.complete && im.naturalWidth) return im
    if (!im) { im = new Image(); im.src = src; imgCache.set(src, im) }
    im.addEventListener('load', onLoad, { once: true })
    return null
  }
  function rrect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    g.beginPath()
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r)
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath()
  }

  function labelTexture(label: LabelText, ink: string, w: number, h: number, code: string) {
    const cw = 1024
    const ch = Math.round((1024 * h) / w)
    const c = document.createElement('canvas')
    c.width = cw; c.height = ch
    const g = c.getContext('2d')!
    g.fillStyle = ink
    g.textAlign = 'center'

    // owner code, small, like the markings on real boxes
    g.globalAlpha = 0.5
    g.font = `800 ${Math.round(ch * 0.062)}px "Manrope", sans-serif`
    g.fillText(code, cw / 2, ch * 0.14)
    g.globalAlpha = 1

    // title: big, wide, centred between the lock rods
    const lines = label.title
    const maxW = cw * 0.74
    let fs = ch * (lines.length > 1 ? 0.25 : 0.3)
    const font = (s: number) => `900 ${s}px "Archivo X", "Archivo", sans-serif`
    g.font = font(fs)
    const widest = Math.max(...lines.map(l => g.measureText(l).width))
    if (widest > maxW) fs *= maxW / widest
    g.font = font(fs)
    const lineH = fs * 0.92
    const capH = fs * 0.72
    const sub = label.sub.toUpperCase()
    let subFs = Math.round(ch * 0.12)
    g.font = `800 ${subFs}px "Manrope", sans-serif`
    const subW = g.measureText(sub).width + sub.length * subFs * 0.08
    if (subW > maxW) subFs = Math.floor((subFs * maxW) / subW)
    g.font = font(fs)
    const gap = ch * 0.07
    const total = capH + lineH * (lines.length - 1) + gap + subFs
    const y0 = (ch - total) / 2 + capH + ch * 0.03
    g.textBaseline = 'alphabetic'
    lines.forEach((l, i) => g.fillText(l, cw / 2, y0 + i * lineH))

    // thin rule + client name
    const yRule = y0 + lineH * (lines.length - 1) + gap * 0.55
    g.globalAlpha = 0.55
    g.fillRect(cw / 2 - cw * 0.05, yRule, cw * 0.1, Math.max(2, ch * 0.008))
    g.globalAlpha = 0.85
    g.font = `800 ${subFs}px "Manrope", sans-serif`
    ;(g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${subFs * 0.08}px`
    g.fillText(sub, cw / 2, yRule + gap * 0.45 + subFs)
    g.globalAlpha = 1
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }

  // ---------- Build the containers ----------

  const boxes: Box[] = SPECS.map(spec => {
    const { L, H, D } = SIZES[spec.size]
    const group = new THREE.Group()
    const col = spec.color
    // back, roof, floor, ends
    const back = wall(L, H, T, col, 4, L); back.position.z = -D / 2 + T / 2
    const roof = wall(L, T, D, col, 3, L, true); roof.position.y = H / 2 - T / 2
    const flo = wall(L, T, D, col, 2, L, true); flo.position.y = -H / 2 + T / 2
    const endL = wall(T, H, D, col, 0, D); endL.position.x = -L / 2 + T / 2
    const endR = wall(T, H, D, col, 1, D); endR.position.x = L / 2 - T / 2
    group.add(back, roof, flo, endL, endR)

    // frame
    const frameMat = plain(new THREE.Color(col).multiplyScalar(0.9), 0.45)
    const bar = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameMat)
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true
      group.add(m)
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) bar(F, H + 1, F, sx * (L / 2 - F / 2), 0, sz * (D / 2 - F / 2))
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) bar(L + 1, F, F, 0, sy * (H / 2 - F / 2), sz * (D / 2 - F / 2))
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) bar(F, F, D + 1, sx * (L / 2 - F / 2), sy * (H / 2 - F / 2), 0)

    // doors
    const dW = L / 2 - F
    const dH = H - 2 * F
    const rodMat = plain('#d8d3cb', 0.4, 0.1)
    const darkMat = plain(new THREE.Color(col).multiplyScalar(0.55), 0.5)
    // corner castings
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const cc = new THREE.Mesh(new THREE.BoxGeometry(F * 1.5, F * 1.3, F * 1.5), darkMat)
      cc.position.set(sx * (L / 2 - F * 0.65), sy * (H / 2 - F * 0.55), sz * (D / 2 - F * 0.65))
      cc.castShadow = true
      group.add(cc)
    }
    const makeDoor = (side: -1 | 1) => {
      const pivot = new THREE.Group()
      pivot.position.set(side * (L / 2 - F), 0, D / 2 - F / 2)
      pivot.userData.door = side
      const panel = wall(dW, dH, T, col, 5, dW)
      panel.position.x = -side * (dW / 2)
      pivot.add(panel)
      // lock rods with cam keepers and handles, on the outside like a real box
      for (const f of [0.07, 0.17]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, dH * 0.96, 8), rodMat)
        rod.position.set(-side * dW * f, 0, T / 2 + 1.5)
        rod.castShadow = true
        pivot.add(rod)
        for (const sy of [-1, 1]) {
          const keeper = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 3), darkMat)
          keeper.position.set(-side * dW * f, sy * dH * 0.47, T / 2 + 1.5)
          pivot.add(keeper)
        }
        const handle = new THREE.Mesh(new THREE.BoxGeometry(1.6, dH * 0.16, 2), rodMat)
        handle.position.set(-side * dW * f - side * 3.2, -dH * 0.12, T / 2 + 3)
        pivot.add(handle)
      }
      // hinges
      for (const fy of [-0.36, 0, 0.36]) {
        const hg = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 6, 8), darkMat)
        hg.position.set(0, dH * fy, T / 2 + 0.5)
        pivot.add(hg)
      }
      // inside of the door: next/previous slide
      const img = new THREE.Mesh(
        new THREE.PlaneGeometry(dW * 0.86, dH * 0.8),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }),
      )
      img.rotation.y = Math.PI
      img.position.set(-side * dW / 2, 0, -T / 2 - 0.8)
      img.visible = false
      pivot.add(img)
      pivot.userData.img = img
      group.add(pivot)
      return pivot
    }
    const doorL = makeDoor(-1)
    const doorR = makeDoor(1)


    // label
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(L - 2 * F, H - 2 * F),
      new THREE.MeshBasicMaterial({ transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }),
    )
    label.position.z = D / 2 - F / 2 + T / 2 + 6.5
    group.add(label)

    group.position.set(spec.pos[0], -spec.pos[1], spec.pos[2])
    group.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2])
    group.userData.id = spec.id
    scene.add(group)

    return {
      spec, L, H, D, group, doorL, doorR, label,
      doorImgL: doorL.userData.img, doorImgR: doorR.userData.img,
      homePos: group.position.clone(),
      homeQuat: group.quaternion.clone(),
      doorOpen: 0,
      anim: false,
      floatPos: new THREE.Vector3(), floatQuat: new THREE.Quaternion(), floatS: 1,
      drag: new THREE.Vector3(), dragV: new THREE.Vector3(),
      drop: 0, dropTarget: 0,
      phase: Math.random() * Math.PI * 2,
      order: 0,
    }
  })
  const byId = (id: ContainerId) => boxes.find(b => b.spec.id === id)!

  const CODES: Record<ContainerId, string> = {
    klienta: 'MDAU 260417 3', sciaram33: 'MDAU 330915 1', wth: 'MDAU 120712 8',
    semmi: 'MDAU 501974 2', nicole: 'MDAU 200118 6', ponte: 'MDAU 080402 5', about: 'MDAU 000001 0',
  }
  function setLabels(labels: Record<ContainerId, LabelText>) {
    for (const b of boxes) {
      const old = b.label.material.map
      b.label.material.map = labelTexture(labels[b.spec.id], b.spec.ink, b.L - 2 * F, b.H - 2 * F, CODES[b.spec.id])
      b.label.material.needsUpdate = true
      old?.dispose()
    }
  }
  setLabels(opts.labels)

  // ---------- Slides on the inside of the doors ----------

  function doorTexture(src: string, dir: -1 | 1, w: number, h: number, mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>) {
    const im = loadImg(src, () => { if (mesh.userData.src === src) paint() })
    function paint() {
      const img = imgCache.get(src)!
      const cw = 512, ch = Math.round((512 * h) / w)
      const c = document.createElement('canvas')
      c.width = cw; c.height = ch
      const g = c.getContext('2d')!
      g.save(); rrect(g, 0, 0, cw, ch, 22); g.clip()
      const r = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      g.drawImage(img, (cw - img.naturalWidth * r) / 2, 0, img.naturalWidth * r, img.naturalHeight * r)
      const gr = g.createLinearGradient(0, 0, 0, ch)
      gr.addColorStop(0, 'rgba(10,12,20,.15)'); gr.addColorStop(1, 'rgba(10,12,20,.55)')
      g.fillStyle = gr; g.fillRect(0, 0, cw, ch)
      g.restore()
      // arrow button
      const R = Math.min(cw, ch) * 0.16
      g.fillStyle = 'rgba(255,255,255,.94)'
      g.beginPath(); g.arc(cw / 2, ch / 2, R, 0, Math.PI * 2); g.fill()
      g.strokeStyle = '#141622'; g.lineWidth = R * 0.16; g.lineCap = 'round'; g.lineJoin = 'round'
      const ax = cw / 2, ay = ch / 2, a = R * 0.42
      g.beginPath()
      g.moveTo(ax - dir * a, ay); g.lineTo(ax + dir * a, ay)
      g.moveTo(ax + dir * a * 0.15, ay - a * 0.85); g.lineTo(ax + dir * a, ay); g.lineTo(ax + dir * a * 0.15, ay + a * 0.85)
      g.stroke()
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      const old = mesh.material.map
      mesh.material.map = tex
      mesh.material.opacity = 1
      mesh.material.needsUpdate = true
      mesh.visible = true
      old?.dispose()
    }
    if (im) paint()
  }
  function setDoorImages(id: ContainerId, prev: string | null, next: string | null) {
    const b = byId(id)
    const dW = b.L / 2 - F, dH = b.H - 2 * F
    for (const [mesh, src, dir] of [[b.doorImgL, prev, -1], [b.doorImgR, next, 1]] as const) {
      mesh.userData.src = src
      if (!src) { mesh.visible = false; continue }
      doorTexture(src, dir, dW * 0.86, dH * 0.8, mesh)
    }
  }
  function clearDoorImages(b: Box) {
    for (const m of [b.doorImgL, b.doorImgR]) { m.visible = false; m.userData.src = null }
  }

  // ---------- Crane ----------

  const steel = plain(STEEL, 0.38, 0.1)
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 9000, 16), steel)
  rail.rotation.z = Math.PI / 2
  rail.receiveShadow = true
  const bolts = new THREE.InstancedMesh(new THREE.SphereGeometry(2.2, 8, 6), plain('#9b968f', 0.5), 140)
  const trolley = new THREE.Group()
  const tBody = new THREE.Mesh(new RoundedBoxGeometry(62, 30, 30, 3, 7), steel)
  const wheelGeo = new THREE.CylinderGeometry(6, 6, 34, 16)
  for (const x of [-17, 17]) {
    const w = new THREE.Mesh(wheelGeo, steel); w.rotation.x = Math.PI / 2; w.position.set(x, 8, 0); trolley.add(w)
  }
  const hub = new THREE.Mesh(new RoundedBoxGeometry(22, 16, 20, 2, 4), steel); hub.position.y = -22
  trolley.add(tBody, hub)
  trolley.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true })
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1, 8), plain('#d9d6d0', 0.4))
  const hazard = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 16
    const g = c.getContext('2d')!
    g.fillStyle = '#F2B705'; g.fillRect(0, 0, 256, 16)
    g.fillStyle = '#16171c'
    for (let x = -16; x < 272; x += 32) { g.beginPath(); g.moveTo(x, 16); g.lineTo(x + 16, 0); g.lineTo(x + 32, 0); g.lineTo(x + 16, 16); g.fill() }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })
  })()
  const yellow = plain('#F2B705', 0.45)
  const dark = plain('#2a2c33', 0.5, 0.2)
  // trolley details: yellow band and a warning beacon
  const band = new THREE.Mesh(new THREE.BoxGeometry(63, 6, 31), yellow); band.position.y = -6
  const beaconMat = new THREE.MeshBasicMaterial({ color: '#FF8A1F' })
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 10), beaconMat); beacon.position.set(0, 18, 8)
  const beaconBase = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 3, 16), dark); beaconBase.position.set(0, 15.5, 8)
  trolley.add(band, beacon, beaconBase)
  const spreader = new THREE.Group()
  const plate = new THREE.Mesh(new RoundedBoxGeometry(58, 22, 30, 2, 5), yellow)
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 8, 16), steel); knob.position.y = 14
  const sBar = new THREE.Mesh(new THREE.BoxGeometry(110, 7, 12), hazard); sBar.position.y = -12
  spreader.add(plate, knob, sBar)
  for (const x of [-50, 50]) {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(3.2, 7, 10), dark)
    lock.rotation.x = Math.PI; lock.position.set(x, -19, 0)
    spreader.add(lock)
  }
  spreader.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true })
  scene.add(rail, bolts, trolley, cable, spreader)

  let trolleyX = 720
  let cableLen = REST_CABLE
  let railY = 0

  function setCrane() {
    trolley.position.set(trolleyX, railY - 6, 6)
    const top = railY - 31
    cable.scale.y = Math.max(1, cableLen)
    cable.position.set(trolleyX, top - cableLen / 2, 6)
    spreader.position.set(trolleyX, top - cableLen - SPREADER_H / 2, 6)
  }

  // ---------- Layout ----------

  const measure = document.createElement('canvas').getContext('2d')!
  let vw = 1, vh = 1, k = 1, n = 1, tx = 0, ty = 0, landscape = true
  const center = new THREE.Vector3()

  function toWorld(sx: number, sy: number) {
    return new THREE.Vector3((sx - tx) / k, -(sy - ty) / k, 0)
  }

  function layout() {
    vw = window.innerWidth
    vh = window.innerHeight
    landscape = vw / vh >= 1.05

    if (landscape) { k = Math.min(vw / 1440, vh / 900); n = Math.max(0.62, k) }
    else { n = Math.min(1, Math.max(0.62, vw / 560)); k = vw / 1130 }

    // giant word: as wide as the screen, baseline just above the bottom edge
    wordEl.style.fontSize = '100px'
    const w100 = wordEl.getBoundingClientRect().width || 1
    const fs = (100 * vw * 1.005) / w100
    wordEl.style.fontSize = `${fs}px`
    wordEl.style.left = `${-vw * 0.004}px`
    measure.font = `900 ${fs}px "Archivo X", "Archivo", sans-serif`
    const m = measure.measureText(wordEl.textContent || '')
    const fA = m.fontBoundingBoxAscent || fs * 0.9
    const fD = m.fontBoundingBoxDescent || fs * 0.25
    const cap = m.actualBoundingBoxAscent || fs * 0.72
    const baseGap = landscape ? 35 * k : 34 * n
    wordEl.style.bottom = `${baseGap - ((fs - (fA + fD)) / 2 + fD)}px`

    if (landscape) { tx = (vw - 1440 * k) / 2; ty = vh - 900 * k }
    else { tx = vw / 2 - 776 * k; ty = vh * 0.8 - 750 * k } // whole pile visible, clear of the bottom edge

    const railScreen = Math.max(73 * k, 73 * n)
    railY = -(railScreen - ty) / k
    // phones: the giant word sits at the top, behind the crane
    if (!landscape) wordEl.style.bottom = `${vh - railScreen - 10 - cap - ((fs - (fA + fD)) / 2 + fD)}px`
    const root = document.documentElement.style
    root.setProperty('--k', String(k))
    root.setProperty('--n', String(n))
    root.setProperty('--rail', `${railScreen}px`)
    root.setProperty('--hook', `${railScreen + (31 + REST_CABLE + SPREADER_H) * k}px`)

    renderer.setSize(vw, vh, false)
    camera.aspect = vw / vh
    center.copy(toWorld(vw / 2, vh / 2))
    const D = (vh / k / 2) / Math.tan(THREE.MathUtils.degToRad(10))
    const pitch = THREE.MathUtils.degToRad(8)
    camera.position.set(center.x, center.y + Math.sin(pitch) * D, Math.cos(pitch) * D)
    camera.near = 0.3 * D
    camera.far = 3 * D
    camera.lookAt(center)
    camera.updateProjectionMatrix()

    key.position.set(center.x - 500, center.y + 1500, 1100)
    key.target.position.copy(center)
    fill.position.set(center.x + 900, center.y + 200, 900)
    fill.target.position.copy(center)
    const ext = (Math.max(vw, vh) / k) * 0.75
    const sc = key.shadow.camera
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 10; sc.far = 6000
    sc.updateProjectionMatrix()

    rail.position.set(center.x, railY, -10)
    const mtx = new THREE.Matrix4()
    for (let i = 0; i < 140; i++) {
      mtx.makeTranslation(center.x - 70 * 72 + i * 72, railY, -3.5)
      bolts.setMatrixAt(i, mtx)
    }
    bolts.instanceMatrix.needsUpdate = true
    setCrane()

    layoutFloat()
    if (open && openState === 'hanging') {
      placeHanging(open)
      emitCard(open)
    }
  }

  // ---------- Phones: containers float up like bubbles as you scroll ----------

  // rows of the floating grid (screen space)
  const FLOAT_ROWS: ContainerId[][] = [['about'], ['klienta', 'sciaram33'], ['wth', 'semmi'], ['nicole', 'ponte']]
  const FLOAT_TILT: Record<ContainerId, [number, number, number]> = {
    about: [0.1, -0.18, 0.03], klienta: [0.12, 0.32, -0.06], sciaram33: [0.12, -0.32, 0.05],
    wth: [0.12, 0.3, 0.05], semmi: [0.12, -0.3, -0.05], nicole: [0.12, 0.28, -0.04], ponte: [0.12, -0.28, 0.06],
  }
  let scrollP = 0
  let openK = 0 // phones: the other containers sink back to the pile while one is open
  const floating = () => !landscape

  function layoutFloat() {
    if (landscape) return
    const widthOf = (b: Box) => vw * (b.spec.size === 'hero' ? 0.8 : 0.44)
    const heightOf = (b: Box) => (widthOf(b) * b.H) / b.L
    const rowsH = FLOAT_ROWS.map(r => Math.max(...r.map(id => heightOf(byId(id)))))
    const top = vh * 0.19
    const bottom = vh * 0.86
    const gap = Math.max(14, (bottom - top - rowsH.reduce((a, c) => a + c, 0)) / (FLOAT_ROWS.length + 1))
    let y = top + gap
    let order = 0
    FLOAT_ROWS.forEach((row, ri) => {
      row.forEach((id, ci) => {
        const b = byId(id)
        const cx = row.length === 1 ? vw / 2 : vw * (ci === 0 ? 0.27 : 0.73)
        const cy = y + rowsH[ri] / 2 + (row.length > 1 ? (ci === 0 ? -6 : 6) : 0)
        const w = toWorld(cx, cy)
        b.floatPos.set(w.x, w.y, 60)
        b.floatS = widthOf(b) / (b.L * k)
        const t = FLOAT_TILT[id]
        b.floatQuat.setFromEuler(new THREE.Euler(t[0], t[1], t[2]))
        b.order = order++
      })
      y += rowsH[ri] + gap
    })
  }

  // rest pose of a box right now (pile on desktop, pile → bubbles on phones)
  const tmpQ = new THREE.Quaternion()
  function restPose(b: Box, time = performance.now() / 1000) {
    const pos = b.homePos.clone()
    const quat = b.homeQuat.clone()
    let s = 1
    // dropped because the box under it was lifted
    const dep = Object.values(DEPENDENTS).flat().find(d => d && d.id === b.spec.id)
    if (dep && b.drop > 0) {
      pos.y -= dep.dy * b.drop
      tmpQ.setFromEuler(new THREE.Euler(b.spec.rot[0] + (dep.rx ?? 0) * b.drop, b.spec.rot[1], b.spec.rot[2] + (dep.rz ?? 0) * b.drop))
      quat.copy(tmpQ)
    }
    if (floating()) {
      const raw = Math.min(1, Math.max(0, scrollP * 1.5 - b.order * 0.07))
      const e = ease.outCubic(raw) * (1 - openK)
      if (e > 0) {
        pos.lerp(b.floatPos, e)
        quat.slerp(b.floatQuat, e)
        s = 1 + (b.floatS - 1) * e
        // gentle bobbing, like bubbles
        pos.y += Math.sin(time * 1.3 + b.phase) * 7 * e
        pos.x += Math.cos(time * 0.9 + b.phase) * 4 * e
        tmpQ.setFromEuler(new THREE.Euler(0, 0, Math.sin(time * 1.1 + b.phase) * 0.04 * e))
        quat.multiply(tmpQ)
      }
      pos.add(b.drag)
    }
    return { pos, quat, s }
  }

  function updateFloat(dt: number, time: number) {
    if (!floating()) return
    openK += ((open ? 1 : 0) - openK) * Math.min(1, dt * 5)
    for (const b of boxes) {
      // dependents drop/rise smoothly
      b.drop += (b.dropTarget - b.drop) * Math.min(1, dt * 9)
      // dragged boxes spring back to their place
      if (dragging?.b !== b) {
        b.dragV.addScaledVector(b.drag, -28 * dt).multiplyScalar(Math.max(0, 1 - 5 * dt))
        b.drag.addScaledVector(b.dragV, dt)
      }
      if (b.anim) continue
      const r = restPose(b, time)
      b.group.position.copy(r.pos)
      b.group.quaternion.copy(r.quat)
      b.group.scale.setScalar(r.s)
    }
  }

  function setScroll(p: number) { scrollP = Math.min(1, Math.max(0, p)) }

  // ---------- Hang target ----------

  function pileTop() {
    let top = -Infinity
    for (const b of boxes) {
      const pos = b.homePos
      top = Math.max(top, pos.y + b.H / 2 + 20)
    }
    return top
  }

  function hangTarget(b: Box) {
    if (landscape) {
      // Big enough to hold a readable card, never taller than the space under the rail
      const railScreen = Math.max(73 * k, 73 * n)
      const bodyH = Math.min(Math.max(350 * k, Math.min(250, vh * 0.52)), vh - railScreen - 110) / k
      const fitH = bodyH
      const fitW = Math.min(2.45 * bodyH, (vw * 0.62) / k)
      const s = Math.min(fitW / b.L, fitH / b.H)
      const y = railY - 48 * Math.min(1, bodyH / 218) - (b.H * s) / 2
      // in front of the pile, so it never passes through it
      return { pos: new THREE.Vector3(center.x, y, 90 + (b.D * s) / 2), s }
    }
    const top = railY - 40
    const bottom = pileTop() + 30
    const gap = Math.max(60, top - bottom)
    // Phones: hang it high and smaller, the slides go in a sheet under it
    const fitW = (vw * 0.7) / k
    const fitH = Math.min(0.5 * fitW, gap * 0.55)
    const s = Math.min(fitW / b.L, fitH / b.H)
    return { pos: new THREE.Vector3(center.x, top - 40 / k - (b.H * s) / 2, 90 + (b.D * s) / 2), s }
  }

  function placeHanging(b: Box) {
    const h = hangTarget(b)
    b.group.position.copy(h.pos)
    b.group.quaternion.identity()
    b.group.scale.setScalar(h.s)
    followAttach(b)
  }

  function attachPoint(b: Box) {
    b.group.updateMatrixWorld(true)
    return b.group.localToWorld(new THREE.Vector3(0, b.H / 2, 0))
  }
  function followAttach(b: Box) {
    const a = attachPoint(b)
    trolleyX = a.x
    cableLen = Math.max(4, railY - 31 - a.y - SPREADER_H)
    setCrane()
  }

  // ---------- Doors ----------

  const theta = () => THREE.MathUtils.degToRad(landscape ? 122 : 98)
  function setDoors(b: Box, a: number) {
    b.doorOpen = a
    b.doorL.rotation.y = -theta() * a
    b.doorR.rotation.y = theta() * a
    b.label.material.opacity = Math.max(0, 1 - 8 * a)
    b.label.visible = b.label.material.opacity > 0.001
  }

  // ---------- Card rectangle ----------

  function cardRect(b: Box): Rect {
    b.group.updateMatrixWorld(true)
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const p = b.group.localToWorld(new THREE.Vector3(sx * (b.L / 2 - F), sy * (b.H / 2 - F), -b.D / 2 + T)).project(camera)
      const x = (p.x * 0.5 + 0.5) * vw
      const y = (-p.y * 0.5 + 0.5) * vh
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y)
    }
    return { left: minX, top: minY, width: maxX - minX, height: maxY - minY }
  }
  function emitCard(b: Box) { opts.onCard(b.spec.id, cardRect(b)) }

  function setShadows(b: Box, on: boolean) {
    b.group.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = on })
  }

  // ---------- Tweens ----------

  const tweens: Tween[] = []
  function tween(dur: number, e: (t: number) => number, update?: (v: number) => void) {
    return new Promise<void>(resolve => {
      if (reduced || dur <= 0) { update?.(1); resolve(); return }
      tweens.push({ dur, t: 0, ease: e, update, done: resolve })
    })
  }
  const wait = (s: number) => tween(s, ease.linear)

  // dependents: drop when the support goes up, ride back when it comes down
  function dropDependents(id: ContainerId) {
    if (floating()) { for (const d of DEPENDENTS[id] ?? []) byId(d.id).dropTarget = 1; return }
    for (const d of DEPENDENTS[id] ?? []) {
      const b = byId(d.id)
      const fromPos = b.group.position.clone()
      const fromQuat = b.group.quaternion.clone()
      const toPos = b.homePos.clone(); toPos.y -= d.dy
      const e = new THREE.Euler(b.spec.rot[0] + (d.rx ?? 0), b.spec.rot[1], b.spec.rot[2] + (d.rz ?? 0))
      const toQuat = new THREE.Quaternion().setFromEuler(e)
      tween(0.38, ease.inQuad, v => {
        b.group.position.lerpVectors(fromPos, toPos, v)
        b.group.quaternion.slerpQuaternions(fromQuat, toQuat, v)
      }).then(() => tween(0.18, ease.linear, v => {
        b.group.position.y = toPos.y + Math.sin(Math.PI * v) * (1 - v) * 4
      }))
    }
  }
  function raiseDependents(id: ContainerId) {
    if (floating()) { for (const d of DEPENDENTS[id] ?? []) byId(d.id).dropTarget = 0; return }
    for (const d of DEPENDENTS[id] ?? []) {
      const b = byId(d.id)
      const fromPos = b.group.position.clone()
      const fromQuat = b.group.quaternion.clone()
      tween(0.3, ease.outQuad, v => {
        b.group.position.lerpVectors(fromPos, b.homePos, v)
        b.group.quaternion.slerpQuaternions(fromQuat, b.homeQuat, v)
      })
    }
  }

  // ---------- Pick and close ----------

  let open: Box | null = null
  let openState: 'none' | 'moving' | 'hanging' = 'none'
  let busy = false
  let wanted: ContainerId | null = null

  async function pickUp(b: Box) {
    b.anim = true
    b.drag.set(0, 0, 0); b.dragV.set(0, 0, 0)
    open = b
    openState = 'moving'
    opts.onOpen(b.spec.id, false)
    const a = attachPoint(b)
    const fromX = trolleyX
    await tween(0.22 + Math.abs(a.x - fromX) / 2600, ease.inOutCubic, v => { trolleyX = fromX + (a.x - fromX) * v; setCrane() })
    const fromLen = cableLen
    const toLen = Math.max(4, railY - 31 - a.y - SPREADER_H)
    await tween(0.36, ease.outQuad, v => { cableLen = fromLen + (toLen - fromLen) * v; setCrane() })
    await wait(0.08)

    setShadows(b, false)
    wait(0.12).then(() => dropDependents(b.spec.id))
    const h = hangTarget(b)
    const fromPos = b.group.position.clone()
    const fromQuat = b.group.quaternion.clone()
    const ident = new THREE.Quaternion()
    await tween(0.55, ease.outQuad, v => {
      b.group.position.lerpVectors(fromPos, h.pos, v)
      b.group.quaternion.slerpQuaternions(fromQuat, ident, v)
      b.group.scale.setScalar(1 + (h.s - 1) * v)
      followAttach(b)
    })
    await tween(0.7, ease.linear, v => {
      b.group.rotation.set(0, 0, 0.03 * Math.sin(3 * Math.PI * v) * (1 - v))
      followAttach(b)
    })
    b.group.rotation.set(0, 0, 0)
    openState = 'hanging'
    await wait(0.05)
    emitCard(b)
    await tween(0.42, ease.outCubic, v => setDoors(b, v))
    opts.onOpen(b.spec.id, true)
  }

  async function closeBox(b: Box) {
    opts.onCard(null, null)
    wait(0.2).then(() => { if (open !== b) clearDoorImages(b) })
    opts.onOpen(b.spec.id, false)
    openState = 'moving'
    await tween(0.17, ease.inQuad, v => setDoors(b, 1 - v))
    await wait(0.06)
    const fromPos = b.group.position.clone()
    const fromQuat = b.group.quaternion.clone()
    const fromS = b.group.scale.x
    wait(0.24).then(() => raiseDependents(b.spec.id))
    await tween(0.42, ease.inOutQuad, v => {
      const r = restPose(b)
      b.group.position.lerpVectors(fromPos, r.pos, v)
      b.group.quaternion.slerpQuaternions(fromQuat, r.quat, v)
      b.group.scale.setScalar(fromS + (r.s - fromS) * v)
      followAttach(b)
    })
    await tween(0.2, ease.linear, v => {
      const r = restPose(b)
      b.group.position.copy(r.pos)
      b.group.position.y += Math.sin(Math.PI * v) * (1 - v) * 5
      b.group.quaternion.copy(r.quat)
      b.group.scale.setScalar(r.s)
      followAttach(b)
    })
    b.anim = false
    if (!floating()) b.group.position.copy(b.homePos)
    setShadows(b, true)
    open = null
    openState = 'none'
    opts.onOpen(null, false)
    const fromLen = cableLen
    await tween(0.3, ease.outQuad, v => { cableLen = fromLen + (REST_CABLE - fromLen) * v; setCrane() })
  }

  // Move towards the wanted state, one container at a time
  const openNow = () => open?.spec.id ?? null
  async function show(id: ContainerId | null) {
    wanted = id
    if (busy) return
    busy = true
    try {
      while (openNow() !== wanted) {
        if (open) await closeBox(open)
        else if (wanted) await pickUp(byId(wanted))
      }
    } finally {
      busy = false
    }
  }

  // ---------- Pointer ----------

  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  function hit(e: PointerEvent): { id: ContainerId; door: -1 | 1 | 0 } | null {
    pointer.set((e.clientX / vw) * 2 - 1, -(e.clientY / vh) * 2 + 1)
    raycaster.setFromCamera(pointer, camera)
    const hits = raycaster.intersectObjects(boxes.map(b => b.group), true)
    for (const h of hits) {
      let o: THREE.Object3D | null = h.object
      let door: -1 | 1 | 0 = 0
      while (o && !o.userData.id) { if (o.userData.door) door = o.userData.door; o = o.parent }
      if (o) {
        const id = o.userData.id as ContainerId
        const isOpen = open?.spec.id === id && openState === 'hanging' && (open?.doorOpen ?? 0) > 0.9
        return { id, door: isOpen ? door : 0 }
      }
    }
    return null
  }
  let dragging: { b: Box; x: number; y: number; t: number } | null = null
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const now = performance.now()
      const dx = (e.clientX - dragging.x) / k
      const dy = -(e.clientY - dragging.y) / k
      dragging.b.drag.x += dx; dragging.b.drag.y += dy
      const dtt = Math.max(0.008, (now - dragging.t) / 1000)
      dragging.b.dragV.set(dx / dtt, dy / dtt, 0)
      dragging.x = e.clientX; dragging.y = e.clientY; dragging.t = now
      return
    }
    canvas.style.cursor = hit(e) ? 'pointer' : 'default'
  }
  let downAt: { x: number; y: number } | null = null
  const onDown = (e: PointerEvent) => {
    downAt = { x: e.clientX, y: e.clientY }
    if (floating()) {
      const h = hit(e)
      if (h && open?.spec.id !== h.id) {
        const b = byId(h.id)
        if (!b.anim) {
          dragging = { b, x: e.clientX, y: e.clientY, t: performance.now() }
          canvas.setPointerCapture?.(e.pointerId)
        }
      }
    }
  }
  // on phones a touch that starts on a container moves it instead of scrolling the page
  const onTouchStart = (e: TouchEvent) => {
    if (!floating() || e.touches.length !== 1) return
    const t = e.touches[0]
    const h = hit({ clientX: t.clientX, clientY: t.clientY } as PointerEvent)
    if (h) e.preventDefault()
  }
  const onUp = (e: PointerEvent) => {
    const wasDragging = dragging
    dragging = null
    if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 8) return
    if (wasDragging) { wasDragging.b.dragV.set(0, 0, 0) }
    const h = hit(e)
    if (!h) return
    const side = h.door ? (h.door < 0 ? byId(h.id).doorImgL : byId(h.id).doorImgR) : null
    if (side && side.visible && opts.onDoor) opts.onDoor(h.door as -1 | 1)
    else opts.onPick(h.id)
  }
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', () => { dragging = null })
  canvas.addEventListener('touchstart', onTouchStart, { passive: false })

  // ---------- Loop ----------

  let raf = 0
  let last = performance.now()
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i]
      tw.t = Math.min(tw.dur, tw.t + dt)
      tw.update?.(tw.ease(tw.t / tw.dur))
      if (tw.t >= tw.dur) { tweens.splice(i, 1); tw.done() }
    }
    updateFloat(dt, now / 1000)
    beaconMat.color.set(openState === 'moving' && Math.floor(now / 260) % 2 === 0 ? '#FFD27A' : '#FF8A1F')
    renderer.render(scene, camera)
    raf = requestAnimationFrame(frame)
  }

  const onResize = () => layout()
  window.addEventListener('resize', onResize)
  layout()
  setCrane()
  raf = requestAnimationFrame(frame)

  return {
    show,
    setLabels,
    setScroll,
    setDoorImages,
    relayout: layout,
    destroy() {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('touchstart', onTouchStart)
      renderer.dispose()
    },
  }
}
