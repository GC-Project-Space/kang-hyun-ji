import type { Creature } from '../types'

export const COLLECTION: Creature[] = [
  { id: '1',  name: '광어',      latin: 'flounder',        depth: 60,   zone: 'sunlight', discovered: true,  src: '/assets/creatures/fish-generic.svg', glow: 'rgba(91,192,255,0.4)' },
  { id: '2',  name: '돌고래',    latin: 'dolphin',         depth: 120,  zone: 'sunlight', discovered: true,  src: '/assets/creatures/fish-generic.svg', glow: 'rgba(255,233,168,0.4)' },
  { id: '3',  name: '거북이',    latin: 'sea turtle',      depth: 180,  zone: 'sunlight', discovered: false },
  { id: '4',  name: '해파리',    latin: 'jellyfish',       depth: 820,  zone: 'twilight', discovered: true,  src: '/assets/creatures/jellyfish.svg',    glow: 'rgba(255,123,182,0.5)' },
  { id: '5',  name: '오징어',    latin: 'humboldt squid',  depth: 940,  zone: 'twilight', discovered: false },
  { id: '6',  name: '램프어',    latin: 'lanternfish',     depth: 1900, zone: 'midnight', discovered: false },
  { id: '7',  name: '초롱아귀',  latin: 'anglerfish',      depth: 3200, zone: 'midnight', discovered: false },
  { id: '8',  name: '대왕오징어',latin: 'colossal squid',  depth: 4800, zone: 'abyss',   discovered: false },
  { id: '9',  name: '블롭피쉬',  latin: 'blobfish',        depth: 5400, zone: 'abyss',   discovered: false },
  { id: '10', name: '???',       latin: 'legendary whale', depth: 7200, zone: 'trench',  discovered: false, rare: true },
]
