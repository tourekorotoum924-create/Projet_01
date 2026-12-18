/**
 * Scène 3D de l'accueil : des objets mathématiques qui flottent.
 * - un icosaèdre (navy et arêtes dorées), un nœud torique, deux petits polyèdres ;
 * - la spirale de Sacks : les nombres premiers en or, les autres en bleu pâle ;
 * - des symboles (∑ √ π ∞ ≡ ∫) qui flottent doucement.
 * La caméra suit légèrement le doigt ou la souris. Rien n'est téléchargé : tout est calculé ici.
 * Ce fichier (et three.js) n'est chargé que sur la page d'accueil.
 */
import {
  AmbientLight,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DodecahedronGeometry,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  Scene,
  Sprite,
  SpriteMaterial,
  TorusKnotGeometry,
  WebGLRenderer,
  type Material,
  type Object3D,
} from "three"

const OR = new Color("#e8b52e")
const OR_CLAIR = new Color("#f2cf6b")
const BLEU = new Color("#2f4a9a")
const BLEU_PALE = new Color("#9fb3ea")

export interface OptionsScene {
  /** Une seule image fixe (préférence « réduire les animations ») */
  immobile?: boolean
}

export interface Scene3D {
  arreter: () => void
}

/** Nombres premiers jusqu'à n (crible d'Ératosthène). */
export function premiers(n: number): boolean[] {
  const estPremier = new Array<boolean>(n + 1).fill(true)
  estPremier[0] = false
  if (n >= 1) estPremier[1] = false
  for (let i = 2; i * i <= n; i++) {
    if (estPremier[i]) for (let j = i * i; j <= n; j += i) estPremier[j] = false
  }
  return estPremier
}

function texteEnTexture(symbole: string): CanvasTexture {
  const c = document.createElement("canvas")
  c.width = c.height = 128
  const ctx = c.getContext("2d")!
  ctx.font = "bold 88px system-ui, -apple-system, 'Segoe UI', Roboto, serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillStyle = "#ffffff"
  ctx.fillText(symbole, 64, 70)
  const texture = new CanvasTexture(c)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function creerScene(canvas: HTMLCanvasElement, options: OptionsScene = {}): Scene3D {
  const petitEcran = Math.min(window.innerWidth, window.innerHeight) < 600
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: (window.devicePixelRatio || 1) <= 1.5,
    powerPreference: "low-power",
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  // Lumières : chaude (or) en haut à droite, froide (bleu) en bas à gauche
  scene.add(new AmbientLight(0xffffff, 0.55))
  const soleil = new DirectionalLight(0xffe2a0, 1.6)
  soleil.position.set(4, 5, 6)
  scene.add(soleil)
  const reflet = new PointLight(0x6f8ff0, 18, 30)
  reflet.position.set(-5, -3, 4)
  scene.add(reflet)

  const objets = new Group()
  scene.add(objets)
  const aLiberer: { dispose: () => void }[] = []
  const garder = <T extends { dispose: () => void }>(x: T) => {
    aLiberer.push(x)
    return x
  }

  // Icosaèdre : faces bleu nuit, arêtes dorées
  const ico = garder(new IcosahedronGeometry(1.5, 0))
  const icosaedre = new Mesh(
    ico,
    garder(new MeshStandardMaterial({ color: BLEU, metalness: 0.25, roughness: 0.45, flatShading: true }))
  )
  const aretes = new LineSegments(garder(new EdgesGeometry(ico)), garder(new LineBasicMaterial({ color: OR })))
  icosaedre.add(aretes)
  objets.add(icosaedre)

  // Nœud torique, en retrait
  const noeud = new Mesh(
    garder(new TorusKnotGeometry(0.7, 0.07, petitEcran ? 96 : 180, 10, 2, 3)),
    garder(new MeshStandardMaterial({ color: BLEU_PALE, metalness: 0.5, roughness: 0.3, emissive: BLEU, emissiveIntensity: 0.25 }))
  )
  noeud.position.set(1.5, 2.2, -1.6)
  objets.add(noeud)

  // Deux petits polyèdres en fil de fer doré
  const fil = garder(new LineBasicMaterial({ color: OR_CLAIR, transparent: true, opacity: 0.85 }))
  const octaedre = new LineSegments(garder(new EdgesGeometry(garder(new OctahedronGeometry(0.45)))), fil)
  octaedre.position.set(2.1, -1.6, 0.6)
  const dodecaedre = new LineSegments(garder(new EdgesGeometry(garder(new DodecahedronGeometry(0.4)))), fil)
  dodecaedre.position.set(1.9, 1.9, -0.4)
  objets.add(octaedre, dodecaedre)

  // Spirale de Sacks : n à la distance √n, à l'angle 2π√n ; les premiers s'alignent sur des courbes
  const n = petitEcran ? 700 : 1500
  const estPremier = premiers(n)
  const echelle = 4.6 / Math.sqrt(n)
  const pointsPremiers: number[] = []
  const pointsAutres: number[] = []
  for (let k = 1; k <= n; k++) {
    const r = Math.sqrt(k) * echelle
    const angle = 2 * Math.PI * Math.sqrt(k)
    ;(estPremier[k] ? pointsPremiers : pointsAutres).push(r * Math.cos(angle), r * Math.sin(angle), 0)
  }
  const spirale = new Group()
  const nuage = (coords: number[], couleur: Color, taille: number, opacite: number) => {
    const g = garder(new BufferGeometry())
    g.setAttribute("position", new Float32BufferAttribute(coords, 3))
    const m = garder(
      new PointsMaterial({ color: couleur, size: taille, transparent: true, opacity: opacite, depthWrite: false })
    )
    return new Points(g, m)
  }
  spirale.add(nuage(pointsAutres, BLEU_PALE, 0.035, 0.35), nuage(pointsPremiers, OR, 0.075, 0.95))
  spirale.position.set(0, 0, -3.5)
  spirale.rotation.x = -0.45
  objets.add(spirale)

  // Symboles qui flottent
  const symboles = ["∑", "√", "π", "∞", "≡", "∫", "÷", "Δ"]
  const flottants: { sprite: Sprite; base: number; phase: number }[] = []
  symboles.forEach((s, i) => {
    const texture = garder(texteEnTexture(s))
    const materiau = garder(
      new SpriteMaterial({
        map: texture,
        color: i % 3 === 0 ? OR_CLAIR : new Color("#dce4f7"),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      })
    )
    const sprite = new Sprite(materiau)
    const angle = (i / symboles.length) * Math.PI * 2
    // Ellipse décalée à droite : sur grand écran, les symboles ne passent jamais devant le texte
    sprite.position.set(0.4 + Math.cos(angle) * 2.4, Math.sin(angle) * 2.3, -0.5 + (i % 3) * 0.6)
    const taille = 0.55 + (i % 4) * 0.12
    sprite.scale.set(taille, taille, 1)
    objets.add(sprite)
    flottants.push({ sprite, base: sprite.position.y, phase: i * 0.9 })
  })

  // Taille : sur grand écran les objets sont à droite (le texte est à gauche) ; sur téléphone, en haut
  const ajuster = () => {
    const parent = canvas.parentElement
    const l = parent?.clientWidth || canvas.clientWidth || 1
    const h = parent?.clientHeight || canvas.clientHeight || 1
    renderer.setSize(l, h, false)
    camera.aspect = l / h
    camera.updateProjectionMatrix()
    const large = camera.aspect > 1.15
    objets.position.set(large ? 2.6 : 0, large ? 0 : 1.6, 0)
    const s = large ? 1 : Math.max(0.55, Math.min(0.85, camera.aspect))
    objets.scale.setScalar(s)
  }
  ajuster()
  const observateurTaille = new ResizeObserver(ajuster)
  if (canvas.parentElement) observateurTaille.observe(canvas.parentElement)

  // La caméra suit doucement le pointeur (souris ou doigt)
  const cible = { x: 0, y: 0 }
  const surPointeur = (e: PointerEvent) => {
    cible.x = (e.clientX / window.innerWidth - 0.5) * 1.2
    cible.y = (e.clientY / window.innerHeight - 0.5) * 0.8
  }
  window.addEventListener("pointermove", surPointeur, { passive: true })

  let visible = true
  let raf = 0
  let t0 = performance.now()
  const dessiner = (t: number) => {
    const s = (t - t0) / 1000
    icosaedre.rotation.set(s * 0.18, s * 0.27, 0)
    noeud.rotation.set(s * 0.3, s * 0.12, 0)
    octaedre.rotation.y = s * 0.6
    dodecaedre.rotation.x = s * 0.45
    spirale.rotation.z = s * 0.035
    for (const f of flottants) {
      f.sprite.position.y = f.base + Math.sin(s * 0.8 + f.phase) * 0.18
      f.sprite.material.rotation = Math.sin(s * 0.5 + f.phase) * 0.15
    }
    camera.position.x += (cible.x - camera.position.x) * 0.04
    camera.position.y += (-cible.y - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
    renderer.render(scene, camera)
  }

  const boucle = (t: number) => {
    dessiner(t)
    if (visible && !document.hidden) raf = requestAnimationFrame(boucle)
    else raf = 0
  }
  const relancer = () => {
    if (!options.immobile && !raf && visible && !document.hidden) {
      raf = requestAnimationFrame(boucle)
    }
  }

  // Économie de batterie : pause quand la scène sort de l'écran ou que l'onglet est caché
  const observateurVue = new IntersectionObserver(([entree]) => {
    visible = entree.isIntersecting
    relancer()
  })
  observateurVue.observe(canvas)
  document.addEventListener("visibilitychange", relancer)

  const perteContexte = (e: Event) => {
    e.preventDefault()
    cancelAnimationFrame(raf)
    raf = 0
  }
  canvas.addEventListener("webglcontextlost", perteContexte)

  if (options.immobile) {
    t0 = performance.now() - 4000 // une pose déjà « en mouvement », plus jolie que l'instant zéro
    dessiner(performance.now())
  } else {
    relancer()
  }

  return {
    arreter: () => {
      cancelAnimationFrame(raf)
      raf = 0
      observateurTaille.disconnect()
      observateurVue.disconnect()
      window.removeEventListener("pointermove", surPointeur)
      document.removeEventListener("visibilitychange", relancer)
      canvas.removeEventListener("webglcontextlost", perteContexte)
      scene.traverse((o: Object3D) => {
        const m = (o as Mesh).material as Material | Material[] | undefined
        if (Array.isArray(m)) m.forEach((x) => x.dispose())
      })
      aLiberer.forEach((x) => x.dispose())
      renderer.dispose()
    },
  }
}
