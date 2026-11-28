import { useEffect, useMemo, useRef, useState } from 'react'
import {
  PLAN_META,
  DAYS,
  DAY_STATUSES,
  DAY_STATUS_LABELS,
  BUFFS,
  BUFF_STATUSES,
  RULES,
  PRIORITY_TONES,
} from './data.js'
import { useStoredState } from './useStoredState.js'

const STORAGE_KEY = 'wowf-paladin-plan-v1'

const initialState = {
  level: PLAN_META.defaultCurrentLevel,
  dayStatus: Object.fromEntries(DAYS.map((d) => [d.id, d.status])),
  tasksDone: Object.fromEntries(
    DAYS.filter((d) => d.status === 'done').flatMap((d) =>
      d.tasks.map((_, i) => [`${d.id}-${i}`, true]),
    ),
  ),
  notes: {},
  buffStatus: Object.fromEntries(BUFFS.map((b) => [b.id, b.status])),
  tentUsedAt: null,
}

const fmtLevel = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

export default function App() {
  const [state, setState] = useStoredState(STORAGE_KEY, initialState)
  const [tab, setTab] = useState('plan')
  const [hideDone, setHideDone] = useState(false)

  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))

  const doneCount = DAYS.filter((d) => state.dayStatus[d.id] === 'done').length
  const activeDay =
    DAYS.find((d) => state.dayStatus[d.id] === 'active') ||
    DAYS.find((d) => state.dayStatus[d.id] !== 'done') ||
    null

  const levelPct = Math.min(
    100,
    Math.max(0, ((state.level - PLAN_META.startLevel) / (PLAN_META.targetLevel - PLAN_META.startLevel)) * 100),
  )

  // День, в диапазон которого попадает текущий уровень — «вы здесь»
  const levelDayId = useMemo(() => {
    const d = DAYS.find((d) => state.level >= d.from && state.level < d.to)
    return d ? d.id : state.level >= PLAN_META.targetLevel ? DAYS[DAYS.length - 1].id : null
  }, [state.level])

  const cycleDayStatus = (id) =>
    update((s) => {
      const cur = s.dayStatus[id]
      const next = DAY_STATUSES[(DAY_STATUSES.indexOf(cur) + 1) % DAY_STATUSES.length]
      return { dayStatus: { ...s.dayStatus, [id]: next } }
    })

  const completeDay = (day) =>
    update((s) => {
      const dayStatus = { ...s.dayStatus, [day.id]: 'done' }
      const next = DAYS.find((d) => d.id > day.id && dayStatus[d.id] === 'planned')
      const hasActive = DAYS.some((d) => dayStatus[d.id] === 'active')
      if (next && !hasActive) dayStatus[next.id] = 'active'
      const tasksDone = { ...s.tasksDone }
      day.tasks.forEach((_, i) => (tasksDone[`${day.id}-${i}`] = true))
      return { dayStatus, tasksDone, level: Math.max(s.level, day.to) }
    })

  const toggleTask = (key) => update((s) => ({ tasksDone: { ...s.tasksDone, [key]: !s.tasksDone[key] } }))

  const setLevel = (v) => {
    const n = Math.round(Number(v) * 2) / 2
    if (Number.isNaN(n)) return
    update({ level: Math.min(PLAN_META.targetLevel, Math.max(1, n)) })
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <div className="hero-badge">🛡️ {PLAN_META.server}</div>
          <h1>{PLAN_META.title}</h1>
          <p className="hero-sub">{PLAN_META.subtitle}</p>
        </div>
      </header>

      <section className="stats">
        <div className="stat">
          <div className="stat-label">Текущий статус</div>
          <div className="stat-value level-input">
            <button className="step" onClick={() => setLevel(state.level - 0.5)} aria-label="Минус пол-уровня">
              −
            </button>
            <input
              type="number"
              step="0.5"
              min="1"
              max={PLAN_META.targetLevel}
              value={state.level}
              onChange={(e) => setLevel(e.target.value)}
              aria-label="Текущий уровень"
            />
            <span className="of">/ {PLAN_META.targetLevel} ур.</span>
            <button className="step" onClick={() => setLevel(state.level + 0.5)} aria-label="Плюс пол-уровня">
              +
            </button>
          </div>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${levelPct}%` }} />
          </div>
        </div>

        <div className="stat">
          <div className="stat-label">Прогресс дней</div>
          <div className="stat-value">
            {doneCount} из {DAYS.length} дн.
          </div>
          <div className="segments" aria-label="Прогресс по дням">
            {DAYS.map((d) => (
              <a
                key={d.id}
                href={`#day-${d.id}`}
                onClick={() => setTab('plan')}
                className={`seg seg-${state.dayStatus[d.id]}`}
                title={`День ${d.id}: ${DAY_STATUS_LABELS[state.dayStatus[d.id]]}`}
              />
            ))}
          </div>
        </div>

        <div className="stat stat-wide">
          <div className="stat-label">Активная цель {activeDay ? `(день ${activeDay.id})` : ''}</div>
          <div className="stat-value small">
            {activeDay ? (
              <a href={`#day-${activeDay.id}`} onClick={() => setTab('plan')}>
                {shortGoal(activeDay)}
              </a>
            ) : (
              '🎉 60 уровень взят!'
            )}
          </div>
        </div>

        <TentTimer
          usedAt={state.tentUsedAt}
          onUse={() => update({ tentUsedAt: Date.now() })}
          onReset={() => update({ tentUsedAt: null })}
        />
      </section>

      <nav className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'plan'} className={tab === 'plan' ? 'on' : ''} onClick={() => setTab('plan')}>
          📅 План по дням
        </button>
        <button role="tab" aria-selected={tab === 'buffs'} className={tab === 'buffs' ? 'on' : ''} onClick={() => setTab('buffs')}>
          ✨ Бонусы и правила
        </button>
      </nav>

      {tab === 'plan' ? (
        <main>
          <div className="toolbar">
            <label className="check">
              <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
              Скрыть выполненные дни
            </label>
            <span className="hint">Нажмите на статус дня, чтобы переключить его</span>
          </div>

          <div className="days">
            {DAYS.filter((d) => !(hideDone && state.dayStatus[d.id] === 'done')).map((d) => (
              <DayCard
                key={d.id}
                day={d}
                status={state.dayStatus[d.id]}
                here={levelDayId === d.id}
                tasksDone={state.tasksDone}
                note={state.notes[d.id] || ''}
                onCycle={() => cycleDayStatus(d.id)}
                onToggleTask={toggleTask}
                onComplete={() => completeDay(d)}
                onNote={(text) => update((s) => ({ notes: { ...s.notes, [d.id]: text } }))}
              />
            ))}
          </div>

          <div className="totals">
            <div>
              <span>Итого</span>
              <b>
                {doneCount} / {DAYS.length} дн.
              </b>
            </div>
            <div>
              <span>Уровни</span>
              <b>
                {PLAN_META.startLevel} → {PLAN_META.targetLevel} ур.
              </b>
            </div>
            <div>
              <span>Квест-хабы</span>
              <b>{PLAN_META.questHubs}</b>
            </div>
            <div>
              <span>Подземелья</span>
              <b>{PLAN_META.dungeons}</b>
            </div>
            <div>
              <span>Время</span>
              <b>{PLAN_META.totalTime}</b>
            </div>
            <div className="totals-goal">
              <span>Цель</span>
              <b>{PLAN_META.goal}</b>
            </div>
          </div>
        </main>
      ) : (
        <main>
          <BuffsSection buffStatus={state.buffStatus} onSet={(id, st) => update((s) => ({ buffStatus: { ...s.buffStatus, [id]: st } }))} />
          <RulesSection />
        </main>
      )}

      <Footer state={state} setState={setState} />
    </div>
  )
}

function shortGoal(day) {
  // «Танарис (Прибамбасск, ...)» → «Танарис» + подземелье без уровней
  const zone = day.zones.split(/[(—]/)[0].trim().replace(/\s*\+\s*$/, '')
  const dungeon = day.noDungeon ? 'квестинг' : day.dungeon.replace(/\s*\(\d.*\)\s*$/, '')
  return `${zone} & ${dungeon} (${fmtLevel(day.from)}–${fmtLevel(day.to)})`
}

function DayCard({ day, status, here, tasksDone, note, onCycle, onToggleTask, onComplete, onNote }) {
  const [showNote, setShowNote] = useState(Boolean(note))
  const done = day.tasks.filter((_, i) => tasksDone[`${day.id}-${i}`]).length

  return (
    <article id={`day-${day.id}`} className={`day day-${status} ${here ? 'here' : ''}`}>
      <div className="day-head">
        <div className="day-title">
          <span className="day-num">День {day.id}</span>
          <span className="day-levels">
            {fmtLevel(day.from)} → {fmtLevel(day.to)}
          </span>
          {here && <span className="here-tag">вы здесь</span>}
        </div>
        <button className={`pill pill-${status}`} onClick={onCycle} title="Переключить статус">
          {DAY_STATUS_LABELS[status]}
        </button>
      </div>

      <div className="day-body">
        <div className="field">
          <div className="field-label">📍 Локации и квест-хабы</div>
          <div>{day.zones}</div>
        </div>
        <div className="field">
          <div className="field-label">⚔️ Подземелье (1 фуллран)</div>
          <div className={day.noDungeon ? 'muted' : 'strong'}>{day.dungeon}</div>
        </div>
        <div className="field">
          <div className="field-label">
            ✅ Ключевые задачи{' '}
            <span className="count">
              {done}/{day.tasks.length}
            </span>
          </div>
          <ul className="tasks">
            {day.tasks.map((t, i) => {
              const key = `${day.id}-${i}`
              return (
                <li key={key}>
                  <label className={tasksDone[key] ? 'ticked' : ''}>
                    <input type="checkbox" checked={Boolean(tasksDone[key])} onChange={() => onToggleTask(key)} />
                    <span>{t}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="day-foot">
        <span className="time">⏱ {day.time}</span>
        <div className="day-actions">
          <button className="link" onClick={() => setShowNote((v) => !v)}>
            {showNote ? 'Скрыть заметку' : note ? '📝 Заметка' : '+ Заметка'}
          </button>
          {status !== 'done' && (
            <button className="btn" onClick={onComplete}>
              Закрыть день
            </button>
          )}
        </div>
      </div>
      {showNote && (
        <textarea
          className="note"
          placeholder="Заметки по дню: что осталось, что выпало, куда вернуться…"
          value={note}
          onChange={(e) => onNote(e.target.value)}
        />
      )}
    </article>
  )
}

function TentTimer({ usedAt, onUse, onReset }) {
  const [now, setNow] = useState(Date.now())
  const cd = 60 * 60 * 1000
  const left = usedAt ? Math.max(0, usedAt + cd - now) : 0

  useEffect(() => {
    if (!left) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [left])

  const mm = String(Math.floor(left / 60000)).padStart(2, '0')
  const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, '0')

  return (
    <div className="stat">
      <div className="stat-label">Палатка • КД 1 ч</div>
      {left ? (
        <>
          <div className="stat-value mono">⏳ {mm}:{ss}</div>
          <button className="link small" onClick={onReset}>
            сбросить
          </button>
        </>
      ) : (
        <>
          <div className="stat-value ok">Готова ✔</div>
          <button className="btn small" onClick={() => { setNow(Date.now()); onUse() }}>
            Поставил палатку
          </button>
        </>
      )}
    </div>
  )
}

function BuffsSection({ buffStatus, onSet }) {
  return (
    <section className="block">
      <h2>1. Стек бонусов к опыту (XP buffs & boosts)</h2>
      <p className="block-sub">Стек: {PLAN_META.xpStack}</p>
      <div className="cards">
        {BUFFS.map((b) => {
          const st = BUFF_STATUSES.find((s) => s.id === buffStatus[b.id]) || BUFF_STATUSES[0]
          return (
            <article key={b.id} className="card">
              <div className="card-head">
                <div>
                  <div className="card-cat">{b.category}</div>
                  <div className="card-title">{b.item}</div>
                </div>
                <select
                  className={`tone tone-${st.tone}`}
                  value={st.id}
                  onChange={(e) => onSet(b.id, e.target.value)}
                  aria-label={`Статус: ${b.category}`}
                >
                  {BUFF_STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="card-effect">{b.effect}</div>
              <p className="card-text">{b.howTo}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function RulesSection() {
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

function Footer({ state, setState }) {
  const fileRef = useRef(null)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'wow-forever-plan-progress.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJson = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      setState({ ...initialState, ...data })
    } catch {
      alert('Не удалось прочитать файл')
    }
    e.target.value = ''
  }

  const reset = () => {
    if (confirm('Сбросить весь прогресс к исходному плану?')) setState(initialState)
  }

  return (
    <footer className="footer">
      <p>Прогресс сохраняется в этом браузере автоматически.</p>
      <div className="footer-actions">
        <button className="link" onClick={exportJson}>
          ⬇ Экспорт прогресса
        </button>
        <button className="link" onClick={() => fileRef.current?.click()}>
          ⬆ Импорт
        </button>
        <button className="link danger" onClick={reset}>
          ↺ Сбросить
        </button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={importJson} />
      </div>
    </footer>
  )
}
