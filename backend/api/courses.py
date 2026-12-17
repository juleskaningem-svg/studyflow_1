from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend.repository.course import CourseRepository
from backend.schemas.course import CourseCreate, CourseOut

router = APIRouter(prefix="/api/courses", tags=["courses"])


@router.get("", response_model=list[CourseOut])
def list_courses(db: Session = Depends(get_db)):
    return CourseRepository(db).list()


@router.post("", response_model=CourseOut, status_code=201)
def create_course(data: CourseCreate, db: Session = Depends(get_db)):
    repo = CourseRepository(db)
    if any(c.code == data.code for c in repo.list()):
        raise HTTPException(status_code=409, detail="Course code already exists")
    return repo.create(**data.model_dump())