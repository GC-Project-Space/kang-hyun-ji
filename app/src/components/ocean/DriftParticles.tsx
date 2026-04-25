import type { Zone } from '../../types'

interface Props {
  zone: Zone
}

export default function DriftParticles({ zone }: Props) {
  const count = zone.name === 'sunlight' ? 18 : 36

  return (
    <div className="absolute inset-0 pointer-events-none z-particle">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 7.3) % 100
        const dur = 14 + ((i * 3) % 10)
        const delay = -((i * 1.7) % 18)
        const size = 1 + ((i * 0.3) % 1.5)

        return (
          <div
            key={i}
            className="absolute top-0 rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: 'rgba(255,255,255,0.55)',
              filter: 'blur(0.6px)',
              animation: `drift ${dur}s linear ${delay}s infinite`,
            }}
          />
        )
      })}
    </div>
  )
}
