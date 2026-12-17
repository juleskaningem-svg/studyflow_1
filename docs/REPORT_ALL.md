# Итоговый отчёт по ЛР 5–8

## Проект
StudyFlow — учебный трекер дедлайнов: FastAPI + SQLAlchemy + React + TypeScript + Vite.
Репозиторий: https://github.com/juleskaningem-svg/studyflow_1

## Что сделано
- Backend: модели Course/Task, схемы, репозитории, сервисы, API tasks/courses/health.
- Frontend: дашборд (метрики, таблица, ближайшие сроки, прогресс), страница «Дисциплины», тёмная/светлая тема.
- Тесты: 9 pytest.
- Документация: PRD, API, openapi.json, SCREENS, ARCHITECTURE, ADR, MAINTENANCE, CHANGELOG, INC-001.
- Агентная среда: AGENTS.md, opencode.json, .opencode (команда/субагент/навык), .continue.
- CI, Docker, scripts.

## Проверки
- pytest -q — 9 passed.
- opencode run — агент отвечает.
- Сайт: http://localhost:5173 — работает.

## Выводы
Проект готов: бэкенд, фронтенд, тесты, документация, развёртывание.