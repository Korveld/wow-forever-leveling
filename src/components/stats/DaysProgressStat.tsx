import { DAYS, DAY_STATUS_LABELS } from '../../data.ts'
import { useAtomValue } from 'jotai'
import { doneCountAtom } from '../../atoms/derived.ts'
import { dayStatusAtom } from '../../atoms/plan.ts'
import { useGoToDay } from '../../hooks/useGoToDay.ts'
import { StatCard } from './StatCard.tsx'

export function DaysProgressStat() {
  const dayStatus = useAtomValue(dayStatusAtom)
  const doneCount = useAtomValue(doneCountAtom)
  const goToDay = useGoToDay()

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
