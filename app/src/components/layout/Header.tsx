import type { Zone } from '../../types'
import UserHud from './UserHud'
import type { User } from '../../api/schemas/user'

type ViewName = 'ocean' | 'collection' | 'achievements' | 'about'

const NAV_ITEMS: ViewName[] = ['ocean', 'collection', 'achievements', 'about']

interface Props {
  depth: number
  zone: Zone
  view: ViewName
  onViewChange: (v: ViewName) => void
  me?: User
}

export default function Header({ zone, view, onViewChange, me }: Props) {
  return (
    <header
      className="flex items-center justify-between px-5 border-b"
      style={{
        borderColor: 'rgba(120,220,255,0.10)',
        background: 'rgba(8,24,40,0.45)',
        backdropFilter: 'blur(20px)',
        height: 52,
        flexShrink: 0,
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
          <div className="text-hud text-neutral-haze mt-0.5">심해 일기</div>
        </div>
      </div>

      <nav className="flex gap-1">
        {NAV_ITEMS.map((label) => {
          const active = label === view
          return (
            <button
              key={label}
              onClick={() => onViewChange(label)}
              className="px-3.5 py-2 rounded-dsd-pill text-hud lowercase transition-colors duration-dsd-fast"
              style={{
                fontSize: 12,
                letterSpacing: '0.04em',
                color: active ? zone.accent : '#A9C0D6',
                background: active ? 'rgba(91,192,255,0.10)' : 'transparent',
                border: active ? `1px solid ${zone.accent}55` : '1px solid transparent',
              }}
            >
              {label}
            </button>
          )
        })}
      </nav>

      <div className="flex items-center gap-3">
        {me ? (
          <UserHud me={me} zone={zone} />
        ) : (
          <div
            className="w-8 h-8 rounded-full border"
            style={{
              background: 'linear-gradient(135deg, #1F5B82, #0A1F3D)',
              borderColor: 'rgba(120,220,255,0.25)',
            }}
          />
        )}
      </div>
    </header>
  )
}
