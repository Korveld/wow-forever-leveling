import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import { BUFFS, DAYS, DAY_STATUSES, PLAN_META } from '../data.ts'
import type { BuffStatusId, Day, DayStatus } from '../types.ts'
import { localJsonStorage } from './storage.ts'

/* ───────────────────────── Состояние ───────────────────────── */

export interface PlanData {
  level: number
  dayStatus: Record<number, DayStatus>
  tasksDone: Record<string, boolean>
  notes: Record<number, string>
  buffStatus: Record<string, BuffStatusId>
  tentUsedAt: number | null
}

export const taskKey = (dayId: number, index: number) => `${dayId}-${index}`

export const initialPlanData: PlanData = {
  level: PLAN_META.defaultCurrentLevel,
  dayStatus: Object.fromEntries(DAYS.map((d) => [d.id, d.status])),
  tasksDone: Object.fromEntries(
    DAYS.filter((d) => d.status === 'done').flatMap((d) => d.tasks.map((_, i) => [taskKey(d.id, i), true])),
  ),
  notes: {},
  buffStatus: Object.fromEntries(BUFFS.map((b) => [b.id, b.status])),
  tentUsedAt: null,
}

/** Весь прогресс одним объектом, хранится в localStorage */
export const planAtom = atomWithStorage<PlanData>(
  'wowf-paladin-plan-v1',
  initialPlanData,
  localJsonStorage<PlanData>(),
  { getOnInit: true },
)

/* ───────────── Срезы (перерисовка только при изменении своей части) ───────────── */

export const levelAtom = atom((get) => get(planAtom).level)
export const dayStatusAtom = atom((get) => get(planAtom).dayStatus)
export const tasksDoneAtom = atom((get) => get(planAtom).tasksDone)
export const notesAtom = atom((get) => get(planAtom).notes)
export const buffStatusAtom = atom((get) => get(planAtom).buffStatus)
export const tentUsedAtAtom = atom((get) => get(planAtom).tentUsedAt)

/* ───────────────────────── Действия ───────────────────────── */

const clampLevel = (n: number) => Math.min(PLAN_META.targetLevel, Math.max(1, Math.round(n * 2) / 2))

export const setLevelAtom = atom(null, (_get, set, value: number) => {
  if (Number.isNaN(value)) return
  set(planAtom, (s) => ({ ...s, level: clampLevel(value) }))
})

export const stepLevelAtom = atom(null, (_get, set, delta: number) => {
  set(planAtom, (s) => ({ ...s, level: clampLevel(s.level + delta) }))
})

export const cycleDayStatusAtom = atom(null, (_get, set, dayId: number) => {
  set(planAtom, (s) => {
    const current = s.dayStatus[dayId] ?? 'planned'
    const next = DAY_STATUSES[(DAY_STATUSES.indexOf(current) + 1) % DAY_STATUSES.length] ?? 'planned'
    return { ...s, dayStatus: { ...s.dayStatus, [dayId]: next } }
  })
})

/** Закрыть день: отметить все задачи, сделать активным следующий день, поднять уровень */
export const completeDayAtom = atom(null, (_get, set, day: Day) => {
  set(planAtom, (s) => {
    const dayStatus = { ...s.dayStatus, [day.id]: 'done' as const }
    const hasActive = DAYS.some((d) => dayStatus[d.id] === 'active')
    const next = DAYS.find((d) => d.id > day.id && dayStatus[d.id] === 'planned')
    if (next && !hasActive) dayStatus[next.id] = 'active'

    const tasksDone = { ...s.tasksDone }
    day.tasks.forEach((_, i) => (tasksDone[taskKey(day.id, i)] = true))

    return { ...s, dayStatus, tasksDone, level: Math.max(s.level, day.to) }
  })
})

export const toggleTaskAtom = atom(null, (_get, set, key: string) => {
  set(planAtom, (s) => ({ ...s, tasksDone: { ...s.tasksDone, [key]: !s.tasksDone[key] } }))
})

export const setNoteAtom = atom(null, (_get, set, dayId: number, text: string) => {
  set(planAtom, (s) => ({ ...s, notes: { ...s.notes, [dayId]: text } }))
})

export const setBuffStatusAtom = atom(null, (_get, set, buffId: string, status: BuffStatusId) => {
  set(planAtom, (s) => ({ ...s, buffStatus: { ...s.buffStatus, [buffId]: status } }))
})

export const placeTentAtom = atom(null, (_get, set) => {
  set(planAtom, (s) => ({ ...s, tentUsedAt: Date.now() }))
})

export const resetTentAtom = atom(null, (_get, set) => {
  set(planAtom, (s) => ({ ...s, tentUsedAt: null }))
})

export const resetPlanAtom = atom(null, (_get, set) => {
  set(planAtom, initialPlanData)
})

export const importPlanAtom = atom(null, (_get, set, data: Partial<PlanData>) => {
  set(planAtom, { ...initialPlanData, ...data })
})
