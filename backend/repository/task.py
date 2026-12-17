from sqlalchemy import func, select
from sqlalchemy.orm import Session
from backend.models import Task

class TaskRepository:
    def __init__(self, db: Session):
        self.db = db

    def list(self, course_id=None, status=None, limit=20, offset=0):
        stmt = select(Task)
        count_stmt = select(func.count()).select_from(Task)
        if course_id is not None:
            stmt = stmt.where(Task.course_id == course_id)
            count_stmt = count_stmt.where(Task.course_id == course_id)
        if status is not None:
            stmt = stmt.where(Task.status == status)
            count_stmt = count_stmt.where(Task.status == status)
        stmt = stmt.order_by(Task.due_at.is_(None), Task.due_at.asc()).offset(offset).limit(limit)
        items = list(self.db.scalars(stmt).all())
        total = self.db.scalar(count_stmt) or 0
        return items, total

    def get(self, task_id: int):
        return self.db.get(Task, task_id)

    def create(self, **data):
        task = Task(**data)
        self.db.add(task)
        self.db.commit()
        self.db.refresh(task)
        return task

    def update(self, task: Task, **data):
        for k, v in data.items():
            setattr(task, k, v)
        self.db.commit()
        self.db.refresh(task)
        return task

    def delete(self, task: Task):
        self.db.delete(task)
        self.db.commit()