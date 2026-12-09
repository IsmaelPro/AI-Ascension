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
    // floresta com casas e árvores grandes — centro esquerda
    position: { x: 20, y: 60 },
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
    // castelo nas montanhas geladas com aurora — topo esquerda
    position: { x: 18, y: 30 },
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
    // deserto com pirâmides e oásis — topo direita
    position: { x: 68, y: 20 },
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
    // vulcão em erupção — centro direita
    position: { x: 73, y: 44 },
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
    // cosmos com observatório e planeta — baixo esquerda
    position: { x: 28, y: 80 },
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
    // cidade futurista neon — baixo direita
    position: { x: 73, y: 72 },
  },
]
