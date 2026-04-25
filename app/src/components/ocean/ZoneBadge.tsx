import type { Zone } from '../../types'

interface Props {
  zone: Zone
}

export default function ZoneBadge({ zone }: Props) {
  return (
    <div
      className="absolute top-5 left-6 flex items-center gap-2.5 z-hud px-2.5 py-1.5"
      style={{
        border: '1.5px solid #000000',
        boxShadow: '2px 2px 0 #000000',
        background: 'rgba(8,24,40,0.45)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        className="w-[5px] h-[5px]"
        style={{
          background: zone.accent,
          border: '1.5px solid #000000',
        }}
      />
      <div>
        <div className="font-display leading-none" style={{ fontSize: 24, fontWeight: 200, color: zone.fg1 }}>
          {zone.name}
        </div>
        <div className="mt-1" style={{ fontSize: 10, color: zone.fg2, letterSpacing: '0.06em' }}>
          0 – {zone.maxDepth.toLocaleString()}m
        </div>
      </div>
    </div>
  )
}
