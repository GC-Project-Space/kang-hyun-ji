import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function AppShell({ children }: Props) {
  return (
    <div
      className="flex-1 overflow-hidden min-h-0"
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 320px',
      }}
    >
      {children}
    </div>
  )
}
