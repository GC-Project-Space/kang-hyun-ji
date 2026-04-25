import type { RecentEntry } from '../../types'

interface Props {
  entries: RecentEntry[]
  onSelect: (entry: RecentEntry) => void
}

function formatAge(daysAgo: number): string {
  return daysAgo === 0 ? '방금' : `${daysAgo}d`
}

function imgHeight(src: string): number {
  if (src.includes('jelly')) return 22
  if (src.includes('egg'))   return 18
  return 16
}

function RecentEntryCard({ entry: e, onSelect }: { entry: RecentEntry; onSelect: (entry: RecentEntry) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(e)}
      className="p-3 rounded-dsd-md text-left w-full"
      style={{
        background: 'rgba(8,24,40,0.4)',
        border: '1.5px solid #000000',
        boxShadow: '2px 2px 0 #000000',
        transition: 'transform 0.12s ease, box-shadow 0.12s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={e2 => {
        e2.currentTarget.style.transform = 'translate(1px, 1px)'
        e2.currentTarget.style.boxShadow = '1px 1px 0 #000000'
      }}
      onMouseLeave={e2 => {
        e2.currentTarget.style.transform = ''
        e2.currentTarget.style.boxShadow = '2px 2px 0 #000000'
      }}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <img
          src={e.src}
          style={{ height: imgHeight(e.src), filter: `drop-shadow(0 0 6px ${e.glow})` }}
          alt={e.name}
        />
        <div className="text-caption text-neutral-ghost">{e.name}</div>
        <div className="flex-1" />
        <div className="font-mono text-neutral-haze" style={{ fontSize: 9 }}>
          {e.depth}m · {formatAge(e.daysAgo)}
        </div>
      </div>
      <div
        className="font-diary text-neutral-fog"
        style={{ fontSize: 12, lineHeight: 1.7 }}
      >
        {e.diary}
      </div>
    </button>
  )
}

export default function RecentEntries({ entries, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto scrollbar-thin">
      {entries.map((e) => (
        <RecentEntryCard key={e.id} entry={e} onSelect={onSelect} />
      ))}
    </div>
  )
}
