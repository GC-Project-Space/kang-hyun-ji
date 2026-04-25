import type { WorldObject as WorldObjectType } from '../../types'

interface Props {
  obj: WorldObjectType
  depth: number
  onPickEntry: (o: WorldObjectType) => void
  onPickEgg: (diaryId: number) => void
}

export default function WorldObject({ obj: o, depth, onPickEntry, onPickEgg }: Props) {
  const yPct = 38 + ((o.depth - depth) / 250) * 45
  const isPng = o.src?.endsWith('.png') ?? false
  const baseSize = isPng ? 72 : 60
  const scale = o.kind === 'jelly' ? 1.4 : o.kind === 'angler' ? 1.2 : 1.0

  if (o.kind === 'egg') {
    return (
      <button
        onClick={() => { if (o.diaryId !== undefined) onPickEgg(o.diaryId) }}
        className="absolute flex flex-col items-center gap-1.5"
        style={{
          left: `${o.x}%`,
          top: `${yPct}%`,
          transform: 'translate(-50%, -50%)',
          filter: 'drop-shadow(0 0 18px rgba(255,233,168,0.5))',
          zIndex: 10,
          background: 'none',
          border: 'none',
          cursor: o.diaryId !== undefined ? 'pointer' : 'default',
        }}
      >
        <img src="/assets/icon-egg.svg" width={44} height={56} alt="egg" />
        <span style={{ fontSize: 9, letterSpacing: '0.15em', color: 'rgba(255,233,168,0.7)', textTransform: 'uppercase' }}>
          diary egg
        </span>
      </button>
    )
  }

  return (
    <button
      onClick={() => onPickEntry(o)}
      className="absolute flex flex-col items-center gap-1.5"
      style={{
        left: `${o.x}%`,
        top: `${yPct}%`,
        transform: 'translate(-50%, -50%)',
        filter: `drop-shadow(0 0 12px ${o.glow})`,
        cursor: 'pointer',
        zIndex: 10,
        background: 'none',
        border: 'none',
      }}
    >
      <img src={o.src} style={{ height: baseSize * scale }} alt={o.label ?? o.kind} />
      {o.label && (
        <span style={{
          fontSize: 9,
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.5)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          {o.label.split(' · ')[0]}
        </span>
      )}
    </button>
  )
}
