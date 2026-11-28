// Тип не экспортируется из jotai/utils — описываем совместимый по форме
interface SyncStorage<T> {
  getItem: (key: string, initialValue: T) => T
  setItem: (key: string, newValue: T) => void
  removeItem: (key: string) => void
  subscribe?: (key: string, callback: (value: T) => void, initialValue: T) => (() => void) | undefined
}

/**
 * JSON-хранилище в localStorage для atomWithStorage.
 *
 * Сохранённые значения сливаются с initialValue, поэтому новые поля
 * подхватывают значения по умолчанию. Также понимает старый формат
 * zustand/persist ({ state, version }), чтобы прогресс не потерялся
 * после переезда на jotai.
 */
export function localJsonStorage<T extends object>(): SyncStorage<T> {
  const read = (raw: string | null, initialValue: T): T => {
    if (!raw) return initialValue
    try {
      const parsed: unknown = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return initialValue
      const data = 'state' in parsed && typeof parsed.state === 'object' ? parsed.state : parsed
      return { ...initialValue, ...(data as Partial<T>) }
    } catch {
      return initialValue
    }
  }

  return {
    getItem: (key, initialValue) => {
      try {
        return read(localStorage.getItem(key), initialValue)
      } catch {
        return initialValue
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* приватный режим / переполнение — работаем без сохранения */
      }
    },
    removeItem: (key) => {
      try {
        localStorage.removeItem(key)
      } catch {
        /* ignore */
      }
    },
    // Синхронизация между вкладками
    subscribe: (key, callback, initialValue) => {
      const onStorage = (e: StorageEvent) => {
        if (e.storageArea === localStorage && e.key === key) callback(read(e.newValue, initialValue))
      }
      window.addEventListener('storage', onStorage)
      return () => window.removeEventListener('storage', onStorage)
    },
  }
}
