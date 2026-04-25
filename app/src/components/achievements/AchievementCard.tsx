import { formatDistanceToNow, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { Achievement } from '../../api/schemas/achievement'
import type { User } from '../../api/schemas/user'
import { describeCondition } from '../../lib/achievementCopy'
import ConditionBadge from './ConditionBadge'

const ACCENT = '#5BC0FF'

interface Props {
  achievement: Achievement
  me: User
  collectedCount: number
}

export default function AchievementCard({ achievement: a, me, collectedCount }: Props) {
  const info = describeCondition(a.condition_type, a.condition_value, me, collectedCount)
  const achievedAt = a.achieved_at
    ? formatDistanceToNow(parseISO(a.achieved_at), { addSuffix: true, locale: ko })
    : null

  return (
    <div
      className="flex gap-3 p-3 rounded-dsd-md mb-2 transition-all duration-dsd-fast"
      style={{
        background: 'rgba(8,24,40,0.5)',
        border: '1.5px solid #000000',
        boxShadow: '2px 2px 0 #000000',
        opacity: a.achieved ? 1 : 0.6,
      }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{
          width: 48,
          height: 48,
          filter: a.achieved ? `drop-shadow(0 0 8px ${ACCENT}88)` : 'grayscale(1)',
        }}
      >
        {a.icon_url ? (
          <img src={a.icon_url} width={40} height={40} alt={a.name} />
        ) : (
          <div
            className="w-10 h-10 rounded-dsd-sm"
            style={{ background: a.achieved ? 'rgba(91,192,255,0.2)' : 'rgba(60,80,100,0.3)', border: '1.5px solid #000000' }}
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div
          className="font-display leading-tight mb-0.5"
          style={{ fontSize: 14, color: a.achieved ? '#F2EAD3' : '#7E94B0' }}
        >
          {a.name}
        </div>
        <div className="font-diary mb-2" style={{ fontSize: 12, color: '#7E94B0', lineHeight: 1.5 }}>
          {a.description}
        </div>
        <ConditionBadge info={info} achieved={a.achieved} accentColor={ACCENT} />
        {achievedAt && (
          <div className="text-hud mt-1.5" style={{ color: ACCENT, fontSize: 10 }}>
            {achievedAt} 달성
          </div>
        )}
      </div>
    </div>
  )
}
