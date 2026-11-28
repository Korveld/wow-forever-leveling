import { DAYS, PLAN_META } from '../data.ts'
import type { PlanData } from '../store/usePlanStore.ts'
import type { Day } from '../types.ts'

export const selectDoneCount = (s: PlanData) => DAYS.filter((d) => s.dayStatus[d.id] === 'done').length

/** Текущая цель: день «В работе», иначе первый незакрытый */
export const selectActiveDay = (s: PlanData): Day | null =>
  DAYS.find((d) => s.dayStatus[d.id] === 'active') ?? DAYS.find((d) => s.dayStatus[d.id] !== 'done') ?? null

/** День, в диапазон уровней которого попадает текущий уровень («вы здесь») */
export const selectLevelDayId = (s: PlanData): number | null => {
  const day = DAYS.find((d) => s.level >= d.from && s.level < d.to)
  if (day) return day.id
  return s.level >= PLAN_META.targetLevel ? (DAYS.at(-1)?.id ?? null) : null
}

export const selectLevelPercent = (s: PlanData) => {
  const { startLevel, targetLevel } = PLAN_META
  const pct = ((s.level - startLevel) / (targetLevel - startLevel)) * 100
  return Math.min(100, Math.max(0, pct))
}
