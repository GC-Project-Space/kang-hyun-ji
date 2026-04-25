import { useState, useEffect } from 'react'
import { zoneForDepth, applyZoneVars } from './lib/depth'
import { buildWorldObjects } from './lib/worldObjects'
import type { RecentEntry } from './types'
import AppShell from './components/layout/AppShell'
import OceanPanel from './components/ocean/OceanPanel'
import DiaryPanel from './components/diary/DiaryPanel'
import DiaryDetailModal from './components/diary/DiaryDetailModal'
import ClickSpark from './components/ClickSpark'
import { useMe } from './api/hooks/useMe'
import { useUpdateMyDepth } from './api/hooks/useUpdateMyDepth'
import { useDiaries } from './api/hooks/useDiaries'
import { useCreatures } from './api/hooks/useCreatures'
import { diaryToRecentEntry } from './api/adapters/diary'

export default function App() {
  const { data: me } = useMe()
  const { setDepth: syncDepth } = useUpdateMyDepth()
  const { data: diaries = [] } = useDiaries()
  const { data: catalog = [] } = useCreatures()

  const [depth, setDepthLocal] = useState(100)
  const [selected, setSelected] = useState<RecentEntry | null>(null)
  const zone = zoneForDepth(depth)

  useEffect(() => {
    if (me?.current_depth !== undefined) {
      setDepthLocal(me.current_depth)
    }
  }, [me?.current_depth])

  useEffect(() => {
    applyZoneVars(zone)
  }, [zone])

  const setDepth = (d: number) => {
    setDepthLocal(d)
    syncDepth(d)
  }

  const recent = diaries.map(diaryToRecentEntry)
  const visibleObjects = buildWorldObjects(catalog, diaries)

  return (
    <ClickSpark sparkColor={zone.accent} sparkRadius={20} sparkCount={10} sparkSize={12}>
      <AppShell>
        <OceanPanel
          depth={depth}
          setDepth={setDepth}
          zone={zone}
          objects={visibleObjects}
          onPickEntry={(o) => {
            const entry = recent.find((e) => e.id === o.label || e.name === o.label)
            if (entry) setSelected(entry)
          }}
        />
        <DiaryPanel
          depth={depth}
          zone={zone}
          recent={recent}
          onSelectEntry={setSelected}
        />
      </AppShell>
      <DiaryDetailModal entry={selected} onClose={() => setSelected(null)} />
    </ClickSpark>
  )
}
