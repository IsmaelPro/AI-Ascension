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
    position: { x: 20, y: 56 },   // pergaminho na floresta — centro esquerda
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
    position: { x: 27, y: 33 },   // pergaminho nas montanhas geladas — topo esquerda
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
    position: { x: 65, y: 27 },   // pergaminho no deserto — topo direita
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
    position: { x: 67, y: 49 },   // pergaminho no vulcão — centro direita
  },
  {
    id: 'sanctuary',
    translationKey: 'map.regions.sanctuary',
    icon: '🌌',
    status: 'locked',
    xpReward: 1200,
    missionCount: 10,
    order: 5,
    requiredRegions: ['city'],
    color: 'mystic',
    position: { x: 37, y: 74 },   // pergaminho no cosmos — baixo centro-esquerda
  },
  {
    id: 'city',
    translationKey: 'map.regions.city',
    icon: '🌆',
    status: 'locked',
    xpReward: 1000,
    missionCount: 12,
    order: 6,
    requiredRegions: ['battlefield'],
    color: 'mystic',
    position: { x: 71, y: 73 },   // pergaminho na cidade — baixo direita
  },
]
