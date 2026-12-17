from pydantic import BaseModel, Field


class CourseCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    code: str = Field(min_length=1, max_length=32)


class CourseOut(BaseModel):
    id: int
    title: str
    code: str

    model_config = {"from_attributes": True}