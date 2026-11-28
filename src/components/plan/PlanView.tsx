import { DAYS } from '../../data.ts'
import { useAtom, useAtomValue } from 'jotai'
import { dayStatusAtom } from '../../atoms/plan.ts'
import { hideDoneAtom } from '../../atoms/ui.ts'
import { DayCard } from './DayCard.tsx'
import { TotalsBar } from './TotalsBar.tsx'

export function PlanView() {
  const [hideDone, setHideDone] = useAtom(hideDoneAtom)
  const dayStatus = useAtomValue(dayStatusAtom)

  const visibleDays = hideDone ? DAYS.filter((d) => dayStatus[d.id] !== 'done') : DAYS

  return (
    <>
      <div className="toolbar">
        <label className="check">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
          Скрыть выполненные дни
        </label>
        <span className="hint">Нажмите на статус дня, чтобы переключить его</span>
      </div>

      <div className="days">
        {visibleDays.map((d) => (
          <DayCard key={d.id} day={d} />
        ))}
      </div>

      <TotalsBar />
    </>
  )
}
