import { useAtomValue, useSetAtom } from 'jotai'
import { notesAtom, setNoteAtom } from '../../atoms/plan.ts'

export function DayNote({ dayId }: { dayId: number }) {
  const note = useAtomValue(notesAtom)[dayId] ?? ''
  const setNote = useSetAtom(setNoteAtom)

  return (
    <textarea
      className="note"
      placeholder="Заметки по дню: что осталось, что выпало, куда вернуться…"
      value={note}
      onChange={(e) => setNote(dayId, e.target.value)}
    />
  )
}
