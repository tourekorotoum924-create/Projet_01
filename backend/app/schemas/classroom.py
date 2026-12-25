from pydantic import Field

from app.schemas.base import BaseSchema

MAX_COURSES_PER_CLASSROOM = 20


class ClassroomCreate(BaseSchema):
    name: str = Field(min_length=1, max_length=100)
    description: str = Field(default="", max_length=500)
    # Cours suivis par la classe : ceux du formateur, ou des cours publiés du catalogue
    course_ids: list[str] = Field(default_factory=list, max_length=MAX_COURSES_PER_CLASSROOM)


class ClassroomUpdate(BaseSchema):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    description: str | None = Field(default=None, max_length=500)
    course_ids: list[str] | None = Field(default=None, max_length=MAX_COURSES_PER_CLASSROOM)
    archived: bool | None = None  # une classe archivée n'accepte plus de nouveaux élèves


class ClassroomJoin(BaseSchema):
    # Le code est affiché par l'enseignant : espaces et tirets sont tolérés à la saisie
    code: str = Field(min_length=4, max_length=20)
