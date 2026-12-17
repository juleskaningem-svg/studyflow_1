# AGENTS.md — правила проекта StudyFlow

## Команды
- Установка: `python -m venv .venv && .venv/Scripts/pip install -r requirements-dev.txt`
- Бэкенд: `uvicorn backend.main:app --reload --port 8000`
- Фронтенд: `cd frontend && npm install && npm run dev`
- Тесты: `pytest -q`
- Линтер: `ruff check .`
- Проверка: `ruff check . && pytest -q`

## Соглашения об именовании
- Python: `snake_case`, `PascalCase` для классов
- TypeScript: `camelCase`, `PascalCase` для компонентов
- URL API: множественное число, kebab-case

## Стиль кода
- Python: длина строки ≤ 100, double quotes, type hints
- TypeScript: `strict: true`, без `any`
- Общие TS-типы — в `src/types/`

## Формат ответов агента
- Отвечай на русском
- Перед изменением кода показывай план 3–5 пунктов
- После изменения — список файлов и команды проверки
- При неоднозначности — уточняющий вопрос ДО правок
- Не меняй файлы вне `backend/`, `frontend/`, `tests/` без просьбы
- Всегда добавляй тесты к новой логике

## Ограничения
- Без ORM-миграций: схема создаётся при старте
- Без внешних зависимостей без согласования
- SQLite: без функций, специфичных для PostgreSQL

## Дополнительные правила
- Стандарты разработки: @docs/development-standards.md