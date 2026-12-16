import { useState } from 'react'
import { Stack, Text } from '@chakra-ui/react'
import { IntsCheck } from '../../Congruence/components/IntsCheck'
import { backSubstitution, par, type Euclid } from './bezout'

/**
 * Remontée : on part de l'avant-dernière division, puis on remplace le plus petit reste
 * par son expression tirée de la division précédente, jusqu'à n'avoir plus que a et b.
 */
export function RemonteeManuelle({ e, onDone }: { e: Euclid; onDone: (u: number, v: number) => void }) {
  const steps = backSubstitution(e)
  const [done, setDone] = useState(0)
  const g = e.gcd
  const r = e.rems

  // Égalités « reste = dividende − q × diviseur » (sans la dernière division, de reste nul)
  const isolated = e.divisions.filter((d) => d.r !== 0)

  return (
    <Stack gap="4">
      <Text>On isole chaque reste non nul dans les divisions :</Text>
      <Stack gap="1" fontFamily="mono" fontSize="sm" pl="3">
        {isolated.map((d) => (
          <Text key={d.j}>
            ({d.j}) {d.r} = {d.dividend} − {d.q} × {d.divisor}
          </Text>
        ))}
      </Stack>

      {/* étapes déjà validées */}
      {steps.slice(0, done).map((s, i) => (
        <Text key={i}>
          ✓ {g} = {par(s.coeffs[0])} × {r[s.on[0]]} + {par(s.coeffs[1])} × {r[s.on[1]]}
        </Text>
      ))}

      {done < steps.length &&
        (() => {
          const s = steps[done]
          const prev = steps[done - 1]
          const k = s.uses!.k
          const label =
            done === 0
              ? `On part de l'égalité (${k - 1}) : ${g} = ${r[k - 2]} − ${s.uses!.q} × ${r[k - 1]}. Écris-la sous la forme ${g} = ? × ${r[s.on[0]]} + ? × ${r[s.on[1]]}.`
              : `On remplace ${r[k]} par ${r[k - 2]} − ${s.uses!.q} × ${r[k - 1]} (égalité (${k - 1})) dans ${g} = ${par(prev.coeffs[0])} × ${r[prev.on[0]]} + ${par(prev.coeffs[1])} × ${r[prev.on[1]]}, puis on regroupe. ${g} = ? × ${r[s.on[0]]} + ? × ${r[s.on[1]]}`
          return (
            <IntsCheck
              key={done}
              label={label}
              fields={['coef 1', 'coef 2']}
              validate={([x, y]) => {
                if (x === s.coeffs[0] && y === s.coeffs[1]) return null
                const val = x * r[s.on[0]] + y * r[s.on[1]]
                if (val === g) return "L'égalité est vraie, mais ce n'est pas ce que donne le remplacement : développe puis regroupe."
                return `${par(x)} × ${r[s.on[0]]} + ${par(y)} × ${r[s.on[1]]} = ${val}, et non ${g}.`
              }}
              onCorrect={() => {
                setDone(done + 1)
                if (done + 1 === steps.length) onDone(s.coeffs[0], s.coeffs[1])
              }}
              hint={
                done === 0
                  ? `${r[k - 2]} a pour coefficient 1, ${r[k - 1]} a pour coefficient −${s.uses!.q}.`
                  : `${par(prev.coeffs[1])} × (${r[k - 2]} − ${s.uses!.q} × ${r[k - 1]}) : le coefficient de ${r[k - 1]} devient ${par(prev.coeffs[0])} − ${par(prev.coeffs[1])} × ${s.uses!.q}.`
              }
              reveal={`${par(s.coeffs[0])} et ${par(s.coeffs[1])}`}
            />
          )
        })()}
    </Stack>
  )
}
