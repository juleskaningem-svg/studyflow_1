# Отчёт ЛР № 8

**Тема:** Развёртывание и сопровождение проекта

## 1. Конфигурация
- .env.example: APP_ENV, SECRET_KEY, LOG_LEVEL, DATABASE_URL, API_PREFIX, CORS_ORIGINS, VITE_API_URL.
- pydantic-settings, env_file=.env.
- requirements.txt / requirements-dev.txt зафиксированы.

## 2. Health-check
- /api/health — liveness (не проверяет БД).
- /api/health/ready — readiness (SELECT 1, 503 при недоступной БД).

## 3. Docker
- Dockerfile: python:3.12-slim, non-root user, HEALTHCHECK, uvicorn --host 0.0.0.0 --port 8000.
- .dockerignore: .git, .venv, node_modules, .env, *.db, docs.
- docker-compose.yml: api + volume studyflow-data, SECRET_KEY обязателен.

## 4. CI
- .github/workflows/ci.yml: backend (ruff, pytest, openapi validator), frontend (tsc, vitest), build (docker build).
- scripts/check.sh и scripts/smoke.sh — локальные проверки.

## 5. Сопровождение
- docs/MAINTENANCE.md: обновления, качество, инциденты, ИИ.
- CHANGELOG.md, docs/incidents/INC-001.md.

## 6. Выводы
Приложение воспроизводимо разворачивается, CI настроен, план сопровождения описан.