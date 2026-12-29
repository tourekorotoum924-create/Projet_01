import { describe, expect, it } from 'vitest'
import { calculer, effacer, formater, inserer } from '../Guided/calculatrice'
import { evalNumber } from '../Guided/expr'
import { checkNumbers, num, nums, requiresExact } from '../Guided/types'
import { GUIDE_CONTENT } from '../Guided/content'
import { GENERATORS } from '../Guided/generators'

describe('calculatrice : insertion des touches', () => {
  it('insère au curseur et place le curseur après', () => {
    expect(inserer('12', 1, 1, '+')).toEqual({ texte: '1+2', curseur: 2 })
  })

  it('place le curseur entre les parenthèses d’une fonction', () => {
    expect(inserer('2', 1, 1, 'sin(|)')).toEqual({ texte: '2sin()', curseur: 5 })
  })

  it('applique la fonction à la sélection', () => {
    expect(inserer('ln 2x+1', 3, 5, 'sin(|)')).toEqual({ texte: 'ln sin(2x)+1', curseur: 10 })
  })

  it('remplace la sélection par un chiffre', () => {
    expect(inserer('1234', 1, 3, '9')).toEqual({ texte: '194', curseur: 2 })
  })

  it('borne une position hors du texte', () => {
    expect(inserer('ab', 9, 12, 'c')).toEqual({ texte: 'abc', curseur: 3 })
  })
})

describe('calculatrice : effacement', () => {
  it('efface le caractère avant le curseur', () => {
    expect(effacer('123', 2, 2)).toEqual({ texte: '13', curseur: 1 })
  })

  it('efface la sélection', () => {
    expect(effacer('12345', 1, 4)).toEqual({ texte: '15', curseur: 1 })
  })

  it('efface un nom de fonction d’un seul coup', () => {
    expect(effacer('2+sin(', 6, 6)).toEqual({ texte: '2+', curseur: 2 })
    expect(effacer('√(', 2, 2)).toEqual({ texte: '', curseur: 0 })
  })

  it('ne fait rien au début du champ', () => {
    expect(effacer('12', 0, 0)).toEqual({ texte: '12', curseur: 0 })
  })
})

describe('calculatrice : calcul', () => {
  it('calcule avec fonctions et constantes, angles en radians', () => {
    expect(calculer('ln(5)')).toEqual({ ok: true, valeur: Math.log(5), affichage: '1,609437912' })
    expect(calculer('2sin(π/6)')).toMatchObject({ ok: true, affichage: '1' })
    expect(calculer('√(2)^2')).toMatchObject({ ok: true, affichage: '2' })
    expect(calculer('e^2')).toMatchObject({ ok: true, affichage: '7,389056099' })
    expect(calculer('abs(-3,5)')).toMatchObject({ ok: true, affichage: '3,5' })
  })

  it('lit exactement les textes produits par les touches', () => {
    for (const texte of ['exp(1)', '1/(4)', '3^(2)', '7*8', '9/3', '-2+5']) expect(calculer(texte).ok).toBe(true)
  })

  it('explique pourquoi un calcul est impossible', () => {
    expect(calculer('')).toEqual({ ok: false, message: 'Tape un calcul.' })
    expect(calculer('2*(3+')).toMatchObject({ ok: false, message: expect.stringContaining('parenthèse') })
    expect(calculer('1/0')).toMatchObject({ ok: false, message: expect.stringContaining('division par zéro') })
    expect(calculer('ln(-1)')).toMatchObject({ ok: false })
    expect(calculer('3x+1', ['x'])).toMatchObject({ ok: false, message: expect.stringContaining('contient x') })
  })
})

describe('calculatrice : affichage', () => {
  it('écrit les nombres à la française', () => {
    expect(formater(0.5)).toBe('0,5')
    expect(formater(-2)).toBe('−2')
    expect(formater(1 / 3)).toBe('0,3333333333')
    expect(formater(-0)).toBe('0')
    expect(formater(2.5e-7)).toBe('2,5×10^−7')
    expect(evalNumber(formater(2.5e-7))).toBeCloseTo(2.5e-7, 12)
  })

  it('le résultat recopié reste une réponse lisible et juste', () => {
    const r = calculer('ln(5)')
    expect(r.ok && evalNumber(r.affichage)).toBeCloseTo(Math.log(5), 8)
  })
})

describe('réglage « valeur exacte »', () => {
  it('sans réglage, une valeur approchée suffit', () => {
    expect(checkNumbers(['1,609'], ['ln(5)'])).toEqual({ ok: true })
  })

  it('avec réglage, la forme exacte passe et la valeur approchée est refusée avec un message clair', () => {
    expect(checkNumbers(['ln5'], ['ln(5)'], false, true)).toEqual({ ok: true })
    expect(checkNumbers(['ln(10)-ln(2)'], ['ln(5)'], false, true)).toEqual({ ok: true })
    expect(checkNumbers(['1,609'], ['ln(5)'], false, true)).toMatchObject({ ok: false, message: expect.stringContaining('valeur exacte est demandée') })
    // même le résultat à 10 chiffres de la touche = est refusé
    const r = calculer('ln(5)')
    expect(checkNumbers([r.ok ? r.affichage : ''], ['ln(5)'], false, true).ok).toBe(false)
    expect(checkNumbers(['2'], ['ln(5)'], false, true)).toEqual({ ok: false, message: "Ce n'est pas ça." })
  })

  it('une valeur décimale exacte reste acceptée', () => {
    expect(checkNumbers(['0,75'], ['3/4'], false, true)).toEqual({ ok: true })
  })

  it('fonctionne aussi sans ordre imposé', () => {
    expect(checkNumbers(['-√2', '√2'], ['sqrt(2)', '-sqrt(2)'], true, true)).toEqual({ ok: true })
    expect(checkNumbers(['-1,414', '1,414'], ['sqrt(2)', '-sqrt(2)'], true, true)).toMatchObject({ ok: false, message: expect.stringContaining('exacte') })
  })

  it('le réglage le plus précis l’emporte : étape, puis exercice, puis chapitre', () => {
    const step = num('?', 'ln(5)', '')
    expect(requiresExact(step)).toBe(false)
    expect(requiresExact(step, {}, { exact: true })).toBe(true)
    expect(requiresExact(step, { exact: true }, { exact: false })).toBe(true)
    expect(requiresExact(num('?', 'ln(5)', '', { exact: false }), { exact: true }, { exact: true })).toBe(false)
    expect(requiresExact(nums('?', ['a'], ['1'], '', { exact: true }))).toBe(true)
  })

  it('sans réglage, le contenu exporté ne change pas (pas de clé « exact » ajoutée)', () => {
    expect(JSON.stringify(num('?', 1, ''))).not.toContain('exact')
    expect(JSON.stringify(nums('?', ['a'], [1], ''))).not.toContain('exact')
  })
})

describe('réglage « valeur exacte » dans le contenu', () => {
  // Une étape qui demande des décimales ou accepte une valeur approchée ne peut pas exiger la valeur exacte
  const demandeApprochee = /décimale|approch/i
  const etapes = function* () {
    for (const g of GUIDE_CONTENT) {
      for (const p of g.problems) for (const s of p.steps) yield { g, p, s, ou: `${g.path} ${p.id}` }
      for (const gen of GENERATORS[g.path] ?? []) {
        for (let k = 0; k < 20; k++) {
          const p = gen.make()
          for (const s of p.steps) yield { g, p, s, ou: `${g.path} 🎲 ${gen.label}` }
        }
      }
    }
  }

  it('aucune étape « valeur approchée » ou « décimales » n’exige la valeur exacte', () => {
    for (const { g, p, s, ou } of etapes()) {
      if (demandeApprochee.test(s.prompt)) expect(requiresExact(s, p, g), `${ou} : ${s.prompt}`).toBe(false)
    }
  })

  it('en mode exact, la réponse attendue est elle-même acceptée', () => {
    for (const { g, p, s, ou } of etapes()) {
      const a = s.answer
      const vals = a.kind === 'number' ? [a.value] : a.kind === 'numbers' ? a.values : a.kind === 'complex' ? [a.re, a.im] : []
      if (vals.length && requiresExact(s, p, g)) expect(checkNumbers(vals, vals, false, true).ok, ou).toBe(true)
    }
  })
})
