import { DAYS, PLAN_META } from '../../data.ts'
import { selectDoneCount } from '../../lib/selectors.ts'
import { usePlanStore } from '../../store/usePlanStore.ts'

export function TotalsBar() {
  const doneCount = usePlanStore(selectDoneCount)

  const items = [
    { label: 'Итого', value: `${doneCount} / ${DAYS.length} дн.` },
    { label: 'Уровни', value: `${PLAN_META.startLevel} → ${PLAN_META.targetLevel} ур.` },
    { label: 'Квест-хабы', value: PLAN_META.questHubs },
    { label: 'Подземелья', value: PLAN_META.dungeons },
    { label: 'Время', value: PLAN_META.totalTime },
  ]

  return (
    <div className="totals">
      {items.map((it) => (
        <div key={it.label}>
          <span>{it.label}</span>
          <b>{it.value}</b>
        </div>
      ))}
      <div className="totals-goal">
        <span>Цель</span>
        <b>{PLAN_META.goal}</b>
      </div>
    </div>
  )
}
