const SHAFT_POSITIONS = [15, 38, 62, 84]

export default function SunShafts() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {SHAFT_POSITIONS.map((x, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: -40,
            left: `${x}%`,
            width: 80,
            height: '120%',
            background: 'linear-gradient(180deg, rgba(255,233,168,0.30), rgba(255,233,168,0) 70%)',
            transform: 'skewX(-8deg)',
            mixBlendMode: 'screen',
            animation: `pulse-soft ${5 + i}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}
