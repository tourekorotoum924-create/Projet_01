import { lazy, type ComponentType } from "react"
import { GUIDED_PATHS } from "./catalog"

/** Import paresseux d'un export nommé (React.lazy n'accepte que les exports par défaut). */
const lazyNamed = <M extends Record<string, unknown>>(loader: () => Promise<M>, key: keyof M) =>
  lazy(async () => ({ default: (await loader())[key] as ComponentType }))

/** Une seule page pour tous les chapitres d'exercices guidés : elle lit le chapitre dans l'adresse. */
const GuidedPage = lazy(() => import("./Guided/GuidedPage"))

/** Chemin (relatif à /tutoriels/) -> page du stepper, chargée seulement quand on l'ouvre. */
export const TUTORIAL_PAGES: Record<string, ComponentType> = {
  "complexes/transformations": lazy(() => import("./Complex/TransformExplorer")),
  "complexes/image": lazy(() => import("./Complex/ImageStepper")),
  "complexes/nature": lazy(() => import("./Complex/NatureStepper")),
  "pgcd/bezout": lazyNamed(() => import("./PGCD/Bezout/BezoutModule"), "BezoutModule"),
  "congruence/classmodulo": lazy(() => import("./Congruence/ClassModulo/ClassModuloMultiStepper")),
  "congruence/proof": lazy(() => import("./Congruence/Proofs/CongruenceProofStepper")),
  "congruence/periodicite": lazy(() => import("./Congruence/PowerCongruenceStepper")),
  "congruence/fermatmethods": lazy(() => import("./Congruence/Fermat/FermatMethodsStepper")),
  "congruence/modular-equation": lazy(() => import("./Congruence/EquationModular/ModularEquationMultiStepper")),
  "congruence/eqmodulaire": lazyNamed(() => import("./Congruence/ModularEquationStepper"), "ModularEquationStepper"),
  "congruence/inversemodulon": lazyNamed(() => import("./Congruence/InverseModuloStepper"), "InverseModuloStepper"),
  ...Object.fromEntries(GUIDED_PATHS.map((path) => [path, GuidedPage])),
}
