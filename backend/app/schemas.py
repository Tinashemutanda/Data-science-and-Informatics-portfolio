
from pydantic import BaseModel, ConfigDict, Field, model_validator


# ---------------------------------
# Portfolio project schemas
# ---------------------------------

class ProjectRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    title: str
    summary: str
    methods: list[str]
    repository_url: str | None
    demo_url: str | None
    published: bool


class ProjectCreate(BaseModel):
    slug: str = Field(
        min_length=3,
        max_length=120,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
    )
    title: str = Field(
        min_length=3,
        max_length=200,
    )
    summary: str = Field(
        min_length=10,
    )
    methods: list[str] = Field(default_factory=list)
    repository_url: str | None = Field(
        default=None,
        max_length=500,
    )
    demo_url: str | None = Field(
        default=None,
        max_length=500,
    )


class ProjectUpdate(BaseModel):
    slug: str | None = Field(
        default=None,
        min_length=3,
        max_length=120,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
    )
    title: str | None = Field(
        default=None,
        min_length=3,
        max_length=200,
    )
    summary: str | None = Field(
        default=None,
        min_length=10,
    )
    methods: list[str] | None = None
    repository_url: str | None = Field(
        default=None,
        max_length=500,
    )
    demo_url: str | None = Field(
        default=None,
        max_length=500,
    )
    published: bool | None = None

    @model_validator(mode="after")
    def validate_required_fields(self):
        required_fields = {
            "slug",
            "title",
            "summary",
            "methods",
            "published",
        }

        for field in required_fields:
            if (
                field in self.model_fields_set
                and getattr(self, field) is None
            ):
                raise ValueError(
                    f"{field} cannot be null"
                )

        return self


# ---------------------------------
# Skills schema
# ---------------------------------

class SkillRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    category: str
    evidence: str | None


# ---------------------------------
# Machine learning prediction schemas
# ---------------------------------

class PredictionRequest(BaseModel):
    sepal_length: float = Field(gt=0, le=20)
    sepal_width: float = Field(gt=0, le=20)
    petal_length: float = Field(gt=0, le=20)
    petal_width: float = Field(gt=0, le=20)


class PredictionResponse(BaseModel):
    class_name: str
    probabilities: dict[str, float]
    model_version: str
    source: str


# ---------------------------------
# Statistical analysis schema
# ---------------------------------

class DistributionResponse(BaseModel):
    bins: list[float]
    counts: list[int]
    mean: float
    std: float
    n: int
