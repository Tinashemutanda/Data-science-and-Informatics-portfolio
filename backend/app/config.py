
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Database configuration
    database_url: str = "postgresql+asyncpg://portfolio:portfolio@localhost:5432/portfolio"
    cors_origins: str = "http://localhost:3000"

    # Admin authentication
    admin_username: str = "admin"
    jwt_secret_key: str
    admin_password_hash: str

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
