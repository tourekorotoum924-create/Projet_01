/**
 * Écrit le contenu des sujets de bac (src/features/bac/content) dans
 * backend/app/data/bac_subjects.json, servi par l'API aux seuls ayants droit.
 *
 *   npm run export:bac            après toute modification d'un fichier content/sujets/*.ts
 *   npm run export:bac -- --check vérifie seulement que le JSON est à jour (code de sortie 1 sinon)
 *
 * Le test bac.test.ts fait la même vérification : un JSON oublié fait échouer la CI.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { bacJson } from "../src/features/bac/content"

const target = resolve(dirname(fileURLToPath(import.meta.url)), "../../backend/app/data/bac_subjects.json")
const json = bacJson()

if (process.argv.includes("--check")) {
  let current = ""
  try {
    current = readFileSync(target, "utf-8")
  } catch {
    current = ""
  }
  if (current !== json) {
    console.error(`${target} n'est pas à jour : lance « npm run export:bac ».`)
    process.exit(1)
  }
  console.log("bac_subjects.json est à jour.")
} else {
  writeFileSync(target, json)
  console.log(`Écrit : ${target}`)
}
