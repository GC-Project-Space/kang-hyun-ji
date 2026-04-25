import { useRef, useEffect } from 'react'
import type { WorldObject as WorldObjectType, Zone } from '../../types'
import WorldObject from './WorldObject'
import DepthSlider from './DepthSlider'
import DepthReadout from './DepthReadout'
import Particles from './Particles'

interface Props {
  depth: number
  setDepth: (d: number) => void
  zone: Zone
  objects: WorldObjectType[]
  onPickEntry: (o: WorldObjectType) => void
  onPickEgg: (diaryId: number) => void
}

export default function OceanPanel({ depth, setDepth, zone, objects, onPickEntry, onPickEgg }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const depthRef = useRef(depth)
  depthRef.current = depth

  const visible = objects.filter((o) => Math.abs(o.depth - depth) < 200)
  const particlesOpacity = Math.min(0.45, Math.max(0, (depth - 150) / 350))

  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const handler = (e: WheelEvent) => {
      e.preventDefault()
      setDepth(Math.round(Math.min(1000, Math.max(0, depthRef.current + e.deltaY * 0.125))))
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [setDepth])

  return (
    <div
      ref={panelRef}
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${zone.bgNear} 0%, ${zone.bgDeep} 100%)`,
        transition: 'background 700ms cubic-bezier(0.22,0.61,0.36,1)',
      }}
    >
      {/* particles bioluminescence overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: particlesOpacity, transition: 'opacity 600ms ease', zIndex: 2 }}
      >
        <Particles />
      </div>

      {/* floating logo */}
      <div
        className="absolute top-6 left-7 z-hud flex items-center gap-3 px-3 py-2"
        style={{
          border: '1.5px solid #000000',
          boxShadow: '2px 2px 0 #000000',
          background: 'rgba(8,24,40,0.45)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <img
          src="/assets/creatures/sea-turtle.png"
          width={48}
          height={48}
          style={{ filter: `drop-shadow(0 0 8px ${zone.accent}bb)`, opacity: 0.95 }}
          alt="sea turtle"
        />
        <div>
          <div className="font-display" style={{ fontSize: 22, fontWeight: 200, color: zone.fg1, lineHeight: 1 }}>
            deep sea diary
          </div>
          <div style={{ fontSize: 11, letterSpacing: '0.08em', color: zone.fg2, marginTop: 3, textTransform: 'lowercase' }}>
            심해 일기
          </div>
        </div>
      </div>

      {/* 수면 — depth=0m 기준 패널 최상단(0%), depth 증가 시 화면 위로 사라짐 */}
      {(() => {
        const horizonPct = -(depth / 250) * 45
        const shimmerOpacity = Math.max(0, 1 - depth / 80)
        if (horizonPct <= -15) return null

        return (
          <>
            {horizonPct >= 0 && (
              <div
                className="absolute left-0 right-0 pointer-events-none"
                style={{
                  top: `${horizonPct}%`,
                  height: 2,
                  zIndex: 4,
                  background: 'linear-gradient(90deg, transparent, rgba(255,240,200,0.9), transparent)',
                  boxShadow: '0 3px 16px rgba(255,240,200,0.4)',
                }}
              />
            )}
            <div
              className="absolute left-0 right-0 pointer-events-none"
              style={{
                top: `${Math.max(0, horizonPct)}%`,
                height: 80,
                zIndex: 3,
                opacity: shimmerOpacity,
                background: 'linear-gradient(180deg, rgba(200,230,255,0.3) 0%, transparent 100%)',
              }}
            />
          </>
        )
      })()}

      {/* 해저 바닥 — 화면 하단 고정, depth 800~950 구간 페이드인 */}
      {depth > 800 && (
        <div
          className="absolute left-0 right-0 bottom-0 pointer-events-none"
          style={{ zIndex: 8, opacity: Math.min(1, (depth - 800) / 150) }}
        >
          <div style={{
            height: 4,
            background: 'linear-gradient(90deg, #4A3820 0%, #6B4F2E 25%, #5A4028 55%, #3E2E18 100%)',
          }} />
          <div style={{
            height: 50,
            background: 'linear-gradient(180deg, rgba(50,36,20,1) 0%, rgba(20,14,8,1) 100%)',
          }} />
        </div>
      )}

      {/* world objects */}
      {visible.map((o, i) => (
        <WorldObject key={i} obj={o} depth={depth} onPickEntry={onPickEntry} onPickEgg={onPickEgg} />
      ))}

      <DepthSlider depth={depth} zone={zone} setDepth={setDepth} />
      <DepthReadout depth={depth} zone={zone} />
    </div>
  )
}
