import { useEffect, useState } from 'react'

// Состояние, которое переживает перезагрузку страницы (localStorage).
// Если хранилище недоступно (приватный режим и т.п.) — работает как обычный useState.
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw != null) return { ...initial, ...JSON.parse(raw) }
    } catch {
      /* ignore */
    }
    return initial
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  }, [key, value])

  return [value, setValue]
}
