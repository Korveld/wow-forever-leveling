import { useSetAtom } from 'jotai'
import { useCallback } from 'react'
import { tabAtom } from '../atoms/ui.ts'

/** Переключиться на вкладку плана и прокрутить к нужному дню */
export function useGoToDay() {
  const setTab = useSetAtom(tabAtom)

  return useCallback(
    (dayId: number) => {
      setTab('plan')
      requestAnimationFrame(() => {
        document.getElementById(`day-${dayId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    },
    [setTab],
  )
}
