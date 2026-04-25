interface Props {
  discovered: number
  total: number
}

export default function DiscoveredMeter({ discovered, total }: Props) {
  const pct = total > 0 ? (discovered / total) * 100 : 0

  return (
    <div
      className="flex items-center gap-2.5 px-3 py-2.5 rounded-dsd-md mb-[18px]"
      style={{
        background: 'rgba(8,24,40,0.5)',
        border: '1.5px solid #000000',
        boxShadow: '2px 2px 0 #000000',
      }}
    >
      <div className="flex-1">
        <div className="text-hud text-neutral-haze mb-0.5">discovered</div>
        <div className="font-num font-tabular font-medium text-biolum-cyan" style={{ fontSize: 20 }}>
          {discovered} / {total}
        </div>
      </div>
      <div
        className="relative h-1.5"
        style={{ width: 60, background: 'rgba(120,220,255,0.12)', border: '1.5px solid #000000' }}
      >
        <div
          className="absolute left-0 top-0 h-full"
          style={{ width: `${pct}%`, background: '#5BC0FF' }}
        />
      </div>
    </div>
  )
}
