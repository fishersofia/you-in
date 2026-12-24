// The vortex: every campaign is a curved card riding a helix that spirals into a
// point of light. Scroll moves the helix toward the camera, speed bends the cards
// harder, and an opened card peels out, flies to the slot the DOM gives it and
// unrolls flat. Cards are bent on the CPU (82 vertices each), so raycasting
// hits the real curved surface.
import * as THREE from 'three'

export const CARD_W = 1.7
export const CARD_H = CARD_W / 0.72
const SEG = 40

type Rig = { axis: THREE.Vector2; r: number; step: number; dz: number; z0: number; tilt: number; theta0: number; fov: number }

type Opts = {
  canvases: HTMLCanvasElement[]
  colors: string[]
  dark: boolean
  reduced: boolean
  onFrame?: (progress: number) => void
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

const BG_DARK = rgb('#060607')
const BG_LIGHT = rgb('#FFFFFF')

const cardVert = /* glsl */ `
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`

const cardFrag = /* glsl */ `
uniform sampler2D map;
uniform vec3 uBack;
uniform vec3 uFog;
uniform vec3 uCore;
uniform vec3 uLit;
uniform vec2 uSize;
uniform float uFogAmt;
uniform float uAlpha;
uniform float uHover;
uniform float uGlint;
uniform float uLoaded;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
void main() {
  vec2 q = (vUv - 0.5) * uSize;
  float rad = 0.147;
  vec2 b = uSize * 0.5 - rad;
  vec2 e = abs(q) - b;
  float d = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - rad;
  float aa = max(fwidth(d) * 1.2, 1e-4);
  float m = 1.0 - smoothstep(-aa, aa, d);
  if (m < 0.002) discard;
  vec3 V = normalize(cameraPosition - vW);
  vec3 N = normalize(vN);
  vec3 col;
  if (gl_FrontFacing) {
    col = mix(uBack, texture2D(map, vUv).rgb, uLoaded);
  } else {
    col = uBack * 0.58;
    N = -N;
  }
  float facing = clamp(dot(N, V), 0.0, 1.0);
  vec3 L = normalize(uCore - vW);
  float lam = max(dot(N, L), 0.0);
  float edge = smoothstep(-0.05, 0.0, d);
  float fres = pow(1.0 - facing, 3.0);
  col *= 0.84 + 0.16 * facing;
  col += uLit * (edge * 0.23 + fres * 0.13) * (0.35 + lam);
  float g = vUv.x * 0.85 + vUv.y * 0.4 - uGlint;
  col += uLit * 0.075 * exp(-g * g * 60.0) * step(-0.4, uGlint) * step(uGlint, 1.6);
  col += uHover * 0.035;
  col = mix(col, uFog, clamp(uFogAmt, 0.0, 1.0));
  float texAlpha = gl_FrontFacing ? mix(0.28, texture2D(map, vUv).a, uLoaded) : 0.27;
  float glassAlpha = max(texAlpha, edge * 0.48 + fres * 0.18);
  gl_FragColor = vec4(col, m * uAlpha * glassAlpha);
}`

class Card {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  tex: THREE.CanvasTexture
  base: Float32Array
  k = -1
  fan = 0
  leaves: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  hover = 0
  glint = 2
  alpha = 0
  ov = 0
  from = 0
  to = 0
  t = 1
  roll = 1

  constructor(canvas: HTMLCanvasElement, color: string, maxAniso: number) {
    const geo = new THREE.PlaneGeometry(CARD_W, CARD_H, SEG, 1)
    const p = geo.attributes.position.array as Float32Array
    this.base = new Float32Array((p.length / 3) * 2)
    for (let v = 0; v < p.length / 3; v++) {
      this.base[v * 2] = p[v * 3]
      this.base[v * 2 + 1] = p[v * 3 + 1]
    }
    this.tex = new THREE.CanvasTexture(canvas)
    this.tex.colorSpace = THREE.NoColorSpace
    this.tex.anisotropy = maxAniso
    this.tex.minFilter = THREE.LinearMipmapLinearFilter
    const mat = new THREE.ShaderMaterial({
      vertexShader: cardVert,
      fragmentShader: cardFrag,
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        map: { value: this.tex },
        uBack: { value: rgb(color) },
        uFog: { value: BG_DARK.clone() },
        uCore: { value: new THREE.Vector3() },
        uLit: { value: new THREE.Vector3(1, 1, 1) },
        uSize: { value: new THREE.Vector2(CARD_W, CARD_H) },
        uFogAmt: { value: 0 },
        uAlpha: { value: 1 },
        uHover: { value: 0 },
        uGlint: { value: 2 },
        uLoaded: { value: 0 },
      },
    })
    this.mesh = new THREE.Mesh(geo, mat)
    // Two translucent prints share the portrait's bent geometry, but never its hit area.
    for (let j = 0; j < 2; j++) {
      const ink = new THREE.ShaderMaterial({
        vertexShader: cardVert, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: { tint: mat.uniforms.uBack, opacity: {value: 0}, layer: {value: j} },
        fragmentShader: `
          varying vec2 vUv;
          uniform vec3 tint;
          uniform float opacity, layer;
          void main(){
            vec2 q=abs((vUv-.5)*vec2(.72,1.)) - vec2(.298,.438);
            float edge=length(max(q,0.))-.062;
            float a=1.-smoothstep(-.003,.003,edge);
            vec3 highlight=mix(vec3(.86,1.,.28),vec3(.75,.85,1.),layer);
            vec3 col=mix(tint,highlight,smoothstep(.04,1.1,vUv.x*.62+vUv.y*.64));
            gl_FragColor=vec4(col,a*opacity);
          }`
      })
      const leaf = new THREE.Mesh(geo,ink)
      leaf.renderOrder=-1-j
      this.mesh.add(leaf)
      this.leaves.push(leaf)
    }
    this.mesh.frustumCulled = false
  }

  bend(k: number) {
    if (Math.abs(k - this.k) < 1e-4) return
    this.k = k
    const g = this.mesh.geometry
    const pos = g.attributes.position.array as Float32Array
    const nor = g.attributes.normal.array as Float32Array
    for (let v = 0; v < this.base.length / 2; v++) {
      const x = this.base[v * 2]
      const y = this.base[v * 2 + 1]
      if (k < 1e-4) {
        pos[v * 3] = x
        pos[v * 3 + 2] = 0
        nor[v * 3] = 0
        nor[v * 3 + 2] = 1
      } else {
        const a = x * k
        pos[v * 3] = Math.sin(a) / k
        pos[v * 3 + 2] = (1 - Math.cos(a)) / k
        nor[v * 3] = -Math.sin(a)
        nor[v * 3 + 2] = Math.cos(a)
      }
      pos[v * 3 + 1] = y
      nor[v * 3 + 1] = 0
    }
    g.attributes.position.needsUpdate = true
    g.attributes.normal.needsUpdate = true
    g.computeBoundingSphere()
  }
}

export class Vortex {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(52, 1, 0.05, 120)

  private cards: Card[] = []
  private ray = new THREE.Raycaster()
  private raf = 0
  private last = 0
  private running = false
  private paused = false
  private visible = true
  private io: IntersectionObserver
  private ro: ResizeObserver
  private w = 1
  private h = 1
  private rig: Rig = { axis: new THREE.Vector2(), r: 3, step: 1, dz: 2, z0: -5, tilt: 0.8, theta0: 2.2, fov: 52 }

  private target = 0
  private disp = -5.5
  private warp = 0
  private spin = 0
  private dark: boolean
  private reduced: boolean
  private pointer = new THREE.Vector2()
  private look = new THREE.Vector2()
  private hovered = -1
  private matching = false
  private titleW = .46
  private titleH = .2
  reserveTitle(w: number,h: number){
    this.titleW = w
    this.titleH = h
  }
  private blend = 0
  setMatch(pressed: boolean) {
    this.matching = pressed
  }
  private openIdx: number | null = null
  private openAny = 0
  private slot: HTMLElement | null = null
  private onFrame?: (p: number) => void

  // scratch
  private m4 = new THREE.Matrix4()
  private v1 = new THREE.Vector3()
  private v2 = new THREE.Vector3()
  private vx = new THREE.Vector3()
  private vy = new THREE.Vector3()
  private vn = new THREE.Vector3()
  private q1 = new THREE.Quaternion()
  private q2 = new THREE.Quaternion()
  private q3 = new THREE.Quaternion()
  private e1 = new THREE.Euler()
  private core = new THREE.Vector3()

  constructor(private host: HTMLElement, opts: Opts) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    this.renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(this.renderer.domElement)
    this.dark = opts.dark
    this.reduced = opts.reduced
    this.onFrame = opts.onFrame
    if (this.reduced) this.disp = 0

    const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy())
    opts.canvases.forEach((c, i) => {
      const card = new Card(c, opts.colors[i], aniso)
      this.cards.push(card)
      this.scene.add(card.mesh)
    })
    this.setTheme(this.dark)

    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(host)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      this.sync()
    })
    this.io.observe(host)
    document.addEventListener('visibilitychange', this.sync)
    this.resize()
    this.sync()
  }

  get count() {
    return this.cards.length
  }

  setTarget(p: number) {
    this.target = p
  }

  setPointer(nx: number, ny: number) {
    this.pointer.set(nx, ny)
  }

  setHover(i: number) {
    if (i === this.hovered) return
    this.hovered = i
    // Keep hover clean: no extra prints or light flashes behind the portrait.
  }

  setSlot(el: HTMLElement | null) {
    this.slot = el
  }

  setReduced(r: boolean) {
    this.reduced = r
  }

  setTheme(dark: boolean) {
    this.dark = dark
    const bg = dark ? BG_DARK : BG_LIGHT
    this.renderer.setClearColor(new THREE.Color(bg.x, bg.y, bg.z), 0)
    for (const c of this.cards) {
      c.mesh.material.uniforms.uFog.value.copy(bg)
      c.mesh.material.uniforms.uLit.value.set(...((dark ? [1, 0.96, 0.95] : [1, 1, 1]) as [number, number, number]))
    }
  }

  // The card canvases are drawn after images and fonts load.
  refresh(i: number) {
    const c = this.cards[i]
    if (!c) return
    c.tex.needsUpdate = true
    c.mesh.material.uniforms.uLoaded.value = 1
  }

  open(i: number | null) {
    const prev = this.openIdx
    this.openIdx = i
    const go = (c: Card, to: number) => {
      c.from = c.ov
      c.to = to
      c.t = 0
      c.roll = 0
    }
    if (prev !== null && prev !== i) go(this.cards[prev], 0)
    if (i !== null && prev !== i) go(this.cards[i], 1)
  }

  // Project the live pose so the portrait travels from the card actually selected.
  bounds(i: number) {
    const { mesh } = this.cards[i]
    const host = this.host.getBoundingClientRect()
    const box = new THREE.Box3()
    const vertices = mesh.geometry.attributes.position
    const point = new THREE.Vector3()
    for (let j = 0; j < vertices.count; j++) {
      point.fromBufferAttribute(vertices,j).applyMatrix4(mesh.matrixWorld).project(this.camera)
      box.expandByPoint(point)
    }
    return { left:host.left+(1+box.min.x)*host.width/2, top:host.top+(1-box.max.y)*host.height/2,
      width:(box.max.x-box.min.x)*host.width/2, height:(box.max.y-box.min.y)*host.height/2 }
  }

  // Which card is under a client-space point, or -1.
  pick(clientX: number, clientY: number) {
    const r = this.host.getBoundingClientRect()
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    this.ray.setFromCamera(ndc, this.camera)
    const meshes = this.cards.filter((c) => c.alpha > 0.35).map((c) => c.mesh)
    const hit = this.ray.intersectObjects(meshes, false)[0]
    return hit ? this.cards.findIndex((c) => c.mesh === hit.object) : -1
  }

  // Render only while the hero is on screen and the tab is visible.
  setPaused(paused: boolean) {
    this.paused = paused
    this.sync()
  }

  private sync = () => {
    const should = !this.paused && this.visible && document.visibilityState === 'visible'
    if (should && !this.running) {
      this.running = true
      this.last = performance.now()
      this.raf = requestAnimationFrame(this.frame)
    } else if (!should && this.running) {
      this.running = false
      cancelAnimationFrame(this.raf)
    }
  }

  private resize() {
    const w = Math.max(1, this.host.clientWidth)
    const h = Math.max(1, this.host.clientHeight)
    this.w = w
    this.h = h
    this.renderer.setSize(w, h, false)
    const aspect = w / h
    const portrait = aspect < 0.86
    this.rig = portrait
      ? { axis: new THREE.Vector2(0.25, -1.0), r: 2.45, step: 0.82, dz: 1.4, z0: -10.3, tilt: 4.2, theta0: 2.63, fov: 64 }
      : { axis: new THREE.Vector2(1.0, -0.8), r: 3.3, step: 0.8, dz: 1.35, z0: -7.48, tilt: 3.8, theta0: 2.30, fov: 50 }
    this.camera.fov = this.rig.fov
    this.camera.aspect = aspect
    this.camera.updateProjectionMatrix()
  }

  // Calculate the available orbit from the actual curved card's projection.
  // Choosing positions within this continuous ellipse keeps the original helix
  // motion and avoids moving individual cards abruptly when they reach an edge.
  private placeOnOrbit(card: Card, depth: number, cs: number, sn: number, phase: number): number {
    const positions = card.mesh.geometry.attributes.position
    const vertical = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * (1 - Math.min(.36, (this.w < 620 ? 148 : 193) / this.h))
    const horizontal = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.aspect * .94
    this.q2.copy(this.camera.quaternion).invert().multiply(this.q1)
    let scale = 1 + card.hover * .035
    const mobile = this.w/this.h < .86
    const recedeX = .998 / (1 + Math.max(0, phase) * .008)
    const recedeY = .998 / (1 + Math.max(0, phase) * .01)
    const hover = 1 - card.hover * .012
    const rx = Math.abs(cs)**.87 * recedeX * hover
    const ry = Math.abs(sn)**.87 * recedeY * hover
    const fullY = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    const fullX = fullY * this.camera.aspect
    const guardX = this.titleW + (mobile ? .035 : .026)
    const guardY = this.titleH + (mobile ? .032 : .04)
    // Cap the projection only when both axes could cross the headline.
    const availableX = (rx*horizontal - guardX*fullX)*depth/(1+rx)
    const availableY = (ry*vertical - guardY*fullY)*depth/(1+ry)
    let maxX = 0, maxY = 0

    // Work from the deformed geometry, including the outer edges of the bend.
    for (let vertex = 0; vertex < positions.count; vertex++) {
      this.v2.fromBufferAttribute(positions, vertex).applyQuaternion(this.q2)
      const width = Math.abs(this.v2.x) + horizontal * this.v2.z
      const height = Math.abs(this.v2.y) + vertical * this.v2.z
      maxX=Math.max(maxX, Math.abs(this.v2.x) + .5*fullX*Math.abs(this.v2.z))
      maxY=Math.max(maxY, Math.abs(this.v2.y) + .48*fullY*Math.abs(this.v2.z))
      if (width > 0) scale = Math.min(scale, horizontal * depth / width)
      if (height > 0) scale = Math.min(scale, vertical * depth / height)
    }

    const dx = availableX / maxX, dy = availableY / maxY
    const limit = (dx + dy + Math.hypot(dx - dy,.12)) * .5
    const preferred = mobile ? Math.min(1, .32*this.w/this.h*depth*2*fullY/CARD_W) : 1
    const maxSize = scale*preferred
    scale = Math.max(.24, .5*(maxSize + limit - Math.hypot(maxSize-limit,.102)))
    let left = -Infinity, right = Infinity, bottom = -Infinity, top = Infinity
    for (let vertex = 0; vertex < positions.count; vertex++) {
      this.v2.fromBufferAttribute(positions, vertex).applyQuaternion(this.q2).multiplyScalar(scale)
      const distance = depth - this.v2.z
      left = Math.max(left, -horizontal * distance - this.v2.x)
      right = Math.min(right, horizontal * distance - this.v2.x)
      bottom = Math.max(bottom, -vertical * distance - this.v2.y)
      top = Math.min(top, vertical * distance - this.v2.y)
    }

    const x = (left + right) * .5 + (right - left) * .5 * Math.sign(cs) * rx
    const y = (bottom + top) * .5 + (top - bottom) * .5 * Math.sign(sn) * ry
    this.v1.set(x, y, -depth).applyMatrix4(this.camera.matrixWorld)
    return scale
  }

  private frame = (now: number) => {
    if (!this.running) return
    this.raf = requestAnimationFrame(this.frame)
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    const N = this.cards.length
    const rig = this.rig
    const reduced = this.reduced

    // Progress follows the scroll with a soft lag; its speed drives the warp.
    const prev = this.disp
    this.disp += (this.target - this.disp) * (1 - Math.exp(-dt * (reduced ? 40 : 6)))
    const vel = dt > 0 ? (this.disp - prev) / dt : 0
    const warpTo = reduced ? 0 : clamp(Math.abs(vel) * 0.32, 0, 1.3)
    this.warp += (warpTo - this.warp) * (1 - Math.exp(-dt * 5))
    if (!reduced) this.spin += dt * 0.03 * (1 - this.openAny * 0.7)
    this.onFrame?.(this.disp)

    const openTo = this.openIdx === null ? 0 : 1
    this.openAny += (openTo - this.openAny) * (1 - Math.exp(-dt * 5))

    // Camera leans a touch toward the pointer.
    const lookTo = reduced ? 0 : 1
    this.look.x += (this.pointer.x * lookTo - this.look.x) * (1 - Math.exp(-dt * 3))
    this.look.y += (this.pointer.y * lookTo - this.look.y) * (1 - Math.exp(-dt * 3))
    this.camera.rotation.set(this.look.y * 0.035, -this.look.x * 0.05, 0)
    this.camera.updateMatrixWorld()


    this.core.set(rig.axis.x, rig.axis.y, rig.z0 - rig.dz * (N - 2))
    // Where an opened card should sit: the DOM slot, fitted to portrait aspect.
    let slotX = 0
    let slotY = 0
    let slotD = 4
    if (this.slot && (this.openIdx !== null || this.openAny > 0.01)) {
      const hr = this.host.getBoundingClientRect()
      const sr = this.slot.getBoundingClientRect()
      const px = Math.max(40, Math.min(sr.width, sr.height * (CARD_W / CARD_H)))
      const half = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
      slotD = (CARD_W * this.h) / (2 * px * half)
      const ppu = this.h / (2 * slotD * half)
      slotX = (sr.left - hr.left + sr.width / 2 - this.w / 2) / ppu
      slotY = -(sr.top - hr.top + sr.height / 2 - this.h / 2) / ppu
    }

    // Two participants leave the same helix and meet around their common interest.
    const paired = this.matching
    this.blend = reduced ? Number(paired) : clamp(this.blend + (paired ? 1 : -1) * dt / .88, 0, 1)
    const meet = easeInOut(this.blend)
    const handheld = this.w / this.h < .86
    for (let i = 0; i < N; i++) {
      const c = this.cards[i]
      const u = c.mesh.material.uniforms
      // Position along the helix, wrapped so cards loop from behind you to the far end.
      let s = (((i - this.disp) % N) + N) % N
      if (s > N - .52) s -= N
      // Distribute seven different faces on one turn, with a small interval for entry and exit.
      const near = Math.exp(-.84*s*s)
      const separation = clamp((this.camera.aspect - 1) * .42, 0, .218)
      const angle = rig.theta0 + (s*(2*Math.PI/N) - separation*near) * (1 - this.warp * .06) + this.spin
      // Increase angular travel near the sides of a wide screen.
      const correction = clamp((this.camera.aspect - .93) * .2, -.075, .13)
      const th = angle + correction * Math.sin(2 * angle)
      const z = rig.z0 - s * rig.dz * .74 * (1 + this.warp * 0.2)
      const cs = Math.cos(th)
      const sn = Math.sin(th)

      c.hover += ((this.hovered === i && this.openIdx === null ? 1 : 0) - c.hover) * (1 - Math.exp(-dt * 9))
      if (c.glint < 1.6) c.glint += dt * 2.2

      // Face the axis (tipped toward the camera) and keep "up" as close to world-up
      // as the card's plane allows, so headlines stay readable all the way round.
      this.vn.set(-cs, -sn, rig.tilt * (1 + c.hover * 0.35)).normalize()
      this.vy.set(0, 1, 0).addScaledVector(this.vn, -this.vn.y).normalize()
      this.vx.crossVectors(this.vy, this.vn)
      this.m4.makeBasis(this.vx, this.vy, this.vn)
      this.q1.setFromRotationMatrix(this.m4)

      // Open / close tween.
      if (c.t < 1) {
        c.t = Math.min(1, c.t + dt / (reduced ? 0.32 : c.to > c.from ? 0.66 : 0.48))
        const e = c.to > c.from ? easeInOut(c.t) : easeOut(c.t)
        c.ov = c.from + (c.to - c.from) * e
      }
      let ov = c.ov
      let fade = 1
      if (reduced && c.t < 1) {
        // No flight: jump at the midpoint and cross-fade instead.
        ov = c.t < 0.5 ? c.from : c.to
        fade = Math.abs(1 - 2 * c.t)
      }

      const curve = 0.065 * (1 + this.warp * 0.9) * (1 - c.hover * 0.25)
      c.bend(curve * (1 - smooth(0.12, 0.85, ov)) * (i < 2 ? 1 - meet : 1))
      let orbitScale = this.placeOnOrbit(c, Math.max(2.5, -z - .3 * c.hover), cs, sn, s)

      if (meet > 0 && i < 2) {
        // These coordinates also position the name labels beneath the photos.
        const x = (i ? 1 : -1) * (handheld ? .208 : .307) * this.w
        const y = (handheld ? .245 : .092) * this.h
        const size = Math.min(this.h * (handheld ? .168 : .29), this.w * (handheld ? .30 : .19))
        const dist = CARD_W * this.h / (2 * size * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)))
        this.v2.set(x * CARD_W / size, y * CARD_W / size, -dist).applyMatrix4(this.camera.matrixWorld)
        this.v1.lerp(this.v2, meet)
        this.q1.slerp(this.camera.quaternion, meet)
        orbitScale = THREE.MathUtils.lerp(orbitScale, 1, meet)
      }

      if (ov > 0.0001) {
        // Target pose in front of the camera, with a little pointer tilt.
        this.v2.set(slotX, slotY, -slotD).applyMatrix4(this.camera.matrixWorld)
        this.e1.set(0, 0, 0)
        this.q2.setFromEuler(this.e1).premultiply(this.camera.quaternion)
        this.v1.lerp(this.v2, ov)
        // Lift toward the viewer and roll a little mid-flight.
        const arc = Math.sin(Math.PI * ov) * (reduced ? 0 : 1)
        this.v2.set(0, 0, 1).applyQuaternion(this.camera.quaternion).multiplyScalar(arc * 0.34)
        this.v1.add(this.v2)
        this.q1.slerp(this.q2, ov)
        this.q3.setFromAxisAngle(this.v2.set(0, 0, 1), arc * 0.22 * c.roll)
        this.q1.multiply(this.q3)
      }
      c.mesh.position.copy(this.v1)
      c.mesh.quaternion.copy(this.q1)
      c.mesh.scale.setScalar(THREE.MathUtils.lerp(orbitScale, 1, ov))

      // Cards that have passed you fade fast; far ones dissolve into the light.
      const far = smooth(1.5, N - 1, s)
      const inOrbit = smooth(-.52, -.1, s) * (1 - far * .12) * (1 - smooth(N - .96, N - .52, s))
      const home = THREE.MathUtils.lerp(inOrbit, i < 2 ? 1 : 0, meet)
      const dimA = i === this.openIdx ? 1 : 1 - smooth(0, .62, this.openAny)
      c.alpha = (home + (1 - home) * ov) * fade * dimA
      u.uAlpha.value = c.alpha * (1 - smooth(0.69, 0.99, ov))
      const dim = this.openAny * (1 - ov) * 0.6
      u.uFogAmt.value = Math.min(1, far * .08 * (1 - ov) * (1 - meet) + dim)
      u.uHover.value = c.hover
      u.uGlint.value = c.glint
      u.uCore.value.copy(this.core)
      const amount = 0
      c.fan += (amount-c.fan)*(1-Math.exp(-dt*10))
      const spread = reduced ? 0 : c.fan*(1-meet)*(1-ov)
      for (let j=0;j<c.leaves.length;j++){
        const leaf=c.leaves[j]
        leaf.visible=spread>.015
        if(!leaf.visible)continue
        const side=j===0?1:-1
        leaf.position.set(side*.24*spread,.035*spread,-.12*(1+j))
        leaf.rotation.set(-.08*spread,side*.14*spread,-side*.29*spread)
        leaf.material.uniforms.opacity.value=c.alpha*.94*Math.min(1,spread*3)
      }
      c.mesh.scale.multiplyScalar(1+spread*.075)
      c.mesh.visible = c.alpha > 0.002
      c.mesh.renderOrder = ov > 0.001 ? 5 : meet > .05 && i < 2 ? 2 : 0
      c.mesh.material.depthTest = ov < 0.02 && !(meet > .05 && i < 2)
    }

    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.running = false
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.io.disconnect()
    document.removeEventListener('visibilitychange', this.sync)
    for (const c of this.cards) {
      for(const leaf of c.leaves) leaf.material.dispose()
      c.mesh.geometry.dispose()
      c.mesh.material.dispose()
      c.tex.dispose()
    }
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}
