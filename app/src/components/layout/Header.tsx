import type { Zone } from '../../types'
import { formatDepth } from '../../lib/depth'

interface Props {
  depth: number
  zone: Zone
}

const NAV_ITEMS = ['ocean', 'collection', 'recall', 'about'] as const

export default function Header({ depth, zone }: Props) {
  return (
    <header
      className="flex items-center justify-between px-5 border-b"
      style={{
        borderColor: 'rgba(120,220,255,0.10)',
        background: 'rgba(8,24,40,0.45)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center gap-3.5">
        <img
          src="/assets/icon-submarine.svg"
          width={28}
          height={28}
          style={{ filter: `drop-shadow(0 0 6px ${zone.accent}88)` }}
          alt="submarine"
        />
        <div>
          <div
            className="font-display leading-none text-neutral-cream"
            style={{ fontSize: 18, fontWeight: 200 }}
          >
            deep sea diary
          </div>
          <div className="text-hud text-neutral-haze mt-0.5">
            심해 일기 · 500 / 1,000m explored
          </div>
        </div>
      </div>

      <nav className="flex gap-1">
        {NAV_ITEMS.map((label, i) => (
          <button
            key={label}
            className="px-3.5 py-2 rounded-dsd-pill text-hud lowercase transition-colors duration-dsd-fast"
            style={{
              fontSize: 12,
              letterSpacing: '0.04em',
              color: i === 0 ? zone.accent : '#A9C0D6',
              background: i === 0 ? 'rgba(91,192,255,0.10)' : 'transparent',
              border: i === 0 ? `1px solid ${zone.accent}55` : '1px solid transparent',
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <span
          className="font-num font-tabular font-medium"
          style={{ fontSize: 14, color: zone.accent }}
        >
          {formatDepth(depth)}m
        </span>
        <div
          className="w-8 h-8 rounded-full border"
          style={{
            background: 'linear-gradient(135deg, #1F5B82, #0A1F3D)',
            borderColor: 'rgba(120,220,255,0.25)',
          }}
        />
      </div>
    </header>
  )
}
