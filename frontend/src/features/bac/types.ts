/**
 * Sujets de bac : sujets complets (exercices + problème, barème sur 20), originaux, avec corrigés.
 * Le contenu (content/) n'est pas dans le site : il est servi par l'API (GET /api/bac/subjects/<id>) aux
 * seuls ayants droit (banque achetée, abonnement ou licence d'école). Ce fichier, lui, est dans le site.
 * Les textes sont en LaTeX entre $…$, comme les leçons.
 */
import type { Answer } from '../tutorials/Guided/types'

/** Notion du programme : « cours.chapitre », ex. « arith.5 » (congruences). Voir programme.ts. */
export type NotionId = `${'arith' | 'alg' | 'ana' | 'geo'}.${number}`

export interface BacQuestion {
  /** numéro affiché : « 1 », « 2.a »… (unique dans sa partie) */
  n: string
  text: string
  points: number
  /** notions du programme évaluées par la question (au moins une) */
  notions: NotionId[]
  /** indices par paliers, du plus général au plus précis ; jamais la réponse */
  hints?: string[]
  /** réponse vérifiée automatiquement (questions de calcul), même format que les exercices guidés */
  answer?: Answer
  /** valeur exacte exigée pour la réponse vérifiée */
  exact?: boolean
  /** corrigé rédigé, tel qu'on l'attend sur une copie */
  solution: string
}

export interface BacPart {
  /** « Exercice 1 », « Problème »… */
  title: string
  points: number
  /** énoncé commun aux questions de la partie (données, figure décrite…) */
  intro: string
  questions: BacQuestion[]
  /** sous-titres de parties du problème, placés avant la question d'indice donné : { 0: 'Partie A : …' } */
  sections?: Record<number, string>
}

export interface BacSubject {
  /** « bac-001 » */
  id: string
  number: number
  title: string
  durationMin: number
  /** 1 : abordable ; 2 : type bac ; 3 : exigeant */
  level: 1 | 2 | 3
  parts: BacPart[]
}

/** Résumé renvoyé par GET /api/bac/subjects (sans énoncé), avec le résultat de l'élève. */
export interface BacSummary {
  id: string
  number: number
  title: string
  durationMin: number
  level: 1 | 2 | 3
  notions: NotionId[]
  parts: { title: string; points: number; notions: NotionId[] }[]
  result: { best: number | null; attempts: number; inProgress?: boolean } | null
}

export interface BacOverview {
  access: boolean
  courseId: string | null
  price: number | null
  subjects: BacSummary[]
}

export interface BacExam {
  id: string
  subjectId: string
  startedAt: string
  deadline: string
  /** copie rendue : chronomètre arrêté, auto-correction à faire */
  endedAt: string | null
  finishedAt: string | null
  total: number | null
  late: boolean
}

/** Clé d'une question dans les notes d'examen : « indice de partie.numéro », ex. « 0.2.a ». */
export const questionKey = (partIndex: number, q: Pick<BacQuestion, 'n'>) => `${partIndex}.${q.n}`
