import { ZONES } from '../data/zones'
import type { Zone } from '../types'

export function zoneForDepth(d: number): Zone {
  for (const z of ZONES) {
    if (d <= z.maxDepth) return z
  }
  return ZONES[ZONES.length - 1]
}

export function formatDepth(d: number): string {
  return Math.round(d).toLocaleString('en-US')
}

export function applyZoneVars(zone: Zone): void {
  const root = document.documentElement
  root.style.setProperty('--current-accent',   zone.accent)
  root.style.setProperty('--current-bg-near',  zone.bgNear)
  root.style.setProperty('--current-bg-deep',  zone.bgDeep)
  root.style.setProperty('--current-fg-1',     zone.fg1)
  root.style.setProperty('--current-fg-2',     zone.fg2)
}
