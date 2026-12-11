/**
 * Multi-profile persistent store using localStorage.
 */

export type RegionStatus = 'locked' | 'unlocked' | 'in-progress' | 'completed'

export interface CharData {
  name: string
  gender: 'male' | 'female'
}

export interface Profile {
  id: string           // unique slug, e.g. "ismael-warrior"
  char: CharData
  regionStatus: Record<string, RegionStatus>
  xp: number
  createdAt: number
  lastPlayedAt: number
}

const PROFILES_KEY    = 'ai-ascension:profiles'
const ACTIVE_KEY      = 'ai-ascension:activeProfileId'

const DEFAULT_REGION_STATUS: Record<string, RegionStatus> = {
  village:     'unlocked',
  fortress:    'locked',
  tower:       'locked',
  battlefield: 'locked',
  sanctuary:   'locked',
  city:        'locked',
}

// ── Profile list ──────────────────────────────────────────────────────────────

export function getAllProfiles(): Profile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Profile[]
  } catch {
    return []
  }
}

function saveAllProfiles(profiles: Profile[]): void {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
}

export function createProfile(char: CharData): Profile {
  const id = `${char.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`
  const profile: Profile = {
    id,
    char,
    regionStatus: { ...DEFAULT_REGION_STATUS },
    xp: 0,
    createdAt: Date.now(),
    lastPlayedAt: Date.now(),
  }
  const all = getAllProfiles()
  all.push(profile)
  saveAllProfiles(all)
  return profile
}

export function deleteProfile(id: string): void {
  const all = getAllProfiles().filter(p => p.id !== id)
  saveAllProfiles(all)
  if (getActiveProfileId() === id) clearActiveProfile()
}

// ── Active profile ────────────────────────────────────────────────────────────

export function getActiveProfileId(): string | null {
  return localStorage.getItem(ACTIVE_KEY)
}

export function setActiveProfile(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id)
  touchProfile(id)
}

export function clearActiveProfile(): void {
  localStorage.removeItem(ACTIVE_KEY)
}

export function getActiveProfile(): Profile | null {
  const id = getActiveProfileId()
  if (!id) return null
  return getAllProfiles().find(p => p.id === id) ?? null
}

function touchProfile(id: string): void {
  const all = getAllProfiles()
  const p = all.find(p => p.id === id)
  if (p) {
    p.lastPlayedAt = Date.now()
    saveAllProfiles(all)
  }
}

function updateProfile(id: string, updater: (p: Profile) => void): void {
  const all = getAllProfiles()
  const p = all.find(p => p.id === id)
  if (p) {
    updater(p)
    p.lastPlayedAt = Date.now()
    saveAllProfiles(all)
  }
}

// ── Per-profile helpers ───────────────────────────────────────────────────────

export function getRegionStatus(regionId: string): RegionStatus {
  return getActiveProfile()?.regionStatus[regionId] ?? 'locked'
}

export function setRegionStatus(regionId: string, status: RegionStatus): void {
  const id = getActiveProfileId()
  if (!id) return
  updateProfile(id, p => { p.regionStatus[regionId] = status })
}

export function addXP(amount: number): void {
  const id = getActiveProfileId()
  if (!id) return
  updateProfile(id, p => { p.xp += amount })
}

export function getXP(): number {
  return getActiveProfile()?.xp ?? 0
}
