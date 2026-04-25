import { useState } from 'react'
import type { Creature } from '../../types'
import { ZONES } from '../../data/zones'
import DiscoveredMeter from './DiscoveredMeter'
import ZoneGroup from './ZoneGroup'
import { useCollection } from '../../api/hooks/useCollection'
import { useCreatures } from '../../api/hooks/useCreatures'
import { collectionEntryToCreature, seaCreatureToCreature } from '../../api/adapters/collection'

type Tab = 'collected' | 'catalog'

interface Props {
  onPick: (c: Creature) => void
}

export default function CollectionSidebar({ onPick }: Props) {
  const [tab, setTab] = useState<Tab>('collected')
  const { data: collectionEntries = [] } = useCollection()
  const { data: creatureCatalog = [] } = useCreatures()

  const collectedCreatures = collectionEntries.map(collectionEntryToCreature)
  const collectedIds = new Set(collectionEntries.filter((e) => e.collected).map((e) => e.id))
  const catalogCreatures = creatureCatalog.map((c) => seaCreatureToCreature(c, collectedIds.has(c.id)))

  const items = tab === 'collected' ? collectedCreatures : catalogCreatures
  const discovered = collectedCreatures.filter((c) => c.discovered).length
  const total = collectedCreatures.length

  const groups = ZONES.map((z) => ({
    zone: z,
    items: items.filter((c) => c.zone === z.name),
  })).filter((g) => g.items.length > 0)

  return (
    <aside
      className="overflow-y-auto scrollbar-thin px-4 py-5 flex flex-col"
      style={{ borderRight: '1.5px solid #000000' }}
    >
      <div className="flex items-baseline justify-between mb-4">
        <div className="font-display text-neutral-ghost" style={{ fontSize: 22, fontWeight: 200 }}>
          collection
        </div>
        <div className="text-hud text-neutral-haze">심해 도감</div>
      </div>

      <DiscoveredMeter discovered={discovered} total={total} />

      <div className="flex gap-1.5 mb-4">
        {(['collected', 'catalog'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="text-hud transition-all duration-dsd-fast"
            style={{
              border: `1.5px solid ${tab === t ? '#5BC0FF' : 'rgba(120,220,255,0.22)'}`,
              color: tab === t ? '#5BC0FF' : '#7E94B0',
              background: 'transparent',
              padding: '2px 10px',
              fontSize: 11,
              boxShadow: tab === t ? '1px 1px 0 #5BC0FF' : 'none',
            }}
          >
            {t === 'collected' ? `collected · ${discovered}` : `catalog · ${creatureCatalog.length}`}
          </button>
        ))}
      </div>

      {groups.map((g) => (
        <ZoneGroup key={g.zone.name} zone={g.zone} items={g.items} onPick={onPick} />
      ))}
    </aside>
  )
}
