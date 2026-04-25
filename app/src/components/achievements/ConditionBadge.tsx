import type { ConditionInfo } from '../../lib/achievementCopy'

interface Props {
  info: ConditionInfo
  achieved: boolean
  accentColor: string
}

export default function ConditionBadge({ info, achieved, accentColor }: Props) {
  const pct = Math.min(100, info.target > 0 ? (info.current / info.target) * 100 : 0)

  return (
    <div className="flex flex-col gap-1">
      <div className="text-hud" style={{ color: achieved ? accentColor : '#7E94B0', fontSize: 10 }}>
        {info.text}
      </div>
      <div className="flex items-center gap-1.5">
        <div
          className="relative h-1"
          style={{ flex: 1, background: 'rgba(120,220,255,0.12)', border: '1.5px solid #000000' }}
        >
          <div
            className="absolute left-0 top-0 h-full transition-all duration-dsd-slow"
            style={{ width: `${achieved ? 100 : pct}%`, background: achieved ? accentColor : '#3A5A7A' }}
          />
        </div>
        <span className="font-num font-tabular" style={{ fontSize: 10, color: achieved ? accentColor : '#7E94B0' }}>
          {achieved ? info.target : info.current}/{info.target}
        </span>
      </div>
    </div>
  )
}
