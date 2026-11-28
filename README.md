# План прокачки паладина-танка (44–60) • WoW Forever

Интерактивная версия Google-таблицы с планом прокачки: статусы дней, чек-листы задач, текущий уровень, таймер Camp Tent, стек XP-бонусов и правила. Светлая и тёмная темы (по умолчанию как на устройстве).

**Сайт:** https://korveld.github.io/wow-forever-leveling/

## Стек

React 19 • TypeScript • Vite • Zustand (с `persist` в `localStorage`)

## Запуск

```bash
npm install
npm run dev        # дев-сервер
npm run typecheck  # проверка типов
npm run build      # tsc + сборка в dist/
```

## Структура

```
src/
  data.ts                 данные плана (дни, бонусы, правила)
  types.ts                общие типы
  store/
    usePlanStore.ts       прогресс: уровень, статусы дней, задачи, заметки, палатка
    useUiStore.ts         тема, вкладка, фильтр
  lib/                    селекторы, форматирование, навигация
  hooks/useApplyTheme.ts  применяет тему к <html data-theme>
  components/
    Header, ThemeToggle, Tabs, Footer
    stats/                карточки статуса сверху
    plan/                 карточки дней, чек-лист, заметки, итоги
    buffs/                бонусы к опыту и правила
```

## Деплой

Пуш в `main` запускает GitHub Actions (`.github/workflows/deploy.yml`), который собирает проект и публикует его на GitHub Pages.
