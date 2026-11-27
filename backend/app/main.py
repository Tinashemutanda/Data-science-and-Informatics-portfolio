
from fastapi import Depends, FastAPI, HTTPException, Request, status
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import select, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from .config import settings
from .db import get_session
from .models import Project, Skill
from .schemas import (
    ProjectRead,
    ProjectCreate,
    ProjectUpdate,
    SkillRead,
)
from .auth import (
    verify_admin_password,
    create_access_token,
    require_admin,
)


app = FastAPI(
    title="Portfolio API",
    description="Backend for my Data Science and Informatics portfolio",
    version="0.1.0",
)

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in settings.cors_origins.split(",")
        if origin.strip()
    ],
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)


# -------------------------
# Health checks
# -------------------------

@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/ready")
async def ready(
    session: AsyncSession = Depends(get_session),
):
    await session.execute(text("SELECT 1"))
    return {"status": "ready"}


# -------------------------
# Public portfolio endpoints
# -------------------------

@app.get(
    "/api/projects",
    response_model=list[ProjectRead],
)
async def get_projects(
    session: AsyncSession = Depends(get_session),
):
    result = await session.scalars(
        select(Project)
        .where(Project.published.is_(True))
        .order_by(Project.id.desc())
    )
    return result.all()


@app.get(
    "/api/skills",
    response_model=list[SkillRead],
)
async def get_skills(
    session: AsyncSession = Depends(get_session),
):
    result = await session.scalars(
        select(Skill).order_by(Skill.category, Skill.name)
    )
    return result.all()


# -------------------------
# Admin authentication
# -------------------------

class AdminLoginRequest(BaseModel):
    username: str
    password: str


class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


@app.post(
    "/api/admin/login",
    response_model=AdminLoginResponse,
)
@limiter.limit("5/minute")
def admin_login(
    request: Request,
    credentials: AdminLoginRequest,
):
    valid_username = (
        credentials.username == settings.admin_username
    )

    try:
        valid_password = verify_admin_password(
            credentials.password
        )
    except ValueError:
        valid_password = False

    if not (valid_username and valid_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    return AdminLoginResponse(
        access_token=create_access_token()
    )


# -------------------------
# Protected admin endpoints
# -------------------------

@app.get("/api/admin/me")
def get_current_admin(
    username: str = Depends(require_admin),
):
    return {
        "username": username,
        "role": "admin",
        "authenticated": True,
    }


# -------------------------
# Admin project management
# -------------------------

@app.post(
    "/api/admin/projects",
    response_model=ProjectRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_project(
    project_data: ProjectCreate,
    username: str = Depends(require_admin),
    session: AsyncSession = Depends(get_session),
):
    new_project = Project(
        slug=project_data.slug,
        title=project_data.title,
        summary=project_data.summary,
        methods=project_data.methods,
        repository_url=project_data.repository_url,
        demo_url=project_data.demo_url,
        published=False,
    )

    session.add(new_project)

    try:
        await session.commit()
        await session.refresh(new_project)

    except IntegrityError:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A project with this slug already exists",
        )

    return new_project


@app.get(
    "/api/admin/projects",
    response_model=list[ProjectRead],
)
async def list_admin_projects(
    username: str = Depends(require_admin),
    session: AsyncSession = Depends(get_session),
):
    result = await session.scalars(
        select(Project).order_by(Project.id.desc())
    )

    return result.all()


# -------------------------
# Edit and publish projects
# -------------------------

@app.patch(
    "/api/admin/projects/{project_id}",
    response_model=ProjectRead,
)
async def update_project(
    project_id: int,
    project_data: ProjectUpdate,
    username: str = Depends(require_admin),
    session: AsyncSession = Depends(get_session),
):
    project = await session.get(Project, project_id)

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    update_data = project_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(project, field, value)

    try:
        await session.commit()
        await session.refresh(project)

    except IntegrityError:
        await session.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A project with this slug already exists",
        )

    return project


# -------------------------
# Delete projects
# -------------------------

@app.delete(
    "/api/admin/projects/{project_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_project(
    project_id: int,
    username: str = Depends(require_admin),
    session: AsyncSession = Depends(get_session),
):
    project = await session.get(Project, project_id)

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    # Delete related case studies first
    # to avoid foreign-key constraint errors.
    for case_study in await session.run_sync(
        lambda sync_session: list(project.case_studies)
    ):
        await session.delete(case_study)

    await session.delete(project)
    await session.commit()

