# Отчёт ЛР № 6

**Тема:** Планирование требований, разработка прототипа

## 1. PRD
Создан docs/PRD.md (11 разделов): идея, ЦА, сценарии, FR-001…FR-010 (Дано/Когда/Тогда, MoSCoW), НФТ, ограничения, критерии приёмки, модель данных, API, экраны, метрики.

## 2. Модель данных
- Course: id, title, code (unique).
- Task: id, title (1–200), description, status, due_at, course_id (FK), created_at, updated_at.

## 3. API
docs/API.md и docs/openapi.json (OpenAPI 3.1): /api/health, /api/health/ready, /api/tasks (GET/POST), /api/tasks/{id} (GET/PATCH/DELETE), /api/courses (GET/POST).

## 4. Экраны
docs/SCREENS.md: ASCII-макет списка задач, форма, состояния (loading, empty, error, filled, validation).

## 5. Архитектура
docs/ARCHITECTURE.md, ADR-0001 (SQLite): слои api → service → repository; frontend: client.ts, components, pages, tokens.css.

## 6. Эксперимент
docs/experiment.md: серия A (без PRD) — 4 итерации, 3 расхождения; серия B (с PRD) — 2 итерации, 1 расхождение. Вывод: FR-ID и критерии приёмки снижают число итераций.

## 7. Прототип
Бэкенд FastAPI + SQLAlchemy, фронтенд React + TS + Vite, тесты pytest, контрактный тест openapi.json.

## 8. Выводы
Требования структурированы, API и модель данных соответствуют PRD, прототип запускается.