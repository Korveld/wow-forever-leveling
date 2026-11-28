import { useState } from 'react'
import { DAY_STATUS_LABELS } from '../../data.ts'
import { fmtLevel } from '../../lib/format.ts'
import { useAtomValue, useSetAtom } from 'jotai'
import { levelDayIdAtom } from '../../atoms/derived.ts'
import { completeDayAtom, cycleDayStatusAtom, dayStatusAtom, notesAtom } from '../../atoms/plan.ts'
import type { Day } from '../../types.ts'
import { DayNote } from './DayNote.tsx'
import { TaskList } from './TaskList.tsx'

export function DayCard({ day }: { day: Day }) {
  const status = useAtomValue(dayStatusAtom)[day.id] ?? 'planned'
  const isHere = useAtomValue(levelDayIdAtom) === day.id
  const hasNote = Boolean(useAtomValue(notesAtom)[day.id])
  const cycleDayStatus = useSetAtom(cycleDayStatusAtom)
  const completeDay = useSetAtom(completeDayAtom)
  const [noteOpen, setNoteOpen] = useState(hasNote)

  return (
    <article id={`day-${day.id}`} className={`day day-${status} ${isHere ? 'here' : ''}`}>
      <div className="day-head">
        <div className="day-title">
          <span className="day-num">День {day.id}</span>
          <span className="day-levels">
            {fmtLevel(day.from)} → {fmtLevel(day.to)}
          </span>
          {isHere && <span className="here-tag">вы здесь</span>}
        </div>
        <button className={`pill pill-${status}`} onClick={() => cycleDayStatus(day.id)} title="Переключить статус">
          {DAY_STATUS_LABELS[status]}
        </button>
      </div>

      <div className="day-body">
        <div className="field">
          <div className="field-label">📍 Локации и квест-хабы</div>
          <div>{day.zones}</div>
        </div>
        <div className="field">
          <div className="field-label">⚔️ Подземелье (1 фуллран)</div>
          <div className={day.noDungeon ? 'muted' : 'strong'}>{day.dungeon}</div>
        </div>
        <TaskList day={day} />
      </div>

      <div className="day-foot">
        <span className="time">⏱ {day.time}</span>
        <div className="day-actions">
          <button className="link" onClick={() => setNoteOpen((v) => !v)}>
            {noteOpen ? 'Скрыть заметку' : hasNote ? '📝 Заметка' : '+ Заметка'}
          </button>
          {status !== 'done' && (
            <button className="btn" onClick={() => completeDay(day)}>
              Закрыть день
            </button>
          )}
        </div>
      </div>

      {noteOpen && <DayNote dayId={day.id} />}
    </article>
  )
}
