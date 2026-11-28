import type { Day } from '../types.ts'

export const fmtLevel = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

/** «Танарис (Прибамбасск, …)» + «Зул'Фаррак (44–48)» → «Танарис & Зул'Фаррак (44–46)» */
export function shortGoal(day: Day): string {
  const zone = (day.zones.split(/[(—]/)[0] ?? day.zones).trim().replace(/\s*\+\s*$/, '')
  const dungeon = day.noDungeon ? 'квестинг' : day.dungeon.replace(/\s*\(\d.*\)\s*$/, '')
  return `${zone} & ${dungeon} (${fmtLevel(day.from)}–${fmtLevel(day.to)})`
}

export const formatCountdown = (ms: number) => {
  const mm = String(Math.floor(ms / 60000)).padStart(2, '0')
  const ss = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')
  return `${mm}:${ss}`
}
