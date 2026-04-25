function DiaryPanel({ depth, zone, recent, selectedEntry, onWrite }) {
  const [text, setText] = React.useState('');
  return (
    <aside className="diary-panel" style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div className="script" style={{ fontSize: 22, color: '#D6E4F0', lineHeight: 1 }}>today</div>
        <div style={{ fontSize: 10, color: '#7E94B0', letterSpacing: '0.04em', marginTop: 4 }}>2026 / 04 / 25 · friday</div>
      </div>

      {/* composer card */}
      <div style={{ background: 'rgba(8,24,40,0.55)', border: '1px solid rgba(120,220,255,0.18)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 11, color: '#7E94B0', letterSpacing: '0.04em' }}>
            writing at · <span className="num" style={{ color: zone.accent }}>{formatDepth(depth)}m</span>
          </div>
          <div style={{ fontSize: 10, color: zone.accent }}>● {zone.name}</div>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="오늘은 어떤 깊이에 있나요"
          style={{
            background: 'transparent', border: 'none', outline: 'none', resize: 'none',
            color: '#F2EAD3', fontFamily: "'Noto Serif KR', serif", fontSize: 15, lineHeight: 1.75,
            minHeight: 140,
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(120,220,255,0.10)', paddingTop: 10 }}>
          <div style={{ fontSize: 10, color: '#7E94B0' }}>{text.length} / 1,000</div>
          <button onClick={() => { onWrite(text); setText(''); }} disabled={!text.trim()}
            style={{
              padding: '8px 14px', borderRadius: 999,
              border: `1px solid ${zone.accent}`, color: zone.accent,
              background: 'rgba(91,192,255,0.08)',
              fontSize: 12, fontWeight: 500,
              opacity: text.trim() ? 1 : 0.3,
              boxShadow: text.trim() ? `0 0 14px ${zone.accent}55` : 'none',
            }}>
            ↓ drop egg
          </button>
        </div>
      </div>

      <div style={{ fontSize: 10, color: '#7E94B0', letterSpacing: '0.06em', textTransform: 'lowercase', marginTop: 4 }}>recent · 최근</div>

      {/* recent entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflowY: 'auto' }}>
        {recent.map((e, i) => (
          <div key={i} style={{ background: 'rgba(8,24,40,0.4)', border: '1px solid rgba(120,220,255,0.10)', borderRadius: 12, padding: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <img src={e.src} style={{ height: e.src.includes('jelly') ? 22 : 16, filter: `drop-shadow(0 0 6px ${e.glow})` }} />
              <div style={{ fontSize: 11, color: '#D6E4F0' }}>{e.name}</div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 9, color: '#7E94B0', fontFamily: 'ui-monospace, monospace' }}>{e.depth}m · {e.daysAgo}d</div>
            </div>
            <div style={{ fontFamily: "'Noto Serif KR', serif", fontSize: 12, lineHeight: 1.7, color: '#A9C0D6' }}>
              {e.diary}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

window.DiaryPanel = DiaryPanel;
