import { useEffect } from 'react'
import type { RecentEntry } from '../../types'

interface Props {
  entry: RecentEntry | null
  onClose: () => void
}

function formatDate(iso: string): string {
  const date = new Date(iso + 'T00:00:00')
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(date)
}

function imgHeight(src: string): number {
  if (src.includes('jelly')) return 32
  if (src.includes('egg'))   return 24
  return 26
}

export default function DiaryDetailModal({ entry, onClose }: Props) {
  useEffect(() => {
    if (!entry) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [entry, onClose])

  if (!entry) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: '24px 16px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 540,
          maxHeight: '80vh',
          overflowY: 'auto',
          background: 'rgba(4,16,28,0.92)',
          border: '1.5px solid #000000',
          boxShadow: '2px 2px 0 #000000',
          borderRadius: 0,
          padding: '24px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src={entry.src}
            style={{
              height: imgHeight(entry.src),
              filter: `drop-shadow(0 0 8px ${entry.glow})`,
            }}
            alt={entry.name}
          />
          <span
            style={{
              fontFamily: 'var(--font-display, inherit)',
              fontSize: 13,
              color: 'var(--color-neutral-ghost, #a0b4c8)',
              letterSpacing: '0.04em',
            }}
          >
            {entry.name}
          </span>
          <div style={{ flex: 1 }} />
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: '1.5px solid #000000',
              boxShadow: '2px 2px 0 #000000',
              color: 'rgba(120,180,220,0.8)',
              fontSize: 14,
              cursor: 'pointer',
              lineHeight: 1,
              padding: '4px 8px',
              transition: 'transform 0.12s ease, box-shadow 0.12s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translate(1px, 1px)'
              e.currentTarget.style.boxShadow = '1px 1px 0 #000000'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = '2px 2px 0 #000000'
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 10,
              color: 'rgba(120,180,220,0.5)',
              letterSpacing: '0.06em',
            }}
          >
            {entry.depth}m
          </span>
          <span style={{ color: 'rgba(120,180,220,0.25)', fontSize: 10 }}>·</span>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 10,
              color: 'rgba(120,180,220,0.5)',
              letterSpacing: '0.02em',
            }}
          >
            {formatDate(entry.date)}
          </span>
          <span style={{ color: 'rgba(120,180,220,0.25)', fontSize: 10 }}>·</span>
          <span
            style={{
              fontSize: 10,
              color: 'rgba(140,220,255,0.6)',
              background: 'rgba(100,200,255,0.08)',
              border: '1.5px solid #000000',
              padding: '1px 6px',
              letterSpacing: '0.03em',
            }}
          >
            {entry.mood}
          </span>
        </div>

        {entry.title && (
          <div
            className="font-diary"
            style={{
              fontSize: 18,
              color: 'rgba(220,240,255,0.85)',
              lineHeight: 1.4,
              borderBottom: '1.5px solid #000000',
              paddingBottom: 12,
            }}
          >
            {entry.title}
          </div>
        )}

        <div
          className="font-diary"
          style={{
            fontSize: 14,
            lineHeight: 1.85,
            color: 'rgba(180,210,235,0.75)',
            whiteSpace: 'pre-wrap',
          }}
        >
          {entry.content}
        </div>
      </div>
    </div>
  )
}
