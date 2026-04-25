function OceanPanel({ depth, setDepth, zone, objects, onPickEntry }) {
  const trackRef = React.useRef(null);
  const dragging = React.useRef(false);

  const onPointer = (e) => {
    if (!trackRef.current) return;
    const r = trackRef.current.getBoundingClientRect();
    const y = e.clientY - r.top;
    setDepth(Math.max(0, Math.min(10000, Math.round((y / r.height) * 10000))));
  };

  return (
    <div className="ocean-panel" style={{ background: `linear-gradient(180deg, ${zone.bgNear} 0%, ${zone.bgDeep} 100%)`, transition: 'background 600ms cubic-bezier(0.22,0.61,0.36,1)' }}>
      {/* particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: zone.name === 'sunlight' ? 18 : 36 }).map((_, i) => {
          const left = (i * 7.3) % 100;
          const dur = 14 + ((i * 3) % 10);
          const delay = -((i * 1.7) % 18);
          const size = 1 + ((i * 0.3) % 1.5);
          return (
            <div key={i} style={{
              position: 'absolute', left: `${left}%`, top: 0,
              width: size, height: size, borderRadius: '50%',
              background: 'rgba(255,255,255,0.55)',
              filter: 'blur(0.6px)',
              animation: `drift ${dur}s linear ${delay}s infinite`,
            }} />
          );
        })}
      </div>

      {/* sun shafts (sunlight zone only) */}
      {zone.name === 'sunlight' && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {[15, 38, 62, 84].map((x, i) => (
            <div key={i} style={{
              position: 'absolute', top: -40, left: `${x}%`, width: 80, height: '120%',
              background: 'linear-gradient(180deg, rgba(255,233,168,0.30), rgba(255,233,168,0) 70%)',
              transform: 'skewX(-8deg)', mixBlendMode: 'screen',
              animation: `pulse ${5 + i}s ease-in-out infinite`,
            }} />
          ))}
        </div>
      )}

      {/* zone badge */}
      <div style={{ position: 'absolute', top: 20, left: 24, display: 'flex', alignItems: 'center', gap: 10, zIndex: 50 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: zone.accent, boxShadow: `0 0 10px ${zone.accent}`, animation: 'pulse 2.5s ease-in-out infinite' }} />
        <div>
          <div className="script" style={{ fontSize: 24, color: zone.fg1, lineHeight: 1 }}>{zone.name}</div>
          <div style={{ fontSize: 10, color: zone.fg2, letterSpacing: '0.06em', marginTop: 4 }}>0 – {zone.maxDepth.toLocaleString()}m</div>
        </div>
      </div>

      {/* world objects */}
      {objects.filter(o => Math.abs(o.depth - depth) < 600).map((o, i) => {
        const yPct = 50 + ((o.depth - depth) / 600) * 35;
        const xLeft = `${o.x}%`;
        const scale = o.kind === 'jelly' ? 1.6 : o.kind === 'angler' ? 1.4 : 1.2;
        if (o.kind === 'egg') {
          return (
            <div key={i} style={{
              position: 'absolute', left: xLeft, top: `${yPct}%`,
              transform: 'translate(-50%, -50%)',
              animation: 'bob 5s ease-in-out infinite',
              filter: 'drop-shadow(0 0 22px rgba(255,233,168,0.6))',
            }}>
              <img src="../../assets/icon-egg.svg" width="56" height="70" />
            </div>
          );
        }
        return (
          <button key={i} onClick={() => onPickEntry(o)} title={o.label}
            style={{
              position: 'absolute', left: xLeft, top: `${yPct}%`,
              transform: 'translate(-50%, -50%)',
              animation: `bob ${3 + (i % 3)}s ease-in-out infinite`,
              filter: `drop-shadow(0 0 16px ${o.glow})`,
              cursor: 'pointer',
            }}>
            <img src={o.src} style={{ height: 70 * scale }} />
          </button>
        );
      })}

      {/* depth slider on right edge of panel */}
      <div ref={trackRef}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); onPointer(e); }}
        onPointerMove={(e) => dragging.current && onPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        style={{ position: 'absolute', right: 18, top: 20, bottom: 20, width: 30, cursor: 'ns-resize', touchAction: 'none', zIndex: 40 }}
      >
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, marginLeft: -1, background: 'linear-gradient(180deg, rgba(120,220,255,0.4), rgba(120,220,255,0.05))', borderRadius: 999 }} />
        {ZONES.map((z) => (
          <div key={z.name} style={{
            position: 'absolute', left: -2, top: `${(z.maxDepth / 10000) * 100}%`,
            width: 10, height: 1, background: z.accent, opacity: 0.6,
          }} />
        ))}
        <div style={{
          position: 'absolute', left: '50%', top: `${(depth / 10000) * 100}%`,
          transform: 'translate(-50%, -50%)', filter: `drop-shadow(0 0 10px ${zone.accent})`,
          color: zone.accent, transition: 'top 200ms cubic-bezier(0.22,0.61,0.36,1)',
        }}>
          <img src="../../assets/icon-submarine.svg" width="44" height="44" />
        </div>
      </div>

      {/* depth readout (floating bottom-left) */}
      <div style={{ position: 'absolute', bottom: 24, left: 24, zIndex: 50,
        background: 'rgba(8,24,40,0.55)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(120,220,255,0.18)', borderRadius: 999,
        padding: '10px 18px', display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span className="num" style={{ fontFeatureSettings: "'tnum' 1", fontSize: 22, fontWeight: 500, color: zone.accent, letterSpacing: '-0.01em' }}>
          {formatDepth(depth)}
        </span>
        <span style={{ fontSize: 11, color: '#7E94B0', letterSpacing: '0.04em' }}>meters · {zone.name}</span>
      </div>

      {/* hint */}
      <div style={{ position: 'absolute', bottom: 28, right: 60, fontSize: 10, color: '#A9C0D6', opacity: 0.6, letterSpacing: '0.04em' }}>
        ↕ drag the submarine
      </div>
    </div>
  );
}

window.OceanPanel = OceanPanel;
