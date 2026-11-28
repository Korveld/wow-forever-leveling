import { PLAN_META } from '../data.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

export function Header() {
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-top">
          <div className="hero-badge">🛡️ {PLAN_META.server}</div>
          <ThemeToggle />
        </div>
        <h1>{PLAN_META.title}</h1>
        <p className="hero-sub">{PLAN_META.subtitle}</p>
      </div>
    </header>
  )
}
