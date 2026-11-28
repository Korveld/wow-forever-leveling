# План прокачки паладина-танка (44–60) • WoW Forever

Интерактивная версия Google-таблицы с планом прокачки: статусы дней, чек-листы задач, текущий уровень, таймер Camp Tent, стек XP-бонусов и правила. Светлая и тёмная темы (по умолчанию как на устройстве).

**Сайт:** https://korveld.github.io/wow-forever-leveling/

## Стек

React 19 • TypeScript • Vite • Jotai (`atomWithStorage` → `localStorage`) • SCSS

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
  atoms/
    plan.ts               прогресс (уровень, дни, задачи, заметки, палатка) + атомы-действия
    derived.ts            производные: активный день, «вы здесь», % уровня, счётчик дней
    ui.ts                 тема, фильтр (сохраняются) и текущая вкладка
    storage.ts            JSON-хранилище в localStorage (+ синхронизация вкладок)
  hooks/
    useApplyTheme.ts      применяет тему к <html data-theme>
    useGoToDay.ts         переход к карточке дня
  lib/format.ts           форматирование
  components/
    Header, ThemeToggle, Tabs, Footer
    stats/                карточки статуса сверху
    plan/                 карточки дней, чек-лист, заметки, итоги
    buffs/                бонусы к опыту и правила
  styles/
    main.scss             точка входа, порядок подключения
    abstracts/            переменные ($breakpoints, радиусы, шрифты) и миксины
    themes/               палитры светлой/тёмной темы → CSS-переменные
    base/                 сброс и типографика
    layout/               контейнер, шапка, подвал
    components/           стили отдельных блоков (карточка дня, статы, табы, …)
```

Цвета тем задаются в `src/styles/themes/_palettes.scss`: каждый ключ карты превращается в CSS-переменную `--<ключ>`. Брейкпоинты — через миксин `@include down(mobile)` / `down(tablet)`.

## Деплой

Пуш в `main` запускает GitHub Actions (`.github/workflows/deploy.yml`), который собирает проект и публикует его на GitHub Pages.
