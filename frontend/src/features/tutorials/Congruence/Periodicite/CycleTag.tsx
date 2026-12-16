import { Tag } from '@chakra-ui/react'

/** Terme r_k de la suite des puissances. Le cycle n'est coloré qu'une fois identifié par l'élève. */
export function CycleTag({ k, value, inCycle, selected }: { k: number; value: number; inCycle?: boolean; selected?: boolean }) {
  return (
    <Tag.Root
      size="lg"
      colorPalette={selected ? 'orange' : inCycle ? 'teal' : 'gray'}
      variant={selected || inCycle ? 'solid' : 'subtle'}
    >
      <Tag.Label>
        r<sub>{k}</sub> = {value}
      </Tag.Label>
    </Tag.Root>
  )
}
