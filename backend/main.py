from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api import courses, health, tasks
from backend.database import SessionLocal, engine
from backend.models import Course
from backend.models.base import Base

app = FastAPI(title="StudyFlow", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(health.router)
app.include_router(tasks.router)
app.include_router(courses.router)


@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if not db.query(Course).first():
            db.add_all([
                Course(title="Математический анализ", code="MATH"),
                Course(title="Информатика", code="INFO"),
                Course(title="Физика", code="PHYS"),
            ])
            db.commit()
    finally:
        db.close()