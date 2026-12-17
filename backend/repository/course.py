from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.models import Course


class CourseRepository:
    def __init__(self, db: Session):
        self.db = db

    def list(self):
        return list(self.db.scalars(select(Course).order_by(Course.title)).all())

    def get(self, course_id: int):
        return self.db.get(Course, course_id)

    def create(self, **data):
        course = Course(**data)
        self.db.add(course)
        self.db.commit()
        self.db.refresh(course)
        return course