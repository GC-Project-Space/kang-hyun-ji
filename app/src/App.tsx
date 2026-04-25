import { useState, useEffect } from 'react'
import { zoneForDepth, applyZoneVars } from './lib/depth'
import { buildWorldObjects } from './lib/worldObjects'
import type { RecentEntry } from './types'
import { RECENT as MOCK_RECENT, OBJECTS as MOCK_OBJECTS } from './data/mocks'
import AppShell from './components/layout/AppShell'
import Header from './components/layout/Header'
import OceanPanel from './components/ocean/OceanPanel'
import DiaryPanel from './components/diary/DiaryPanel'
import DiaryDetailModal from './components/diary/DiaryDetailModal'
import EggDetailModal from './components/ocean/EggDetailModal'
import CollectionSidebar from './components/sidebar/CollectionSidebar'
import AchievementsModal from './components/achievements/AchievementsModal'
import ClickSpark from './components/ClickSpark'
import { useLocalDiariesStore } from './store/localDiariesStore'
import { useMe } from './api/hooks/useMe'
import { useUpdateMyDepth } from './api/hooks/useUpdateMyDepth'
import { useDiaries } from './api/hooks/useDiaries'
import { useCreatures } from './api/hooks/useCreatures'
import { diaryToRecentEntry } from './api/adapters/diary'

type ViewName = 'ocean' | 'collection' | 'achievements' | 'about'

export default function App() {
  const { data: me } = useMe()
  const { setDepth: syncDepth } = useUpdateMyDepth()
  const { data: diaries = [] } = useDiaries()
  const { data: catalog = [] } = useCreatures()
  const localDiaries = useLocalDiariesStore((s) => s.entries)

  const [depth, setDepthLocal] = useState(100)
  const [view, setView] = useState<ViewName>('ocean')
  const [selected, setSelected] = useState<RecentEntry | null>(null)
  const [selectedEggId, setSelectedEggId] = useState<number | null>(null)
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

  const apiDiaries = diaries.map(diaryToRecentEntry)
  const apiIds = new Set(apiDiaries.map((e) => e.id))
  const pendingLocal = localDiaries.filter((e) => !apiIds.has(e.id))
  const merged = [...pendingLocal, ...apiDiaries]
  const recent = merged.length > 0 ? merged : MOCK_RECENT.slice(0, 15)
  const visibleObjects = catalog.length > 0 ? buildWorldObjects(catalog, diaries) : MOCK_OBJECTS

  return (
    <ClickSpark sparkColor={zone.accent} sparkRadius={20} sparkCount={10} sparkSize={12}>
      <div className="flex flex-col h-screen overflow-hidden">
        <Header
          depth={depth}
          zone={zone}
          view={view}
          onViewChange={(v) => {
            if (v === 'achievements' || v === 'about') {
              setView(v)
            } else {
              setView(v)
            }
          }}
          me={me}
        />
        <AppShell>
          {view === 'collection' ? (
            <CollectionSidebar onPick={() => {}} />
          ) : (
            <OceanPanel
              depth={depth}
              setDepth={setDepth}
              zone={zone}
              objects={visibleObjects}
              onPickEntry={(o) => {
                const entry = recent.find((e) => e.id === o.label || e.name === o.label)
                if (entry) setSelected(entry)
              }}
              onPickEgg={(diaryId) => setSelectedEggId(diaryId)}
            />
          )}
          <DiaryPanel
            depth={depth}
            zone={zone}
            recent={recent}
            onSelectEntry={setSelected}
          />
        </AppShell>
      </div>

      <DiaryDetailModal entry={selected} onClose={() => setSelected(null)} />
      {selectedEggId !== null && (
        <EggDetailModal diaryId={selectedEggId} onClose={() => setSelectedEggId(null)} />
      )}
      {view === 'achievements' && (
        <AchievementsModal onClose={() => setView('ocean')} />
      )}
    </ClickSpark>
  )
}
