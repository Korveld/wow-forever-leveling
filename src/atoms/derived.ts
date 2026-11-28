import { atom } from 'jotai'
import { DAYS, PLAN_META } from '../data.ts'
import type { Day } from '../types.ts'
import { dayStatusAtom, levelAtom } from './plan.ts'

export const doneCountAtom = atom((get) => {
  const dayStatus = get(dayStatusAtom)
  return DAYS.filter((d) => dayStatus[d.id] === 'done').length
})

/** Текущая цель: день «В работе», иначе первый незакрытый */
export const activeDayAtom = atom<Day | null>((get) => {
  const dayStatus = get(dayStatusAtom)
  return DAYS.find((d) => dayStatus[d.id] === 'active') ?? DAYS.find((d) => dayStatus[d.id] !== 'done') ?? null
})

/** День, в диапазон уровней которого попадает текущий уровень («вы здесь») */
export const levelDayIdAtom = atom<number | null>((get) => {
  const level = get(levelAtom)
  const day = DAYS.find((d) => level >= d.from && level < d.to)
  if (day) return day.id
  return level >= PLAN_META.targetLevel ? (DAYS.at(-1)?.id ?? null) : null
})

export const levelPercentAtom = atom((get) => {
  const { startLevel, targetLevel } = PLAN_META
  const pct = ((get(levelAtom) - startLevel) / (targetLevel - startLevel)) * 100
  return Math.min(100, Math.max(0, pct))
})
