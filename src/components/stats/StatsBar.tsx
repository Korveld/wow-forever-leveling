import { LevelStat } from './LevelStat.tsx'
import { DaysProgressStat } from './DaysProgressStat.tsx'
import { ActiveGoalStat } from './ActiveGoalStat.tsx'
import { TentTimer } from './TentTimer.tsx'

export function StatsBar() {
  return (
    <section className="stats">
      <LevelStat />
      <DaysProgressStat />
      <ActiveGoalStat />
      <TentTimer />
    </section>
  )
}
