import { BUFF_STATUSES } from '../../data.ts'
import { useAtomValue, useSetAtom } from 'jotai'
import { buffStatusAtom, setBuffStatusAtom } from '../../atoms/plan.ts'
import type { Buff, BuffStatusId } from '../../types.ts'

export function BuffCard({ buff }: { buff: Buff }) {
  const statusId = useAtomValue(buffStatusAtom)[buff.id] ?? buff.status
  const setBuffStatus = useSetAtom(setBuffStatusAtom)
  const status = BUFF_STATUSES.find((s) => s.id === statusId) ?? BUFF_STATUSES[0]!

  return (
    <article className="card">
      <div className="card-head">
        <div>
          <div className="card-cat">{buff.category}</div>
          <div className="card-title">{buff.item}</div>
        </div>
        <select
          className={`tone tone-${status.tone}`}
          value={status.id}
          onChange={(e) => setBuffStatus(buff.id, e.target.value as BuffStatusId)}
          aria-label={`Статус: ${buff.category}`}
        >
          {BUFF_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="card-effect">{buff.effect}</div>
      <p className="card-text">{buff.howTo}</p>
    </article>
  )
}
