import { useRef, type ChangeEvent } from 'react'
import { useAtomValue, useSetAtom } from 'jotai'
import { importPlanAtom, planAtom, resetPlanAtom, type PlanData } from '../atoms/plan.ts'

export function Footer() {
  const fileRef = useRef<HTMLInputElement>(null)
  const plan = useAtomValue(planAtom)
  const reset = useSetAtom(resetPlanAtom)
  const importData = useSetAtom(importPlanAtom)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'wow-forever-plan-progress.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      importData(JSON.parse(await file.text()) as Partial<PlanData>)
    } catch {
      alert('Не удалось прочитать файл')
    }
    e.target.value = ''
  }

  const confirmReset = () => {
    if (confirm('Сбросить весь прогресс к исходному плану?')) reset()
  }

  return (
    <footer className="footer">
      <p>Прогресс сохраняется в этом браузере автоматически.</p>
      <div className="footer-actions">
        <button className="link" onClick={exportJson}>
          ⬇ Экспорт прогресса
        </button>
        <button className="link" onClick={() => fileRef.current?.click()}>
          ⬆ Импорт
        </button>
        <button className="link danger" onClick={confirmReset}>
          ↺ Сбросить
        </button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={importJson} />
      </div>
    </footer>
  )
}
