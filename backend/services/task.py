from fastapi import HTTPException
from backend.repository.task import TaskRepository

class TaskService:
    def __init__(self, repo: TaskRepository):
        self.repo = repo

    def list(self, course_id=None, status=None, limit=20, offset=0):
        if limit > 100:
            raise HTTPException(status_code=422, detail="limit must be <= 100")
        return self.repo.list(course_id=course_id, status=status, limit=limit, offset=offset)

    def get(self, task_id: int):
        task = self.repo.get(task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        return task

    def create(self, data):
        return self.repo.create(**data.model_dump())

    def update(self, task_id: int, data):
        task = self.get(task_id)
        return self.repo.update(task, **data.model_dump(exclude_unset=True))

    def delete(self, task_id: int):
        task = self.get(task_id)
        self.repo.delete(task)