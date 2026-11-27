
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pwdlib import PasswordHash

from app.config import settings


password_hasher = PasswordHash.recommended()
bearer_scheme = HTTPBearer()


def verify_admin_password(password: str) -> bool:
    return password_hasher.verify(
        password,
        settings.admin_password_hash,
    )


def create_access_token() -> str:
    now = datetime.now(timezone.utc)

    payload = {
        "sub": settings.admin_username,
        "iat": now,
        "exp": now + timedelta(minutes=30),
    }

    return jwt.encode(
        payload,
        settings.jwt_secret_key,
        algorithm="HS256",
    )


def require_admin(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
) -> str:
    try:
        payload = jwt.decode(
            credentials.credentials,
            settings.jwt_secret_key,
            algorithms=["HS256"],
            options={"require": ["exp", "iat", "sub"]},
        )

        username = payload.get("sub")

        if username != settings.admin_username:
            raise ValueError("Invalid administrator")

        return username

    except (jwt.InvalidTokenError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )


