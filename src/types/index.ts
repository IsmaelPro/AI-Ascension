export type RegionStatus = 'locked' | 'unlocked' | 'in-progress' | 'completed'

export interface Region {
  id: string
  translationKey: string
  icon: string
  status: RegionStatus
  xpReward: number
  missionCount: number
  order: number
  requiredRegions: string[]
  color: string
  position: { x: number; y: number }
}

export interface PlayerProgress {
  level: number
  totalXP: number
  completedMissions: string[]
  completedRegions: string[]
  currentRegion: string | null
}

export interface Mission {
  id: string
  regionId: string
  translationKey: string
  xpReward: number
  order: number
  type: 'reading' | 'challenge' | 'quiz' | 'practice'
  completed: boolean
}
