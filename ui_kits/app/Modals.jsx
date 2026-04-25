// Random recall — treasure-chest rise reveals an old entry
function RandomRecall({ onClose }) {
  const [phase, setPhase] = React.useState('rising'); // rising → opened
  React.useEffect(() => {
    const t = setTimeout(() => setPhase('opened'), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center 75%, rgba(255,159,77,0.25), rgba(2,6,14,0.92) 60%)',
        backdropFilter: 'blur(28px)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      {phase === 'rising' && (
        <>
          <div className="hud-text" style={{ marginBottom: 24 }}>해류가 무언가를 떠밀어 올렸습니다</div>
          <div style={{ animation: 'rise 1.4s cubic-bezier(0.22,0.61,0.36,1) forwards', filter: 'drop-shadow(0 0 30px rgba(255,159,77,0.6))' }}>
            <img src="../../assets/icon-treasure.svg" width="120" height="120" />
          </div>
          <style>{`
            @keyframes rise {
              from { transform: translateY(120px); opacity: 0; }
              to   { transform: translateY(0);     opacity: 1; }
            }
          `}</style>
        </>
      )}
      {phase === 'opened' && (
        <div style={{ animation: 'fadeIn 600ms ease-out', maxWidth: 320 }}>
          <div className="hud-text" style={{ textAlign: 'center', marginBottom: 12, color: '#FF9F4D' }}>
            ↑ from 1,820m · 47 days ago
          </div>
          <div className="glass" style={{ padding: 20, background: 'rgba(8,24,40,0.6)' }}>
            <div className="diary" style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: 16, lineHeight: 1.75, color: '#F2EAD3' }}>
              비가 오는 화요일이었다. 회의가 길어졌고, 점심으로 먹은 칼국수가 따뜻했다. 그 따뜻함을 오래 기억하고 싶었는데 벌써 47일 전 일이라니.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, paddingTop: 12, borderTop: '1px solid rgba(120,220,255,0.12)' }}>
              <img src="../../assets/creatures/fish-generic.svg" height="22" style={{ filter: 'drop-shadow(0 0 6px rgba(91,192,255,0.5))' }} />
              <div className="hud-text">hatched into · 램프어 (lanternfish)</div>
            </div>
          </div>
          <button onClick={onClose} className="btn-pill amber" style={{ width: '100%', marginTop: 18, justifyContent: 'center', display: 'flex' }}>
            ↓ let it sink back
          </button>
          <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>
      )}
    </div>
  );
}

// Diary detail — opens when fish is tapped
function DiaryDetail({ entry, onClose }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(2,6,14,0.85)',
        backdropFilter: 'blur(24px)',
        zIndex: 1000,
        padding: '60px 16px 24px',
        overflow: 'auto',
      }}
    >
      <button onClick={onClose} className="hud-text" style={{ marginBottom: 18 }}>← back</button>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 120, filter: `drop-shadow(0 0 18px ${entry.glow || 'rgba(91,192,255,0.4)'})` }}>
        <img src={entry.src} style={{ height: entry.src && entry.src.includes('jelly') ? 110 : 70 }} />
      </div>
      <div style={{ textAlign: 'center', marginTop: 14 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: '#D6E4F0', fontWeight: 400 }}>{entry.name}</div>
        <div className="hud-text" style={{ marginTop: 4 }}>{entry.latin} · {entry.depth}m</div>
      </div>
      <div className="glass" style={{ padding: 20, marginTop: 24, background: 'rgba(8,24,40,0.55)' }}>
        <div className="hud-text" style={{ marginBottom: 10 }}>march 8 · 47 days ago</div>
        <div style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: 16, lineHeight: 1.75, color: '#F2EAD3' }}>
          {entry.diary || '오늘은 책상에 오래 앉아 있었다. 햇빛이 창문을 천천히 가로질렀고, 그 속도에 맞춰 무언가를 적고 싶었다.'}
        </div>
      </div>
    </div>
  );
}

// NPC encounter — shows briefly when conditions met
function NPCEncounter({ onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(255,159,77,0.18), rgba(2,6,14,0.9) 65%)',
        backdropFilter: 'blur(24px)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div className="hud-text" style={{ color: '#FF9F4D', marginBottom: 18, animation: 'pulse 2s ease-in-out infinite' }}>
        ◌ a presence stirs at 4,200m
      </div>
      <div style={{ filter: 'drop-shadow(0 0 22px rgba(255,159,77,0.55))', marginBottom: 24 }}>
        <svg width="160" height="80" viewBox="0 0 160 80">
          <ellipse cx="80" cy="40" rx="60" ry="14" fill="#0A0418" stroke="#FF9F4D" strokeWidth="0.8" opacity="0.95" />
          <path d="M 20 40 L 4 28 L 8 40 L 4 52 Z" fill="#0A0418" stroke="#FF9F4D" strokeWidth="0.8" />
          <circle cx="120" cy="36" r="2" fill="#FF9F4D" />
        </svg>
      </div>
      <div className="glass" style={{ padding: 18, maxWidth: 300, background: 'rgba(8,24,40,0.6)' }}>
        <div className="hud-text" style={{ color: '#FF9F4D', marginBottom: 8 }}>the veteran diver · 노련한 잠수부</div>
        <div style={{ fontFamily: "'Nanum Myeongjo', serif", fontSize: 15, lineHeight: 1.7, color: '#F2EAD3' }}>
          “7일 연속이군. 이 깊이에서 본 것 중에… 가장 오래 기억나는 풍경이 무엇이오?”
        </div>
      </div>
      <button className="btn-pill amber" style={{ marginTop: 20 }} onClick={onClose}>
        ✦ accept the prompt
      </button>
    </div>
  );
}

Object.assign(window, { RandomRecall, DiaryDetail, NPCEncounter });
