from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    course_id: int
    description: str | None = None
    due_at: datetime | None = None
    status: Literal["todo", "in_progress", "done"] = "todo"

class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    due_at: datetime | None = None
    status: Literal["todo", "in_progress", "done"] | None = None

class TaskOut(BaseModel):
    id: int
    title: str
    description: str | None
    status: str
    due_at: datetime | None
    course_id: int
    created_at: datetime
    updated_at: datetime
    model_config = {"from_attributes": True}

class TaskList(BaseModel):
    items: list[TaskOut]
    total: int
    limit: int
    offset: int