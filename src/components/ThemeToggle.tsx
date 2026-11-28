import { useUiStore } from '../store/useUiStore.ts'
import type { ThemeMode } from '../types.ts'

const OPTIONS: { mode: ThemeMode; icon: string; label: string }[] = [
  { mode: 'system', icon: '🖥️', label: 'Как на устройстве' },
  { mode: 'light', icon: '☀️', label: 'Светлая тема' },
  { mode: 'dark', icon: '🌙', label: 'Тёмная тема' },
]

export function ThemeToggle() {
  const theme = useUiStore((s) => s.theme)
  const setTheme = useUiStore((s) => s.setTheme)

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Тема оформления">
      {OPTIONS.map((o) => (
        <button
          key={o.mode}
          role="radio"
          aria-checked={theme === o.mode}
          aria-label={o.label}
          title={o.label}
          className={theme === o.mode ? 'on' : ''}
          onClick={() => setTheme(o.mode)}
        >
          {o.icon}
        </button>
      ))}
    </div>
  )
}
