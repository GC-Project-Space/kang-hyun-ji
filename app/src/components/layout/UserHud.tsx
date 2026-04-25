import { useState } from 'react'
import { formatDistanceToNow, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { User } from '../../api/schemas/user'
import type { Zone } from '../../types'
import { formatDepth } from '../../lib/depth'

interface Props {
  me: User
  zone: Zone
}

export default function UserHud({ me, zone }: Props) {
  const [open, setOpen] = useState(false)

  const lastDiary = me.last_diary_date
    ? formatDistanceToNow(parseISO(me.last_diary_date), { addSuffix: true, locale: ko })
    : '없음'

  return (
    <div className="relative flex items-center gap-3">
      <div
        className="flex flex-col items-end cursor-default"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="font-display text-neutral-cream" style={{ fontSize: 14, fontWeight: 300 }}>
          {me.username}
        </div>
        <div className="font-num font-tabular" style={{ fontSize: 11, color: zone.accent }}>
          {formatDepth(me.current_depth)}m · {me.current_streak}일 연속
        </div>
      </div>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 z-modal rounded-dsd-md"
          style={{
            background: 'rgba(4,16,28,0.92)',
            border: '1.5px solid #000000',
            boxShadow: '2px 2px 0 #000000',
            backdropFilter: 'blur(8px)',
            minWidth: 200,
            padding: '12px 16px',
          }}
        >
          {[
            ['현재 깊이', `${formatDepth(me.current_depth)}m`],
            ['연속 일수', `${me.current_streak}일`],
            ['최장 연속', `${me.longest_streak}일`],
            ['총 일기 수', `${me.total_diary_count}편`],
            ['마지막 일기', lastDiary],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between items-center mb-1.5 last:mb-0">
              <span className="text-hud text-neutral-haze">{label}</span>
              <span className="font-num font-tabular" style={{ fontSize: 12, color: '#D6E4F0' }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
