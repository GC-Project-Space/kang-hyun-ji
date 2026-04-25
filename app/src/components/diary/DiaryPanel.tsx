import type { RecentEntry, Zone } from '../../types'
import Composer from './Composer'
import RecentEntries from './RecentEntries'

interface Props {
  depth: number
  zone: Zone
  recent: RecentEntry[]
  onSelectEntry: (entry: RecentEntry) => void
}

function todayLabel(): string {
  const now = new Date()
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y} / ${m} / ${d} · ${days[now.getDay()]}`
}

export default function DiaryPanel({ depth, zone, recent, onSelectEntry }: Props) {
  return (
    <aside
      className="overflow-y-auto scrollbar-thin px-[18px] py-5 flex flex-col gap-4"
      style={{ borderLeft: '1.5px solid #000000' }}
    >
      <div>
        <div className="font-display text-neutral-ghost leading-none" style={{ fontSize: 22, fontWeight: 200 }}>
          today
        </div>
        <div className="text-hud text-neutral-haze mt-1">{todayLabel()}</div>
      </div>

      <Composer depth={depth} zone={zone} />

      <div
        className="lowercase"
        style={{ fontSize: 10, color: '#7E94B0', letterSpacing: '0.06em', marginTop: 4 }}
      >
        recent · 최근
      </div>

      <RecentEntries entries={recent} onSelect={onSelectEntry} />
    </aside>
  )
}
