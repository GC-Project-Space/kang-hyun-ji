// Marine snow particles — performance-budgeted (40 max)
function Particles({ count = 30 }) {
  const items = React.useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * -18,
        duration: 14 + Math.random() * 10,
        size: 1 + Math.random() * 1.5,
        opacity: 0.25 + Math.random() * 0.5,
      })),
    [count]
  );
  return (
    <div className="particles">
      {items.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// Sun shafts — only in sunlight zone
function SunShafts() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {[18, 38, 62, 80].map((x, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: -40,
            left: `${x}%`,
            width: 60,
            height: '120%',
            background: 'linear-gradient(180deg, rgba(255,233,168,0.35), rgba(255,233,168,0) 70%)',
            transform: 'skewX(-8deg)',
            animation: `shaftWave ${6 + i}s ease-in-out infinite`,
            mixBlendMode: 'screen',
          }}
        />
      ))}
    </div>
  );
}

// Bioluminescent egg
function Egg({ x, y, hatchIn, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        animation: 'bobSlow 4.5s ease-in-out infinite',
        filter: 'drop-shadow(0 0 18px rgba(255,233,168,0.55))',
        zIndex: 10,
      }}
    >
      <img src="../../assets/icon-egg.svg" width="44" height="55" />
    </button>
  );
}

// Fish (clickable to view diary)
function Fish({ x, y, src, scale = 1, glow = 'rgba(91,192,255,0.4)', onClick, label }) {
  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        animation: `bob ${3 + Math.random() * 2}s ease-in-out infinite`,
        filter: `drop-shadow(0 0 14px ${glow})`,
        zIndex: 10,
      }}
    >
      <img src={src} style={{ width: 70 * scale, height: 'auto' }} />
    </button>
  );
}

// HUD bar at top — depth readout + zone name
function DepthHUD({ depth, zone }) {
  const pct = Math.min(100, (depth / 10000) * 100);
  return (
    <div
      className="glass"
      style={{
        position: 'absolute',
        top: 60,
        left: 16,
        right: 16,
        borderRadius: 999,
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: zone.accent,
          boxShadow: `0 0 10px ${zone.accent}`,
        }}
      />
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span className="num" style={{ fontSize: 18, fontWeight: 500, color: zone.accent, letterSpacing: '-0.01em' }}>
          {formatDepth(depth)}
        </span>
        <span className="hud-text">m · {zone.name}</span>
      </div>
      <div style={{ flex: 1, height: 3, background: 'rgba(120,220,255,0.12)', borderRadius: 999, position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${pct}%`,
            background: zone.accent,
            boxShadow: `0 0 8px ${zone.accent}`,
            borderRadius: 999,
            transition: 'width 400ms cubic-bezier(0.22,0.61,0.36,1)',
          }}
        />
      </div>
    </div>
  );
}

// Depth slider on right edge — drag the submarine
function DepthSlider({ depth, setDepth, zone }) {
  const trackRef = React.useRef(null);
  const dragging = React.useRef(false);

  const onPointer = (e) => {
    if (!trackRef.current) return;
    const r = trackRef.current.getBoundingClientRect();
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
    const pct = Math.max(0, Math.min(1, y / r.height));
    setDepth(Math.round(pct * 10000));
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        onPointer(e);
      }}
      onPointerMove={(e) => dragging.current && onPointer(e)}
      onPointerUp={() => (dragging.current = false)}
      style={{
        position: 'absolute',
        right: 14,
        top: 110,
        bottom: 140,
        width: 22,
        zIndex: 90,
        cursor: 'ns-resize',
        touchAction: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 2,
          marginLeft: -1,
          background: 'linear-gradient(180deg, rgba(120,220,255,0.35), rgba(120,220,255,0.05))',
          borderRadius: 999,
        }}
      />
      {/* tick marks */}
      {ZONES.map((z, i) => {
        const top = (z.maxDepth / 10000) * 100;
        return (
          <div
            key={z.name}
            style={{
              position: 'absolute',
              left: -2,
              top: `${top}%`,
              width: 8,
              height: 1,
              background: z.accent,
              opacity: 0.6,
            }}
          />
        );
      })}
      {/* submarine thumb */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: `${(depth / 10000) * 100}%`,
          transform: 'translate(-50%, -50%)',
          color: zone.accent,
          filter: `drop-shadow(0 0 8px ${zone.accent})`,
          transition: 'top 200ms cubic-bezier(0.22,0.61,0.36,1)',
          pointerEvents: 'none',
        }}
      >
        <img src="../../assets/icon-submarine.svg" width="38" height="38" style={{ color: zone.accent }} />
      </div>
    </div>
  );
}

// Bottom action bar — write button + nav
function ActionBar({ onWrite, onCollection, onRandom, zone }) {
  const Icon = ({ d }) => (
    <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor"><path d={d} /></svg>
  );
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 56,
        left: 16,
        right: 16,
        display: 'flex',
        gap: 10,
        alignItems: 'center',
        zIndex: 100,
      }}
    >
      <button className="btn-pill" onClick={onCollection} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon d="M208 24h-72a40 40 0 0 0-40 40A40 40 0 0 0 56 24H32a8 8 0 0 0-8 8v160a8 8 0 0 0 8 8h64a24 24 0 0 1 24 24a8 8 0 0 0 16 0a24 24 0 0 1 24-24h64a8 8 0 0 0 8-8V32a8 8 0 0 0-8-8Z" />
      </button>
      <button
        className="btn-pill primary"
        onClick={onWrite}
        style={{
          flex: 1,
          padding: '14px 16px',
          fontSize: 15,
          color: zone.accent,
          borderColor: zone.accent,
          boxShadow: `0 0 18px ${zone.accent}66`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <Icon d="M227.31 73.37 182.63 28.68a16 16 0 0 0-22.63 0L36.69 152A15.86 15.86 0 0 0 32 163.31V208a16 16 0 0 0 16 16h44.69a15.86 15.86 0 0 0 11.31-4.69l123.31-123.31a16 16 0 0 0 0-22.63ZM92.69 208H48v-44.69l88-88L180.69 120ZM192 108.69 147.31 64l24-24L216 84.69Z" />
        오늘의 일기 쓰기
      </button>
      <button className="btn-pill" onClick={onRandom} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon d="M239.46 184.43 152.43 31.49a28 28 0 0 0-48.86 0L16.55 184.43a27.78 27.78 0 0 0 .15 27.91A27.81 27.81 0 0 0 41 226.94h173.95a27.81 27.81 0 0 0 24.32-14.6a27.78 27.78 0 0 0 .19-27.91Z" />
      </button>
    </div>
  );
}

Object.assign(window, { Particles, SunShafts, Egg, Fish, DepthHUD, DepthSlider, ActionBar });
