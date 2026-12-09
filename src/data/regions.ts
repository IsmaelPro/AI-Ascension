import type { Region } from '@/types'

export const regions: Region[] = [
  {
    id: 'village',
    translationKey: 'map.regions.village',
    icon: '🏰',
    status: 'unlocked',
    xpReward: 500,
    missionCount: 8,
    order: 1,
    requiredRegions: [],
    color: 'forest',
    position: { x: 16, y: 68 },   // floresta — canto inferior esquerdo
  },
  {
    id: 'fortress',
    translationKey: 'map.regions.fortress',
    icon: '🏔️',
    status: 'locked',
    xpReward: 800,
    missionCount: 10,
    order: 2,
    requiredRegions: ['village'],
    color: 'mystic',
    position: { x: 37, y: 32 },   // montanhas geladas — topo centro-esquerda
  },
  {
    id: 'tower',
    translationKey: 'map.regions.tower',
    icon: '🏜️',
    status: 'locked',
    xpReward: 700,
    missionCount: 9,
    order: 3,
    requiredRegions: ['fortress'],
    color: 'parchment',
    position: { x: 62, y: 28 },   // deserto — topo centro-direita
  },
  {
    id: 'battlefield',
    translationKey: 'map.regions.battlefield',
    icon: '🌋',
    status: 'locked',
    xpReward: 900,
    missionCount: 11,
    order: 4,
    requiredRegions: ['tower'],
    color: 'parchment',
    position: { x: 77, y: 58 },   // vulcão — centro direita
  },
  {
    id: 'city',
    translationKey: 'map.regions.city',
    icon: '🌆',
    status: 'locked',
    xpReward: 1000,
    missionCount: 12,
    order: 5,
    requiredRegions: ['battlefield'],
    color: 'mystic',
    position: { x: 61, y: 75 },   // cidade futurista — baixo centro
  },
  {
    id: 'sanctuary',
    translationKey: 'map.regions.sanctuary',
    icon: '🌌',
    status: 'locked',
    xpReward: 1200,
    missionCount: 10,
    order: 6,
    requiredRegions: ['city'],
    color: 'mystic',
    position: { x: 39, y: 75 },   // cosmos — baixo centro-esquerda
  },
]
