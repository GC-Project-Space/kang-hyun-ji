import { useState, useEffect } from 'react'

interface Props {
  hatchesAt: string
}

function formatRemaining(ms: number): string {
  if (ms <= 0) return '부화 가능'
  const totalSeconds = Math.floor(ms / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const parts: string[] = []
  if (h > 0) parts.push(`${h}h`)
  if (m > 0 || h > 0) parts.push(`${m}m`)
  parts.push(`${s}s`)
  return parts.join(' ')
}

export default function HatchCountdown({ hatchesAt }: Props) {
  const [remaining, setRemaining] = useState(() => new Date(hatchesAt).getTime() - Date.now())

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(new Date(hatchesAt).getTime() - Date.now())
    }, 1000)
    return () => clearInterval(id)
  }, [hatchesAt])

  return (
    <div className="font-num font-tabular" style={{ fontSize: 28, color: remaining <= 0 ? '#5BC0FF' : '#D6E4F0' }}>
      {formatRemaining(remaining)}
    </div>
  )
}
