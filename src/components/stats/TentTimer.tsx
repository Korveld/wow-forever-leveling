import { useEffect, useState } from 'react'
import { TENT_COOLDOWN_MS } from '../../data.ts'
import { formatCountdown } from '../../lib/format.ts'
import { useAtomValue, useSetAtom } from 'jotai'
import { placeTentAtom, resetTentAtom, tentUsedAtAtom } from '../../atoms/plan.ts'
import { StatCard } from './StatCard.tsx'

export function TentTimer() {
  const usedAt = useAtomValue(tentUsedAtAtom)
  const placeTent = useSetAtom(placeTentAtom)
  const resetTent = useSetAtom(resetTentAtom)
  const [now, setNow] = useState(() => Date.now())

  const left = usedAt ? Math.max(0, usedAt + TENT_COOLDOWN_MS - now) : 0

  useEffect(() => {
    if (!usedAt) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [usedAt])

  return (
    <StatCard label="Палатка • КД 1 ч" className="stat-tent">
      {left > 0 ? (
        <>
          <div className="stat-value mono">⏳ {formatCountdown(left)}</div>
          <button className="link small" onClick={resetTent}>
            сбросить
          </button>
        </>
      ) : (
        <>
          <div className="stat-value ok">Готова ✔</div>
          <button className="btn small" onClick={placeTent}>
            Поставил палатку
          </button>
        </>
      )}
    </StatCard>
  )
}
