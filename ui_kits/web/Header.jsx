function WebHeader({ depth, zone }) {
  return (
    <header className="app-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src="../../assets/icon-submarine.svg" width="28" height="28" style={{ color: zone.accent, filter: `drop-shadow(0 0 6px ${zone.accent}88)` }} />
        <div>
          <div className="script" style={{ fontSize: 18, color: '#F2EAD3', lineHeight: 1 }}>deep sea diary</div>
          <div style={{ fontSize: 10, color: '#7E94B0', letterSpacing: '0.04em', marginTop: 2 }}>심해 일기 · 1,200 / 10,000m explored</div>
        </div>
      </div>
      <nav style={{ display: 'flex', gap: 4 }}>
        {['ocean', 'collection', 'recall', 'about'].map((t, i) => (
          <button key={t} style={{
            padding: '8px 14px', borderRadius: 999,
            fontSize: 12, letterSpacing: '0.04em', textTransform: 'lowercase',
            color: i === 0 ? zone.accent : '#A9C0D6',
            background: i === 0 ? 'rgba(91,192,255,0.10)' : 'transparent',
            border: i === 0 ? `1px solid ${zone.accent}55` : '1px solid transparent',
          }}>{t}</button>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="num" style={{ fontFeatureSettings: "'tnum' 1", fontSize: 14, color: zone.accent, fontWeight: 500 }}>
          {formatDepth(depth)}m
        </div>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #1F5B82, #0A1F3D)', border: '1px solid rgba(120,220,255,0.25)' }} />
      </div>
    </header>
  );
}

window.WebHeader = WebHeader;
