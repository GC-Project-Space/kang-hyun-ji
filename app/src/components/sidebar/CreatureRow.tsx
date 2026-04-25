import type { Creature } from '../../types'

interface Props {
  creature: Creature
  onPick: (c: Creature) => void
}

export default function CreatureRow({ creature: c, onPick }: Props) {
  const isJelly = c.src?.includes('jelly') ?? false

  return (
    <button
      onClick={() => c.discovered && onPick(c)}
      className="w-full flex items-center gap-2.5 px-2.5 py-2 mb-1 rounded-dsd-sm text-left transition-colors duration-dsd-fast"
      style={{
        opacity: c.discovered ? 1 : 0.55,
        cursor: c.discovered ? 'pointer' : 'default',
      }}
      onMouseEnter={(e) => {
        if (c.discovered) {
          e.currentTarget.style.border = '1.5px solid #000000'
          e.currentTarget.style.boxShadow = '2px 2px 0 #000000'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.border = '1.5px solid transparent'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: 32,
          height: 24,
          filter: c.discovered ? `drop-shadow(0 0 5px ${c.glow ?? 'rgba(91,192,255,0.4)'})` : 'none',
        }}
      >
        <img
          src={c.discovered ? c.src : '/assets/creatures/silhouette-unknown.svg'}
          style={{ height: c.discovered && isJelly ? 24 : 16 }}
          alt={c.discovered ? c.name : 'undiscovered'}
        />
      </div>
      <div className="flex-1">
        <div className="text-caption" style={{ color: c.discovered ? '#D6E4F0' : '#4A4660' }}>
          {c.discovered ? c.name : '???'}
        </div>
        <div className="font-mono" style={{ fontSize: 10, color: c.discovered ? '#7E94B0' : '#4A4660' }}>
          {c.discovered ? `${c.depth}m` : `~${c.depth}m`}
        </div>
      </div>
    </button>
  )
}
