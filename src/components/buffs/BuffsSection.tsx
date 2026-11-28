import { BUFFS, PLAN_META } from '../../data.ts'
import { BuffCard } from './BuffCard.tsx'

export function BuffsSection() {
  return (
    <section className="block">
      <h2>1. Стек бонусов к опыту (XP buffs &amp; boosts)</h2>
      <p className="block-sub">Стек: {PLAN_META.xpStack}</p>
      <div className="cards">
        {BUFFS.map((b) => (
          <BuffCard key={b.id} buff={b} />
        ))}
      </div>
    </section>
  )
}
