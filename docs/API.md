# API StudyFlow

Префикс: /api.

## GET /api/tasks
Query: course_id, status, limit (1..100, default 20), offset (default 0).
200: {"items": [Task], "total": int, "limit": int, "offset": int}.
422 при limit > 100.

## POST /api/tasks
Body: {"title": str(1..200), "course_id": int, "description"?: str, "due_at"?: ISO, "status"?: enum}.
201: Task. 422 при ошибке валидации.

## GET /api/tasks/{id}
200 / 404.

## PATCH /api/tasks/{id}
200 / 404 / 422.

## DELETE /api/tasks/{id}
204 / 404.

## GET /api/health
200: {"status":"ok","version":"1.0.0","uptime_seconds":int,"timestamp":ISO}.

## GET /api/health/ready
200 {"status":"ready"} / 503 {"status":"not_ready"}.