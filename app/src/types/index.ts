export type ZoneName = 'sunlight' | 'twilight' | 'midnight' | 'abyss' | 'trench'

export interface Zone {
  name: ZoneName
  maxDepth: number
  bgNear: string
  bgDeep: string
  accent: string
  fg1: string
  fg2: string
}

export interface Creature {
  id: string
  name: string
  latin: string
  depth: number
  zone: ZoneName
  discovered: boolean
  src?: string
  glow?: string
  rare?: boolean
}

export type WorldObjectKind = 'fish' | 'jelly' | 'angler' | 'egg'

export interface WorldObject {
  kind: WorldObjectKind
  x: number
  depth: number
  src?: string
  glow?: string
  label?: string
  diaryId?: number
  hatchesAt?: string
}

export interface RecentEntry {
  id: string
  name: string
  src: string
  glow: string
  depth: number
  daysAgo: number
  diary: string
  title: string
  content: string
  date: string
  mood: string
}
