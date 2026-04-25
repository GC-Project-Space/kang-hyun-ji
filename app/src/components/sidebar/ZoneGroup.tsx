import type { Creature, Zone } from '../../types'
import CreatureRow from './CreatureRow'

interface Props {
  zone: Zone
  items: Creature[]
  onPick: (c: Creature) => void
}

export default function ZoneGroup({ zone, items, onPick }: Props) {
  if (items.length === 0) return null

  return (
    <div className="mb-[18px]">
      <div className="flex items-center gap-1.5 mb-2">
        <div
          className="w-[5px] h-[5px]"
          style={{
            background: zone.accent,
            border: '1.5px solid #000000',
          }}
        />
        <div
          className="lowercase"
          style={{ fontSize: 10, color: zone.accent, letterSpacing: '0.06em' }}
        >
          {zone.name} · 0–{zone.maxDepth.toLocaleString()}m
        </div>
      </div>
      {items.map((c) => (
        <CreatureRow key={c.id} creature={c} onPick={onPick} />
      ))}
    </div>
  )
}
