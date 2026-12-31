/**
 * Tous les sujets de bac. Lu UNIQUEMENT par le script d'export (scripts/export-bac.ts) et par les tests :
 * aucune page ne doit l'importer, sinon les sujets se retrouveraient en clair dans les fichiers du site.
 */
import type { BacSubject } from '../types'
import { S001 } from './sujets/s001'
import { S002 } from './sujets/s002'
import { S003 } from './sujets/s003'
import { S004 } from './sujets/s004'
import { S005 } from './sujets/s005'
import { S006 } from './sujets/s006'
import { S007 } from './sujets/s007'
import { S008 } from './sujets/s008'
import { S009 } from './sujets/s009'
import { S010 } from './sujets/s010'

export const BAC_SUBJECTS: BacSubject[] = [S001, S002, S003, S004, S005, S006, S007, S008, S009, S010]

/** Texte exact de backend/app/data/bac_subjects.json : { id: sujet }, dans l'ordre des numéros. */
export function bacJson(): string {
  const byId = Object.fromEntries([...BAC_SUBJECTS].sort((a, b) => a.number - b.number).map((s) => [s.id, s]))
  return `${JSON.stringify(byId, null, 1)}\n`
}
