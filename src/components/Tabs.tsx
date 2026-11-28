import { useUiStore } from '../store/useUiStore.ts'
import type { Tab } from '../types.ts'

const TABS: { id: Tab; label: string }[] = [
  { id: 'plan', label: '📅 План по дням' },
  { id: 'buffs', label: '✨ Бонусы и правила' },
]

export function Tabs() {
  const tab = useUiStore((s) => s.tab)
  const setTab = useUiStore((s) => s.setTab)

  return (
    <nav className="tabs" role="tablist">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={tab === t.id}
          className={tab === t.id ? 'on' : ''}
          onClick={() => setTab(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  )
}
