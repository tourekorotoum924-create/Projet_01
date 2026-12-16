/**
 * Écrit le contenu des exercices guidés (src/features/tutorials/Guided/content) dans
 * backend/app/data/guided_exercises.json, servi par l'API aux seuls comptes connectés.
 *
 *   npm run export:guided            après toute modification d'un fichier content/*.ts
 *   npm run export:guided -- --check vérifie seulement que le JSON est à jour (code de sortie 1 sinon)
 *
 * Le test guided.test.ts fait la même vérification : un JSON oublié fait échouer la CI.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { guidedJson } from "../src/features/tutorials/Guided/content/export"

const target = resolve(dirname(fileURLToPath(import.meta.url)), "../../backend/app/data/guided_exercises.json")
const json = guidedJson()

if (process.argv.includes("--check")) {
  let current = ""
  try {
    current = readFileSync(target, "utf-8")
  } catch {
    current = ""
  }
  if (current !== json) {
    console.error(`${target} n'est pas à jour : lance « npm run export:guided ».`)
    process.exit(1)
  }
  console.log("guided_exercises.json est à jour.")
} else {
  writeFileSync(target, json)
  console.log(`Écrit : ${target}`)
}
