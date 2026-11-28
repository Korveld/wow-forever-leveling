import { shortGoal } from '../../lib/format.ts'
import { useAtomValue } from 'jotai'
import { activeDayAtom } from '../../atoms/derived.ts'
import { useGoToDay } from '../../hooks/useGoToDay.ts'
import { StatCard } from './StatCard.tsx'

export function ActiveGoalStat() {
  const activeDay = useAtomValue(activeDayAtom)
  const goToDay = useGoToDay()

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
