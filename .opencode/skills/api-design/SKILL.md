---
name: api-design
description: Правила проектирования REST API в проекте studyflow. Применять при создании или изменении эндпоинтов, схем и контрактов.
license: MIT
compatibility: opencode
metadata:
  audience: backend
  opencode/slash: "true"
---

## Соглашения проекта
- Префикс `/api`
- Коллекции — множественное число: `/api/tasks`
- POST → 201, PATCH, DELETE → 204
- Ошибки: 422 валидация, 404 нет ресурса, 409 конфликт, 500 сервер
- Формат ошибки: `{"detail": "...", "code": "..."}`
- Пагинация: `limit` (default 20, max 100), `offset`
- Даты — ISO 8601 в UTC
- Поля ответа — `snake_case`