import { useAtomValue, useSetAtom } from 'jotai'
import { taskKey, tasksDoneAtom, toggleTaskAtom } from '../../atoms/plan.ts'
import type { Day } from '../../types.ts'

export function TaskList({ day }: { day: Day }) {
  const tasksDone = useAtomValue(tasksDoneAtom)
  const toggleTask = useSetAtom(toggleTaskAtom)

  const doneCount = day.tasks.filter((_, i) => tasksDone[taskKey(day.id, i)]).length

  return (
    <div className="field">
      <div className="field-label">
        ✅ Ключевые задачи{' '}
        <span className="count">
          {doneCount}/{day.tasks.length}
        </span>
      </div>
      <ul className="tasks">
        {day.tasks.map((task, i) => {
          const key = taskKey(day.id, i)
          const checked = Boolean(tasksDone[key])
          return (
            <li key={key}>
              <label className={checked ? 'ticked' : ''}>
                <input type="checkbox" checked={checked} onChange={() => toggleTask(key)} />
                <span>{task}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
