import { useUiStore } from '../store/useUiStore.ts'

/** Переключиться на вкладку плана и прокрутить к нужному дню */
export function goToDay(dayId: number) {
  useUiStore.getState().setTab('plan')
  requestAnimationFrame(() => {
    document.getElementById(`day-${dayId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}
