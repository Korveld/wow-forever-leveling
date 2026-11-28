import { shortGoal } from '../../lib/format.ts'
import { goToDay } from '../../lib/navigation.ts'
import { selectActiveDay } from '../../lib/selectors.ts'
import { usePlanStore } from '../../store/usePlanStore.ts'
import { StatCard } from './StatCard.tsx'

export function ActiveGoalStat() {
  const activeDay = usePlanStore(selectActiveDay)

  return (
    <StatCard label={`Активная цель${activeDay ? ` (день ${activeDay.id})` : ''}`}>
      <div className="stat-value small">
        {activeDay ? (
          <button className="goal-link" onClick={() => goToDay(activeDay.id)}>
            {shortGoal(activeDay)}
          </button>
        ) : (
          '🎉 60 уровень взят!'
        )}
      </div>
    </StatCard>
  )
}
