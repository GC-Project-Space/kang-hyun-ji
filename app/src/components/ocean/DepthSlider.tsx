import { useRef } from 'react'
import type { Zone } from '../../types'
import { ZONES } from '../../data/zones'

interface Props {
  depth: number
  zone: Zone
  setDepth: (d: number) => void
}

export default function DepthSlider({ depth, zone, setDepth }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const onPointer = (e: React.PointerEvent) => {
    if (!trackRef.current) return
    const r = trackRef.current.getBoundingClientRect()
    const y = e.clientY - r.top
    setDepth(Math.max(0, Math.min(1000, Math.round((y / r.height) * 1000))))
  }

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        onPointer(e)
      }}
      onPointerMove={(e) => dragging.current && onPointer(e)}
      onPointerUp={() => { dragging.current = false }}
      className="absolute right-[18px] top-5 bottom-5 z-hud"
      style={{ width: 30, cursor: 'ns-resize', touchAction: 'none' }}
    >
      <div
        className="absolute top-0 bottom-0 rounded-dsd-pill"
        style={{
          left: '50%',
          width: 2,
          marginLeft: -1,
          background: 'linear-gradient(180deg, rgba(120,220,255,0.4), rgba(120,220,255,0.05))',
        }}
      />

      {ZONES.filter((z) => z.maxDepth <= 1000).map((z) => (
        <div
          key={z.name}
          className="absolute"
          style={{
            left: -2,
            top: `${(z.maxDepth / 1000) * 100}%`,
            width: 10,
            height: 1,
            background: z.accent,
            opacity: 0.6,
          }}
        />
      ))}

      <div
        style={{
          position: 'absolute',
          right: -8,
          top: `${(depth / 1000) * 100}%`,
          transform: 'translateY(-50%)',
          filter: `drop-shadow(0 0 12px ${zone.accent}88)`,
          transition: 'none',
          width: 100,
          height: 100,
        }}
      >
        <img src="/assets/creatures/submarine.png" style={{ width: 100, height: 100, transform: 'scaleX(-1)' }} alt="submarine" />
      </div>
    </div>
  )
}
