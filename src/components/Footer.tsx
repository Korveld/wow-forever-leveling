import { useRef, type ChangeEvent } from 'react'
import { getPlanData, usePlanStore, type PlanData } from '../store/usePlanStore.ts'

export function Footer() {
  const fileRef = useRef<HTMLInputElement>(null)
  const reset = usePlanStore((s) => s.reset)
  const importData = usePlanStore((s) => s.importData)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(getPlanData(), null, 2)], { type: 'application/json' })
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
