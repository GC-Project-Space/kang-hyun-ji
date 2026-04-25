// Collection — grid of discovered + undiscovered creatures
const COLLECTION = [
  { id: '1', name: '광어',     latin: 'flounder',       depth: 60,    src: '../../assets/creatures/fish-generic.svg', zone: 'sunlight', discovered: true,  glow: 'rgba(91,192,255,0.4)' },
  { id: '2', name: '돌고래',   latin: 'dolphin',        depth: 120,   src: '../../assets/creatures/fish-generic.svg', zone: 'sunlight', discovered: true,  glow: 'rgba(255,233,168,0.4)' },
  { id: '3', name: '거북이',   latin: 'sea turtle',     depth: 180,   discovered: false, zone: 'sunlight' },
  { id: '4', name: '해파리',   latin: 'jellyfish',      depth: 820,   src: '../../assets/creatures/jellyfish.svg',    zone: 'twilight', discovered: true,  glow: 'rgba(255,123,182,0.5)' },
  { id: '5', name: '오징어',   latin: 'humboldt squid', depth: 940,   discovered: false, zone: 'twilight' },
  { id: '6', name: '램프어',   latin: 'lanternfish',    depth: 1900,  src: '../../assets/creatures/fish-generic.svg', zone: 'midnight', discovered: true,  glow: 'rgba(91,192,255,0.5)' },
  { id: '7', name: '초롱아귀', latin: 'anglerfish',     depth: 3200,  src: '../../assets/creatures/anglerfish.svg',   zone: 'midnight', discovered: true,  glow: 'rgba(255,159,77,0.5)' },
  { id: '8', name: '대왕오징어', latin: 'colossal squid', depth: 4800, discovered: false, zone: 'abyss' },
  { id: '9', name: '블롭피쉬', latin: 'blobfish',       depth: 5400,  discovered: false, zone: 'abyss' },
  { id: '10', name: '???',    latin: 'legendary whale', depth: 7200, discovered: false, zone: 'trench', rare: true },
];

function CollectionScreen({ onClose, onPickEntry }) {
  const discovered = COLLECTION.filter((c) => c.discovered).length;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #0A1F3D 0%, #050E22 60%, #04020C 100%)',
        zIndex: 1000,
        overflow: 'auto',
      }}
    >
      <div style={{ padding: '60px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <button onClick={onClose} className="hud-text">← back</button>
          <div className="hud-text">{discovered} / {COLLECTION.length} discovered</div>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, color: '#D6E4F0', letterSpacing: '-0.015em', margin: 0 }}>
          심해 도감
        </h1>
        <div className="hud-text" style={{ marginTop: 4 }}>deep sea collection</div>

        {/* group by zone */}
        {ZONES.map((z) => {
          const items = COLLECTION.filter((c) => c.zone === z.name);
          if (items.length === 0) return null;
          return (
            <div key={z.name} style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: z.accent, boxShadow: `0 0 8px ${z.accent}` }} />
                <div className="hud-text" style={{ color: z.accent, fontSize: 11 }}>{z.name} · 0–{z.maxDepth.toLocaleString()}m</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {items.map((c) => (
                  <CollectionSlot key={c.id} c={c} onPick={() => c.discovered && onPickEntry(c)} />
                ))}
              </div>
            </div>
          );
        })}

        <div style={{ height: 60 }} />
      </div>
    </div>
  );
}

function CollectionSlot({ c, onPick }) {
  return (
    <button
      onClick={onPick}
      className="glass"
      style={{
        padding: 12,
        background: c.discovered ? 'rgba(8,24,40,0.5)' : 'rgba(8,24,40,0.3)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        minHeight: 120,
        cursor: c.discovered ? 'pointer' : 'default',
        opacity: c.discovered ? 1 : 0.85,
      }}
    >
      <div style={{ height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: c.discovered ? `drop-shadow(0 0 10px ${c.glow})` : 'none' }}>
        {c.discovered ? (
          <img src={c.src} style={{ height: c.src.includes('jelly') ? 56 : 40 }} />
        ) : (
          <img src="../../assets/creatures/silhouette-unknown.svg" style={{ height: 36, opacity: 0.7 }} />
        )}
      </div>
      <div style={{ fontSize: 13, color: c.discovered ? '#D6E4F0' : '#4A4660' }}>
        {c.discovered ? c.name : 'undiscovered'}
      </div>
      <div className="hud-text" style={{ fontSize: 10, color: c.discovered ? '#7E94B0' : '#4A4660' }}>
        {c.discovered ? `${c.depth}m` : `~${c.depth}m`}
      </div>
    </button>
  );
}

window.COLLECTION = COLLECTION;
window.CollectionScreen = CollectionScreen;
