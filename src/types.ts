export type DayStatus = 'planned' | 'active' | 'done'

export type BuffStatusId = 'ready' | 'prepared' | 'watch' | 'strict' | 'missing'

export type Tone = 'green' | 'gold' | 'sand' | 'muted' | 'red'

export type Priority = 'Критический' | 'Высокий' | 'Средний'

export type ThemeMode = 'system' | 'light' | 'dark'

export type Tab = 'plan' | 'buffs'

export interface PlanMeta {
  title: string
  server: string
  subtitle: string
  startLevel: number
  targetLevel: number
  defaultCurrentLevel: number
  xpStack: string
  goal: string
  totalTime: string
  questHubs: number
  dungeons: number
}

export interface Day {
  id: number
  status: DayStatus
  from: number
  to: number
  zones: string
  dungeon: string
  noDungeon?: boolean
  tasks: string[]
  time: string
}

export interface BuffStatus {
  id: BuffStatusId
  label: string
  tone: Tone
}

export interface Buff {
  id: string
  category: string
  item: string
  effect: string
  howTo: string
  status: BuffStatusId
}

export interface Rule {
  id: number
  aspect: string
  rule: string
  why: string
  priority: Priority
}
