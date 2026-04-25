import type { Zone } from '../../types'
import { formatDepth } from '../../lib/depth'

interface Props {
  depth: number
  zone: Zone
}

export default function DepthReadout({ depth, zone }: Props) {
  return (
    <div
      className="absolute bottom-10 left-1/2 z-hud text-center pointer-events-none"
      style={{ transform: 'translateX(-50%)' }}
    >
      <div
        className="px-4 py-2"
        style={{
          border: '1.5px solid #000000',
          boxShadow: '2px 2px 0 #000000',
          background: 'rgba(8,24,40,0.45)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          className="font-num font-tabular"
          style={{
            fontSize: 52,
            fontWeight: 600,
            color: zone.fg1,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          {formatDepth(depth)}
        </div>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: zone.fg2,
            marginTop: 6,
            textTransform: 'uppercase',
          }}
        >
          meters deep
        </div>
      </div>
    </div>
  )
}
