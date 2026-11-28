import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import type { Tab, ThemeMode } from '../types.ts'
import { localJsonStorage } from './storage.ts'

interface UiPrefs {
  theme: ThemeMode
  hideDone: boolean
}

// Ключ читается и в index.html (до загрузки React), чтобы тема не мигала
export const UI_STORAGE_KEY = 'wowf-ui'

/** Настройки интерфейса, которые переживают перезагрузку */
const uiPrefsAtom = atomWithStorage<UiPrefs>(
  UI_STORAGE_KEY,
  { theme: 'system', hideDone: false },
  localJsonStorage<UiPrefs>(),
  { getOnInit: true },
)

export const themeAtom = atom(
  (get) => get(uiPrefsAtom).theme,
  (_get, set, theme: ThemeMode) => set(uiPrefsAtom, (p) => ({ ...p, theme })),
)

export const hideDoneAtom = atom(
  (get) => get(uiPrefsAtom).hideDone,
  (_get, set, hideDone: boolean) => set(uiPrefsAtom, (p) => ({ ...p, hideDone })),
)

/** Текущая вкладка — не сохраняется */
export const tabAtom = atom<Tab>('plan')
