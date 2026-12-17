from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.repository.task import TaskRepository
from backend.schemas.task import TaskCreate, TaskList, TaskOut, TaskUpdate
from backend.services.task import TaskService

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

def get_service(db: Session = Depends(get_db)) -> TaskService:
    return TaskService(TaskRepository(db))

@router.get("", response_model=TaskList)
def list_tasks(response: Response, course_id: int | None = None, status: str | None = None,
               limit: int = Query(20, ge=1, le=100), offset: int = Query(0, ge=0),
               service: TaskService = Depends(get_service)):
    items, total = service.list(course_id=course_id, status=status, limit=limit, offset=offset)
    response.headers["X-Total-Count"] = str(total)
    return {"items": items, "total": total, "limit": limit, "offset": offset}

@router.post("", response_model=TaskOut, status_code=201)
def create_task(data: TaskCreate, service: TaskService = Depends(get_service)):
    return service.create(data)

@router.get("/{task_id}", response_model=TaskOut)
def get_task(task_id: int, service: TaskService = Depends(get_service)):
    return service.get(task_id)

@router.patch("/{task_id}", response_model=TaskOut)
def update_task(task_id: int, data: TaskUpdate, service: TaskService = Depends(get_service)):
    return service.update(task_id, data)

@router.delete("/{task_id}", status_code=204)
def delete_task(task_id: int, service: TaskService = Depends(get_service)):
    service.delete(task_id)
    return Response(status_code=204)