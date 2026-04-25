import { useState } from 'react'
import type { Zone } from '../../types'
import { formatDepth } from '../../lib/depth'
import { useCreateDiary } from '../../api/hooks/useCreateDiary'
import type { DiaryCategoryType } from '../../api/schemas/diary'
import { useLocalDiariesStore } from '../../store/localDiariesStore'

const CATEGORIES: DiaryCategoryType[] = ['감사', '일상', '감정', '목표', '기타']

interface Props {
  depth: number
  zone: Zone
}

export default function Composer({ depth, zone }: Props) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [category, setCategory] = useState<DiaryCategoryType>('일상')
  const [hovered, setHovered] = useState(false)

  const createDiary = useCreateDiary()
  const addLocal = useLocalDiariesStore((s) => s.add)
  const canSubmit = title.trim().length > 0 && text.trim().length > 0 && !createDiary.isPending

  const handleSubmit = () => {
    if (!canSubmit) return
    const input = {
      title: title.trim(),
      content: text.trim(),
      category,
      diary_date: new Date().toISOString().slice(0, 10),
    }
    createDiary.mutate(input, {
      onSuccess: () => {
        setTitle('')
        setText('')
        setCategory('일상')
      },
      onError: () => {
        addLocal({
          id: String(-Date.now()),
          name: '알',
          src: '/assets/icon-egg.svg',
          glow: zone.accent,
          depth,
          daysAgo: 0,
          diary: input.content.slice(0, 80),
          title: input.title,
          content: input.content,
          date: input.diary_date,
          mood: input.category,
        })
        setTitle('')
        setText('')
        setCategory('일상')
      },
    })
  }

  return (
    <div
      className="flex flex-col gap-3 p-4 rounded-dsd-lg"
      style={{
        background: 'rgba(8,24,40,0.55)',
        border: '1.5px solid #000000',
        boxShadow: '2px 2px 0 #000000',
      }}
    >
      <div className="flex justify-between items-center">
        <div className="text-hud text-neutral-haze">
          writing at ·{' '}
          <span className="font-num font-tabular" style={{ color: zone.accent, fontSize: 12 }}>
            {formatDepth(depth)}m
          </span>
        </div>
        <div style={{ fontSize: 10, color: zone.accent }}>● {zone.name}</div>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목"
        className="font-display outline-none bg-transparent border-none w-full"
        style={{
          color: '#F2EAD3',
          fontSize: 16,
          fontWeight: 300,
          borderBottom: '1px solid rgba(120,220,255,0.12)',
          paddingBottom: 6,
        }}
      />

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="오늘은 어떤 깊이에 있나요"
        className="font-diary resize-none outline-none bg-transparent border-none"
        style={{
          color: '#F2EAD3',
          fontSize: 15,
          lineHeight: 1.75,
          minHeight: 100,
        }}
      />

      <div className="flex gap-1.5 flex-wrap">
        {CATEGORIES.map((c) => {
          const active = c === category
          return (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="text-hud transition-all duration-dsd-fast"
              style={{
                border: `1.5px solid ${active ? zone.accent : 'rgba(120,220,255,0.22)'}`,
                color: active ? zone.accent : '#7E94B0',
                background: 'transparent',
                padding: '2px 8px',
                fontSize: 11,
                boxShadow: active ? `1px 1px 0 ${zone.accent}` : 'none',
              }}
            >
              {c}
            </button>
          )
        })}
      </div>

      <div
        className="flex justify-between items-center pt-2.5"
        style={{ borderTop: '1px solid rgba(120,220,255,0.10)' }}
      >
        <div className="text-hud text-neutral-haze">{text.length} / 1,000</div>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="px-3.5 py-2 text-hud font-medium transition-all duration-dsd-fast"
          style={{
            border: `1.5px solid ${zone.accent}`,
            color: zone.accent,
            background: 'transparent',
            fontSize: 12,
            opacity: canSubmit ? 1 : 0.3,
            boxShadow: canSubmit ? (hovered ? `1px 1px 0 ${zone.accent}` : `2px 2px 0 ${zone.accent}`) : 'none',
            transform: canSubmit && hovered ? 'translate(1px, 1px)' : 'none',
          }}
        >
          {createDiary.isPending ? '저장 중...' : '↓ drop egg'}
        </button>
      </div>

      {createDiary.isError && (
        <div style={{ fontSize: 11, color: 'rgba(255,80,80,0.8)' }}>
          저장에 실패했습니다. 다시 시도해주세요.
        </div>
      )}
    </div>
  )
}
