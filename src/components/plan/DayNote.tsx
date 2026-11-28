import { usePlanStore } from '../../store/usePlanStore.ts'

export function DayNote({ dayId }: { dayId: number }) {
  const note = usePlanStore((s) => s.notes[dayId] ?? '')
  const setNote = usePlanStore((s) => s.setNote)

  return (
    <textarea
      className="note"
      placeholder="Заметки по дню: что осталось, что выпало, куда вернуться…"
      value={note}
      onChange={(e) => setNote(dayId, e.target.value)}
    />
  )
}
