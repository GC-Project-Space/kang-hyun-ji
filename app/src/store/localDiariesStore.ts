import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { RecentEntry } from '../types'

interface LocalDiariesState {
  entries: RecentEntry[]
  add: (entry: RecentEntry) => void
}

export const useLocalDiariesStore = create<LocalDiariesState>()(
  persist(
    (set) => ({
      entries: [],
      add: (entry) => set((s) => ({ entries: [entry, ...s.entries] })),
    }),
    { name: 'dsd:local_diaries' }
  )
)
