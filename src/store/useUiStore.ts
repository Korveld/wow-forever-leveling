import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Tab, ThemeMode } from '../types.ts'

interface UiState {
  theme: ThemeMode
  tab: Tab
  hideDone: boolean
  setTheme: (theme: ThemeMode) => void
  setTab: (tab: Tab) => void
  setHideDone: (hide: boolean) => void
}

// Ключ читается и в index.html (до загрузки React), чтобы тема не мигала
export const UI_STORAGE_KEY = 'wowf-ui'

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: 'system',
      tab: 'plan',
      hideDone: false,
      setTheme: (theme) => set({ theme }),
      setTab: (tab) => set({ tab }),
      setHideDone: (hideDone) => set({ hideDone }),
    }),
    {
      name: UI_STORAGE_KEY,
      version: 1,
      partialize: ({ theme, hideDone }) => ({ theme, hideDone }),
    },
  ),
)
