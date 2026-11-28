import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { BUFFS, DAYS, DAY_STATUSES, PLAN_META } from '../data.ts'
import type { BuffStatusId, Day, DayStatus } from '../types.ts'

export interface PlanData {
  level: number
  dayStatus: Record<number, DayStatus>
  tasksDone: Record<string, boolean>
  notes: Record<number, string>
  buffStatus: Record<string, BuffStatusId>
  tentUsedAt: number | null
}

interface PlanActions {
  setLevel: (value: number) => void
  stepLevel: (delta: number) => void
  cycleDayStatus: (dayId: number) => void
  completeDay: (day: Day) => void
  toggleTask: (key: string) => void
  setNote: (dayId: number, text: string) => void
  setBuffStatus: (buffId: string, status: BuffStatusId) => void
  placeTent: () => void
  resetTent: () => void
  reset: () => void
  importData: (data: Partial<PlanData>) => void
}

export type PlanState = PlanData & PlanActions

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

const clampLevel = (n: number) =>
  Math.min(PLAN_META.targetLevel, Math.max(1, Math.round(n * 2) / 2))

const STORAGE_KEY = 'wowf-paladin-plan-v1'

// Первая версия приложения хранила состояние «как есть», без обёртки zustand
// ({ state, version }). Подхватываем такой формат, чтобы не потерять прогресс.
const storage: StateStorage = {
  getItem: (name) => {
    const raw = localStorage.getItem(name)
    if (!raw) return null
    try {
      const parsed: unknown = JSON.parse(raw)
      if (parsed && typeof parsed === 'object' && !('state' in parsed)) {
        return JSON.stringify({ state: parsed, version: 0 })
      }
    } catch {
      return null
    }
    return raw
  },
  setItem: (name, value) => localStorage.setItem(name, value),
  removeItem: (name) => localStorage.removeItem(name),
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set) => ({
      ...initialPlanData,

      setLevel: (value) => {
        if (Number.isNaN(value)) return
        set({ level: clampLevel(value) })
      },

      stepLevel: (delta) => set((s) => ({ level: clampLevel(s.level + delta) })),

      cycleDayStatus: (dayId) =>
        set((s) => {
          const current = s.dayStatus[dayId] ?? 'planned'
          const next = DAY_STATUSES[(DAY_STATUSES.indexOf(current) + 1) % DAY_STATUSES.length] ?? 'planned'
          return { dayStatus: { ...s.dayStatus, [dayId]: next } }
        }),

      // Закрыть день: отметить все задачи, сделать активным следующий день, поднять уровень
      completeDay: (day) =>
        set((s) => {
          const dayStatus = { ...s.dayStatus, [day.id]: 'done' as const }
          const hasActive = DAYS.some((d) => dayStatus[d.id] === 'active')
          const next = DAYS.find((d) => d.id > day.id && dayStatus[d.id] === 'planned')
          if (next && !hasActive) dayStatus[next.id] = 'active'

          const tasksDone = { ...s.tasksDone }
          day.tasks.forEach((_, i) => (tasksDone[taskKey(day.id, i)] = true))

          return { dayStatus, tasksDone, level: Math.max(s.level, day.to) }
        }),

      toggleTask: (key) => set((s) => ({ tasksDone: { ...s.tasksDone, [key]: !s.tasksDone[key] } })),

      setNote: (dayId, text) => set((s) => ({ notes: { ...s.notes, [dayId]: text } })),

      setBuffStatus: (buffId, status) => set((s) => ({ buffStatus: { ...s.buffStatus, [buffId]: status } })),

      placeTent: () => set({ tentUsedAt: Date.now() }),

      resetTent: () => set({ tentUsedAt: null }),

      reset: () => set(initialPlanData),

      importData: (data) => set({ ...initialPlanData, ...data }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => storage),
      partialize: ({ level, dayStatus, tasksDone, notes, buffStatus, tentUsedAt }): PlanData => ({
        level,
        dayStatus,
        tasksDone,
        notes,
        buffStatus,
        tentUsedAt,
      }),
      // v0 → v1: формат данных не менялся, только обёртка
      migrate: (persisted) => ({ ...initialPlanData, ...(persisted as Partial<PlanData>) }),
    },
  ),
)

/** Только данные, без экшенов — для экспорта */
export const getPlanData = (): PlanData => {
  const { level, dayStatus, tasksDone, notes, buffStatus, tentUsedAt } = usePlanStore.getState()
  return { level, dayStatus, tasksDone, notes, buffStatus, tentUsedAt }
}
