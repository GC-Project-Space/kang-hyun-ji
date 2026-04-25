import { useEffect } from 'react'
import { useAchievements } from '../../api/hooks/useAchievements'
import { useMe } from '../../api/hooks/useMe'
import { useCollection } from '../../api/hooks/useCollection'
import AchievementCard from './AchievementCard'

interface Props {
  onClose: () => void
}

export default function AchievementsModal({ onClose }: Props) {
  const { data: achievements = [] } = useAchievements()
  const { data: me } = useMe()
  const { data: collection = [] } = useCollection()

  const collectedCount = collection.filter((e) => e.collected).length
  const achievedCount = achievements.filter((a) => a.achieved).length

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center"
      style={{ background: 'rgba(4,12,24,0.82)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative flex flex-col rounded-dsd-lg"
        style={{
          background: 'rgba(6,18,32,0.96)',
          border: '1.5px solid #000000',
          boxShadow: '2px 2px 0 #000000',
          width: '100%',
          maxWidth: 520,
          maxHeight: '80vh',
        }}
      >
        <div
          className="flex items-baseline justify-between px-6 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(120,220,255,0.10)' }}
        >
          <div>
            <div className="font-display text-neutral-cream" style={{ fontSize: 22, fontWeight: 200 }}>
              achievements
            </div>
            <div className="text-hud text-neutral-haze mt-0.5">
              업적 · {achievedCount} / {achievements.length} 달성
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-hud text-neutral-haze transition-colors duration-dsd-fast"
            style={{ fontSize: 18 }}
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto scrollbar-thin px-6 py-4">
          {achievements.length === 0 && (
            <div className="text-hud text-neutral-haze text-center py-8">
              업적 데이터를 불러오는 중...
            </div>
          )}
          {me && achievements.map((a) => (
            <AchievementCard
              key={a.id}
              achievement={a}
              me={me}
              collectedCount={collectedCount}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
