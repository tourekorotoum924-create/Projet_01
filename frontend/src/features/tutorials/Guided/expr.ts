/**
 * Petit lecteur d'expressions pour les réponses des élèves : « -7/(x-3)^2 », « 2√3 », « ln(7/3)/10 »,
 * « 3e^(-2x) », « 1,5 », « x² + 1 »…
 *
 * - opérations + − × / ^, parenthèses, multiplication implicite (2x, 3(x+1), x sin x) ;
 * - fonctions sqrt (√), exp, ln (log), sin, cos, tan, abs ; constantes pi (π) et e ;
 * - virgule décimale (1,5), espaces des milliers (1 000) ; signes typographiques − × · ÷ ² ³ acceptés ;
 * - valeur absolue |x| ; majuscule ajoutée par le clavier du téléphone ignorée (Ln 5, Sqrt 2, X²) ;
 * - l'exposant englobe un produit implicite : e^-2x se lit e^(−2x), 3^n-1 se lit 3^n − 1.
 *
 * Aucune évaluation de code : l'expression est analysée en arbre puis calculée.
 */

export type Node =
  | { t: 'num'; v: number }
  | { t: 'var'; name: string }
  | { t: 'const'; name: 'pi' | 'e' }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { t: 'fn'; name: FnName; a: Node }

type FnName = 'sqrt' | 'exp' | 'ln' | 'sin' | 'cos' | 'tan' | 'abs'

const FUNCTIONS: Record<string, FnName> = {
  sqrt: 'sqrt',
  racine: 'sqrt',
  exp: 'exp',
  ln: 'ln',
  log: 'ln',
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  abs: 'abs',
}

type Token =
  | { k: 'num'; v: number }
  | { k: 'id'; v: string }
  | { k: 'op'; v: '+' | '-' | '*' | '/' | '^' }
  | { k: '('; v: '(' }
  | { k: ')'; v: ')' }
  | { k: '|'; v: '|' }

export class ParseError extends Error {}

/** Écritures typographiques -> ASCII. */
function normalize(input: string): string {
  return input
    .replace(/[−–]/g, '-')
    .replace(/[×·∙⋅]/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/√/g, ' sqrt ')
    .replace(/π/g, ' pi ')
    // Espace des milliers (1 000, 12 500) : avant la virgule décimale (1 000,5)
    .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1')
    .replace(/(\d)\s*,\s*(\d)/g, '$1.$2')
    .replace(/\[/g, '(')
    .replace(/]/g, ')')
    .trim()
}

/** Découpe un mot en fonctions, constantes et variables connues (ex. « xsinx », « pix »). */
function splitWord(word: string, vars: readonly string[]): string[] {
  const names = [...Object.keys(FUNCTIONS), 'pi', 'e', ...vars].sort((a, b) => b.length - a.length)
  const out: string[] = []
  let i = 0
  while (i < word.length) {
    const name = names.find((n) => word.startsWith(n, i))
    if (!name) throw new ParseError(`« ${word[i]} » n'est pas reconnu`)
    out.push(name)
    i += name.length
  }
  return out
}

/**
 * Le clavier du téléphone met souvent une majuscule au début de la saisie (« Ln 5 », « Sqrt 2 », « X² ») :
 * si le mot n'est pas reconnu tel quel, on réessaie avec sa première lettre, puis tout le mot, en minuscule.
 */
function splitWordCaseTolerant(word: string, vars: readonly string[]): string[] {
  const tries = [word, word[0].toLowerCase() + word.slice(1), word.toLowerCase()]
  let first: unknown
  for (const w of tries) {
    try {
      return splitWord(w, vars)
    } catch (e) {
      first ??= e
    }
  }
  throw first
}

function tokenize(input: string, vars: readonly string[]): Token[] {
  const s = normalize(input)
  const tokens: Token[] = []
  let i = 0
  while (i < s.length) {
    const ch = s[i]
    if (/\s/.test(ch)) {
      i++
    } else if (/[\d.]/.test(ch)) {
      const m = /^\d*\.?\d+|^\d+\./.exec(s.slice(i))
      if (!m) throw new ParseError('nombre mal écrit')
      tokens.push({ k: 'num', v: Number(m[0]) })
      i += m[0].length
    } else if (/[a-zA-Z]/.test(ch)) {
      const m = /^[a-zA-Z]+/.exec(s.slice(i))!
      for (const w of splitWordCaseTolerant(m[0], vars)) tokens.push({ k: 'id', v: w })
      i += m[0].length
    } else if ('+-*/^'.includes(ch)) {
      tokens.push({ k: 'op', v: ch as '+' })
      i++
    } else if (ch === '(' || ch === ')' || ch === '|') {
      tokens.push({ k: ch, v: ch } as Token)
      i++
    } else {
      throw new ParseError(`caractère « ${ch} » inattendu`)
    }
  }
  return tokens
}

/** Analyse descendante : somme > produit > signe > puissance > facteur. */
class Parser {
  private i = 0
  /** Profondeur dans |…| : à l'intérieur, une barre ferme la valeur absolue au lieu d'en ouvrir une. */
  private absDepth = 0
  constructor(private readonly tokens: Token[]) {}

  parse(): Node {
    if (this.tokens.length === 0) throw new ParseError('réponse vide')
    const node = this.sum()
    if (this.i < this.tokens.length) throw new ParseError('parenthèse ou opérateur en trop')
    return node
  }

  private peek(): Token | undefined {
    return this.tokens[this.i]
  }

  private isOp(v: string) {
    const t = this.peek()
    return t?.k === 'op' && t.v === v
  }

  /** Un facteur peut commencer ici (multiplication implicite). */
  private startsFactor(): boolean {
    const t = this.peek()
    return !!t && (t.k === 'num' || t.k === 'id' || t.k === '(' || (t.k === '|' && this.absDepth === 0))
  }

  private sum(): Node {
    let node = this.product()
    while (this.isOp('+') || this.isOp('-')) {
      const op = (this.tokens[this.i++] as { v: '+' | '-' }).v
      node = { t: 'bin', op, a: node, b: this.product() }
    }
    return node
  }

  private product(): Node {
    let node = this.signed()
    for (;;) {
      if (this.isOp('*') || this.isOp('/')) {
        const op = (this.tokens[this.i++] as { v: '*' | '/' }).v
        node = { t: 'bin', op, a: node, b: this.signed() }
      } else if (this.startsFactor()) {
        node = { t: 'bin', op: '*', a: node, b: this.power() }
      } else return node
    }
  }

  private signed(): Node {
    if (this.isOp('-')) {
      this.i++
      return { t: 'neg', a: this.signed() }
    }
    if (this.isOp('+')) {
      this.i++
      return this.signed()
    }
    return this.power()
  }

  private power(): Node {
    const base = this.factor()
    if (!this.isOp('^')) return base
    this.i++
    return { t: 'bin', op: '^', a: base, b: this.exponent() }
  }

  /** Exposant : signe éventuel puis produit implicite (e^-2x = e^(−2x)). */
  private exponent(): Node {
    if (this.isOp('-')) {
      this.i++
      return { t: 'neg', a: this.exponent() }
    }
    if (this.isOp('+')) {
      this.i++
      return this.exponent()
    }
    let node = this.power()
    while (this.startsFactor()) node = { t: 'bin', op: '*', a: node, b: this.power() }
    return node
  }

  private factor(): Node {
    const t = this.tokens[this.i++]
    if (!t) throw new ParseError('expression incomplète')
    if (t.k === 'num') return { t: 'num', v: t.v }
    if (t.k === '(') {
      const node = this.sum()
      if (this.peek()?.k !== ')') throw new ParseError('parenthèse non fermée')
      this.i++
      return node
    }
    if (t.k === '|') {
      this.absDepth++
      const inner = this.sum()
      if (this.peek()?.k !== '|') throw new ParseError('barre de valeur absolue non fermée')
      this.i++
      this.absDepth--
      return { t: 'fn', name: 'abs', a: inner }
    }
    if (t.k === 'id') {
      if (t.v === 'pi' || t.v === 'e') return { t: 'const', name: t.v }
      const fn = FUNCTIONS[t.v]
      if (fn) {
        if (!this.startsFactor() && !this.isOp('-')) throw new ParseError(`il manque l'argument de ${t.v}`)
        // sqrt(…) ou sqrt 3 ; l'argument sans parenthèses est un seul facteur (√3x = √3 · x)
        if (this.peek()?.k === '(') return { t: 'fn', name: fn, a: this.factor() }
        if (this.isOp('-')) {
          this.i++
          return { t: 'fn', name: fn, a: { t: 'neg', a: this.power() } }
        }
        return { t: 'fn', name: fn, a: this.power() }
      }
      return { t: 'var', name: t.v }
    }
    throw new ParseError(t.k === ')' ? 'parenthèse fermante en trop' : `« ${t.v} » mal placé`)
  }
}

/** Analyse une expression ; les lettres autorisées sont `vars` (en plus de pi et e). */
export function parse(input: string, vars: readonly string[] = []): Node {
  return new Parser(tokenize(input, vars)).parse()
}

export function evaluate(node: Node, env: Record<string, number> = {}): number {
  switch (node.t) {
    case 'num':
      return node.v
    case 'var':
      return env[node.name] ?? NaN
    case 'const':
      return node.name === 'pi' ? Math.PI : Math.E
    case 'neg':
      return -evaluate(node.a, env)
    case 'fn': {
      const a = evaluate(node.a, env)
      const f = { sqrt: Math.sqrt, exp: Math.exp, ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs }[node.name]
      return f(a)
    }
    case 'bin': {
      const a = evaluate(node.a, env)
      const b = evaluate(node.b, env)
      if (node.op === '+') return a + b
      if (node.op === '-') return a - b
      if (node.op === '*') return a * b
      if (node.op === '/') return a / b
      return Math.pow(a, b)
    }
  }
}

/** Valeur d'une expression sans variable, ou null si elle est illisible. */
export function evalNumber(input: string): number | null {
  try {
    const v = evaluate(parse(input))
    return Number.isFinite(v) ? v : null
  } catch {
    return null
  }
}

/** Fonction d'une variable, ou le message d'erreur de lecture. */
export function compile(input: string, variable: string): ((x: number) => number) | string {
  try {
    const node = parse(input, [variable])
    return (x: number) => evaluate(node, { [variable]: x })
  } catch (e) {
    return e instanceof ParseError ? e.message : 'expression illisible'
  }
}

const PREC: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 }

const prec = (n: Node): number => (n.t === 'bin' ? PREC[n.op] : n.t === 'neg' ? 3 : 5)

/** Réécriture LaTeX de l'expression lue (affichée sous le champ : « Lu : … »). */
export function toTex(node: Node): string {
  const wrap = (n: Node, min: number) => (prec(n) < min ? `\\left(${toTex(n)}\\right)` : toTex(n))
  switch (node.t) {
    case 'num':
      return String(node.v).replace('.', '{,}')
    case 'var':
      return node.name
    case 'const':
      return node.name === 'pi' ? '\\pi' : 'e'
    case 'neg':
      return `-${wrap(node.a, 2)}`
    case 'fn':
      if (node.name === 'sqrt') return `\\sqrt{${toTex(node.a)}}`
      if (node.name === 'abs') return `\\left|${toTex(node.a)}\\right|`
      if (node.name === 'exp') return `e^{${toTex(node.a)}}`
      return `\\${node.name}\\left(${toTex(node.a)}\\right)`
    case 'bin':
      if (node.op === '/') return `\\dfrac{${toTex(node.a)}}{${toTex(node.b)}}`
      if (node.op === '^') return `${wrap(node.a, 5)}^{${toTex(node.b)}}`
      if (node.op === '*') {
        const right = wrap(node.b, 2)
        const sep = node.b.t === 'num' || (node.b.t === 'neg') ? ' \\times ' : '\\,'
        return `${wrap(node.a, 2)}${sep}${right}`
      }
      return `${wrap(node.a, 1)} ${node.op} ${node.op === '-' ? wrap(node.b, 2) : wrap(node.b, 1)}`
  }
}

const gcdInt = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcdInt(b, a % b))
const isInt = (n: Node): n is { t: 'num'; v: number } => n.t === 'num' && Number.isInteger(n.v)

/** Coefficient entier en tête d'un produit (4 dans 4√2, 4 dans 4·π) ; null s'il n'y en a pas. */
function leadingInt(n: Node): number | null {
  if (isInt(n)) return n.v
  if (n.t === 'neg') return leadingInt(n.a)
  if (n.t === 'bin' && n.op === '*') return leadingInt(n.a)
  return null
}

/**
 * Mode « valeur exacte » : la valeur est juste, mais ses fractions sont-elles simplifiées ?
 * Renvoie ce qu'il faut simplifier (« 4/6 = 2/3 », « 6/3 = 2 »), ou null si l'écriture convient.
 * Les racines ne sont pas concernées : plusieurs exercices demandent √8 tel quel (« tape sqrt(…) »).
 */
export function simplificationIssue(input: string): string | null {
  let tree: Node
  try {
    tree = parse(input)
  } catch {
    return null
  }
  let issue: string | null = null
  const visit = (n: Node): void => {
    if (issue) return
    if (n.t === 'bin' && n.op === '/') {
      const top = leadingInt(n.a)
      const bottom = isInt(n.b) ? n.b.v : null
      if (bottom !== null && top !== null) {
        if (bottom === 1) {
          issue = `inutile de diviser par 1 : écris ${top}`
          return
        }
        const g = gcdInt(top, bottom)
        if (g > 1) {
          issue = isInt(n.a)
            ? `${top}/${bottom} = ${top / g}/${bottom / g}${bottom / g === 1 ? ` = ${top / g}` : ''}`
            : `simplifie la fraction : ${top} et ${bottom} sont tous deux divisibles par ${g}`
          return
        }
      }
    }
    if (n.t === 'neg' || n.t === 'fn') visit(n.a)
    if (n.t === 'bin') {
      visit(n.a)
      visit(n.b)
    }
  }
  visit(tree)
  return issue
}
