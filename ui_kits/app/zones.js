// Depth zone helpers — interpolates background + accent based on current depth.
const ZONES = [
  { name: 'sunlight', maxDepth: 200,    bgNear: '#6EC3E8', bgDeep: '#2E7BA8', accent: '#FFE9A8', fg1: '#F2EAD3', fg2: '#DDE9F2' },
  { name: 'twilight', maxDepth: 1000,   bgNear: '#1F5B82', bgDeep: '#0F3354', accent: '#6FE0D9', fg1: '#E4EEF7', fg2: '#A9C0D6' },
  { name: 'midnight', maxDepth: 4000,   bgNear: '#0A1F3D', bgDeep: '#050E22', accent: '#5BC0FF', fg1: '#D6E4F0', fg2: '#7E94B0' },
  { name: 'abyss',    maxDepth: 6000,   bgNear: '#0A0418', bgDeep: '#04020C', accent: '#B27DFF', fg1: '#C8C4E0', fg2: '#6B6585' },
  { name: 'trench',   maxDepth: 10000,  bgNear: '#020108', bgDeep: '#000000', accent: '#FF9F4D', fg1: '#E8E5F5', fg2: '#4A4660' },
];

function zoneForDepth(d) {
  for (const z of ZONES) if (d <= z.maxDepth) return z;
  return ZONES[ZONES.length - 1];
}

function formatDepth(d) {
  return Math.round(d).toLocaleString('en-US');
}

window.ZONES = ZONES;
window.zoneForDepth = zoneForDepth;
window.formatDepth = formatDepth;
