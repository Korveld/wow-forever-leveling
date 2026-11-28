import { useEffect, useState } from 'react'
import { useAtomValue } from 'jotai'
import { themeAtom } from '../atoms/ui.ts'

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

/** Применяет выбранную тему к <html data-theme>; «system» следит за настройкой устройства */
export function useApplyTheme() {
  const mode = useAtomValue(themeAtom)
  const [systemDark, setSystemDark] = useState(() => media().matches)

  useEffect(() => {
    const mq = media()
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolved = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = resolved
    root.style.colorScheme = resolved
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#17130b' : '#6f5410')
  }, [resolved])
}
