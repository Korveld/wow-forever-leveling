import { PLAN_META } from '../../data.ts'
import { selectLevelPercent } from '../../lib/selectors.ts'
import { usePlanStore } from '../../store/usePlanStore.ts'
import { ProgressBar } from '../ui/ProgressBar.tsx'
import { StatCard } from './StatCard.tsx'

export function LevelStat() {
  const level = usePlanStore((s) => s.level)
  const percent = usePlanStore(selectLevelPercent)
  const setLevel = usePlanStore((s) => s.setLevel)
  const stepLevel = usePlanStore((s) => s.stepLevel)

  return (
    <StatCard label="Текущий статус" className="stat-level">
      <div className="stat-value level-input">
        <button className="step" onClick={() => stepLevel(-0.5)} aria-label="Минус пол-уровня">
          −
        </button>
        <input
          type="number"
          step="0.5"
          min="1"
          max={PLAN_META.targetLevel}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          aria-label="Текущий уровень"
        />
        <span className="of">/ {PLAN_META.targetLevel} ур.</span>
        <button className="step" onClick={() => stepLevel(0.5)} aria-label="Плюс пол-уровня">
          +
        </button>
      </div>
      <ProgressBar percent={percent} />
    </StatCard>
  )
}
