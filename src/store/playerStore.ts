/**
 * Simple persistent store using localStorage.
 * No external state library — keeps the bundle small.
 */

export interface CharData {
  name: string
  gender: 'male' | 'female'
}

export type RegionStatus = 'locked' | 'unlocked' | 'in-progress' | 'completed'

export interface PlayerStore {
  char: CharData | null
  regionStatus: Record<string, RegionStatus>
  xp: number
}

const KEY = 'ai-ascension-player'

const defaults: PlayerStore = {
  char: null,
  regionStatus: {
    village:     'unlocked',
    fortress:    'locked',
    tower:       'locked',
    battlefield: 'locked',
    sanctuary:   'locked',
    city:        'locked',
  },
  xp: 0,
}

export function loadStore(): PlayerStore {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...defaults, regionStatus: { ...defaults.regionStatus } }
    return JSON.parse(raw) as PlayerStore
  } catch {
    return { ...defaults, regionStatus: { ...defaults.regionStatus } }
  }
}

export function saveStore(store: PlayerStore): void {
  localStorage.setItem(KEY, JSON.stringify(store))
}

export function getChar(): CharData | null {
  return loadStore().char
}

export function saveChar(char: CharData): void {
  const store = loadStore()
  store.char = char
  saveStore(store)
}

export function getRegionStatus(regionId: string): RegionStatus {
  return loadStore().regionStatus[regionId] ?? 'locked'
}

export function setRegionStatus(regionId: string, status: RegionStatus): void {
  const store = loadStore()
  store.regionStatus[regionId] = status
  saveStore(store)
}

export function addXP(amount: number): void {
  const store = loadStore()
  store.xp += amount
  saveStore(store)
}

export function getXP(): number {
  return loadStore().xp
}
