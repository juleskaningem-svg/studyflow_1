# StudyFlow — Учебный трекер дедлайнов

Сквозной проект по лабораторным работам № 5–8: FastAPI + SQLAlchemy + React + TypeScript.

## Запуск
```bash
python -m venv .venv
.venv/Scripts/activate
pip install -r requirements-dev.txt
uvicorn backend.main:app --reload --port 8000