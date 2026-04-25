// Composer modal — diary input on translucent sub interior
function Composer({ depth, zone, onClose, onSave }) {
  const [text, setText] = React.useState('');
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(2, 6, 14, 0.55)',
        backdropFilter: 'blur(28px)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        padding: 16,
        paddingTop: 60,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <button onClick={onClose} className="hud-text" style={{ padding: 4 }}>← cancel</button>
        <div className="hud-text">
          depth · <span style={{ color: zone.accent }} className="num">{formatDepth(depth)}m</span> · {zone.name}
        </div>
      </div>

      <div
        className="glass"
        style={{
          flex: 1,
          padding: '20px 18px',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(8, 24, 40, 0.45)',
        }}
      >
        <textarea
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="오늘은 어떤 깊이에 있나요"
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            resize: 'none',
            color: 'var(--neutral-cream)',
            fontFamily: "'Nanum Myeongjo', serif",
            fontSize: 17,
            lineHeight: 1.75,
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(120,220,255,0.12)' }}>
          <div className="hud-text">{text.length} / 1,000</div>
          <button
            className="btn-pill primary"
            onClick={() => onSave(text)}
            disabled={!text.trim()}
            style={{
              padding: '10px 18px',
              fontSize: 13,
              opacity: text.trim() ? 1 : 0.3,
              color: zone.accent,
              borderColor: zone.accent,
              boxShadow: text.trim() ? `0 0 18px ${zone.accent}66` : 'none',
            }}
          >
            ↓ 알 떨어뜨리기 · drop egg
          </button>
        </div>
      </div>

      <div className="hud-text" style={{ textAlign: 'center', marginTop: 14, marginBottom: 4 }}>
        the egg will hatch in ~24h · 누구도 무엇이 될지 모릅니다
      </div>
    </div>
  );
}

window.Composer = Composer;
