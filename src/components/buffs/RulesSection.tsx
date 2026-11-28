import { PRIORITY_TONES, RULES } from '../../data.ts'

export function RulesSection() {
  return (
    <section className="block">
      <h2>2. Золотые правила прокачки и танкования паладина (44–60 ур.)</h2>
      <div className="cards">
        {RULES.map((r) => (
          <article key={r.id} className="card">
            <div className="card-head">
              <div>
                <div className="card-cat">
                  Правило {r.id} • {r.aspect}
                </div>
                <div className="card-title">{r.rule}</div>
              </div>
              <span className={`tone tone-${PRIORITY_TONES[r.priority]}`}>{r.priority}</span>
            </div>
            <p className="card-text">{r.why}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
