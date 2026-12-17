# Архитектура StudyFlow

## Backend
- api/ — роутеры и валидация.
- services/ — бизнес-логика (FR-001…FR-010).
- repository/ — доступ к БД.
- models/ — SQLAlchemy.
- schemas/ — Pydantic v2.

## Frontend
- api/client.ts — HTTP-клиент.
- components/ — TaskTable, TaskFilters, TaskForm, LoadingState, EmptyState, ErrorState.
- pages/TasksPage.tsx — экран списка.
- styles/tokens.css — дизайн-токены.

## Обоснование
- SQLite — локальное развёртывание (ADR-0001).
- FastAPI — автогенерация OpenAPI совпадает со спецификацией.
- React + Vite — быстрый dev-цикл, SPA без SSR.