import { DAYS, DAY_STATUS_LABELS } from '../../data.ts'
import { goToDay } from '../../lib/navigation.ts'
import { selectDoneCount } from '../../lib/selectors.ts'
import { usePlanStore } from '../../store/usePlanStore.ts'
import { StatCard } from './StatCard.tsx'

export function DaysProgressStat() {
  const dayStatus = usePlanStore((s) => s.dayStatus)
  const doneCount = usePlanStore(selectDoneCount)

  return (
    <StatCard label="Прогресс дней">
      <div className="stat-value">
        {doneCount} из {DAYS.length} дн.
      </div>
      <div className="segments" aria-label="Прогресс по дням">
        {DAYS.map((d) => {
          const status = dayStatus[d.id] ?? 'planned'
          return (
            <button
              key={d.id}
              className={`seg seg-${status}`}
              title={`День ${d.id}: ${DAY_STATUS_LABELS[status]}`}
              aria-label={`День ${d.id}: ${DAY_STATUS_LABELS[status]}`}
              onClick={() => goToDay(d.id)}
            />
          )
        })}
      </div>
    </StatCard>
  )
}
