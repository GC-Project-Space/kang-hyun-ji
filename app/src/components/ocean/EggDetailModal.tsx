import { useEffect, useState } from 'react'
import { useDiaries } from '../../api/hooks/useDiaries'
import { useHatchDiary } from '../../api/hooks/useHatchDiary'
import { formatDepth } from '../../lib/depth'
import HatchCountdown from './HatchCountdown'

interface Props {
  diaryId: number
  onClose: () => void
}

export default function EggDetailModal({ diaryId, onClose }: Props) {
  const { data: diaries = [] } = useDiaries()
  const hatch = useHatchDiary()
  const [hovered, setHovered] = useState(false)

  const diary = diaries.find((d) => d.id === diaryId)

  const canHatch = diary && diary.hatches_at && new Date(diary.hatches_at).getTime() <= Date.now()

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

  if (!diary) return null

  const handleHatch = () => {
    hatch.mutate(diaryId, { onSuccess: () => onClose() })
  }

  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center"
      style={{ background: 'rgba(4,12,24,0.82)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative rounded-dsd-lg"
        style={{
          background: 'rgba(4,16,28,0.95)',
          border: '1.5px solid #000000',
          boxShadow: '2px 2px 0 #000000',
          width: '100%',
          maxWidth: 400,
          padding: '28px 24px',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-hud text-neutral-haze"
          style={{ fontSize: 16 }}
        >
          ✕
        </button>

        <div className="flex flex-col items-center gap-4 mb-6">
          <img
            src="/assets/icon-egg.svg"
            width={56}
            height={56}
            style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,180,0.5))' }}
            alt="egg"
          />
          <div className="font-display text-neutral-cream" style={{ fontSize: 18, fontWeight: 200 }}>
            diary egg #{diary.id}
          </div>
          <div className="text-hud text-neutral-haze">
            {diary.depth !== undefined ? `${formatDepth(diary.depth)}m` : ''} · {diary.diary_date}
          </div>
        </div>

        <div
          className="rounded-dsd-md p-4 mb-6 text-center"
          style={{ background: 'rgba(8,24,40,0.55)', border: '1.5px solid #000000', boxShadow: '2px 2px 0 #000000' }}
        >
          <div className="text-hud text-neutral-haze mb-2">
            {canHatch ? '부화할 준비가 됐어요' : '부화까지'}
          </div>
          {diary.hatches_at && (
            <HatchCountdown hatchesAt={diary.hatches_at} />
          )}
        </div>

        <div className="font-diary text-neutral-haze mb-6" style={{ fontSize: 13, lineHeight: 1.65 }}>
          {diary.content.slice(0, 120)}{diary.content.length > 120 ? '...' : ''}
        </div>

        <button
          onClick={handleHatch}
          disabled={!canHatch || hatch.isPending}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="w-full py-3 font-display text-hud transition-all duration-dsd-fast"
          style={{
            border: `1.5px solid ${canHatch ? '#5BC0FF' : 'rgba(120,220,255,0.22)'}`,
            color: canHatch ? '#5BC0FF' : '#7E94B0',
            background: 'transparent',
            fontSize: 14,
            fontWeight: 300,
            letterSpacing: '0.06em',
            opacity: canHatch ? 1 : 0.4,
            boxShadow: canHatch ? (hovered ? '1px 1px 0 #5BC0FF' : '2px 2px 0 #5BC0FF') : 'none',
            transform: canHatch && hovered ? 'translate(1px, 1px)' : 'none',
          }}
        >
          {hatch.isPending ? '부화 중...' : canHatch ? '↑ 부화시키기' : '아직 부화하지 않았어요'}
        </button>

        {hatch.isError && (
          <div className="mt-3 text-hud text-center" style={{ fontSize: 11, color: 'rgba(255,80,80,0.8)' }}>
            부화에 실패했습니다. 잠시 후 다시 시도해주세요.
          </div>
        )}
      </div>
    </div>
  )
}
