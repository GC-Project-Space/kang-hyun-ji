function CollectionSidebar({ onPick }) {
  const groups = ZONES.map((z) => ({
    zone: z,
    items: COLLECTION.filter((c) => c.zone === z.name),
  })).filter((g) => g.items.length > 0);

  return (
    <aside className="sidebar" style={{ padding: '20px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
        <div className="script" style={{ fontSize: 22, color: '#D6E4F0' }}>collection</div>
        <div style={{ fontSize: 10, letterSpacing: '0.04em', color: '#7E94B0' }}>심해 도감</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(8,24,40,0.5)', border: '1px solid rgba(120,220,255,0.12)', borderRadius: 12, marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: '#7E94B0' }}>discovered</div>
          <div className="num" style={{ fontSize: 20, fontWeight: 500, color: '#5BC0FF' }}>4 / 10</div>
        </div>
        <div style={{ width: 60, height: 4, background: 'rgba(120,220,255,0.12)', borderRadius: 999, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '40%', background: '#5BC0FF', boxShadow: '0 0 8px #5BC0FF', borderRadius: 999 }} />
        </div>
      </div>

      {groups.map((g) => (
        <div key={g.zone.name} style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: g.zone.accent, boxShadow: `0 0 6px ${g.zone.accent}` }} />
            <div style={{ fontSize: 10, color: g.zone.accent, letterSpacing: '0.06em', textTransform: 'lowercase' }}>{g.zone.name} · 0–{g.zone.maxDepth.toLocaleString()}m</div>
          </div>
          {g.items.map((c) => (
            <button key={c.id} onClick={() => c.discovered && onPick(c)}
              style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', marginBottom: 4, borderRadius: 8,
                background: 'transparent', textAlign: 'left',
                opacity: c.discovered ? 1 : 0.55,
                cursor: c.discovered ? 'pointer' : 'default',
              }}
              onMouseEnter={(e) => c.discovered && (e.currentTarget.style.background = 'rgba(91,192,255,0.06)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ width: 32, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: c.discovered ? `drop-shadow(0 0 5px ${c.glow || 'rgba(91,192,255,0.4)'})` : 'none' }}>
                <img src={c.discovered ? c.src : '../../assets/creatures/silhouette-unknown.svg'} style={{ height: c.discovered && c.src.includes('jelly') ? 24 : 16 }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: c.discovered ? '#D6E4F0' : '#4A4660' }}>
                  {c.discovered ? c.name : '???'}
                </div>
                <div style={{ fontSize: 10, color: c.discovered ? '#7E94B0' : '#4A4660', fontFamily: 'ui-monospace, monospace' }}>
                  {c.discovered ? `${c.depth}m` : `~${c.depth}m`}
                </div>
              </div>
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}

window.CollectionSidebar = CollectionSidebar;
