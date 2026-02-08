from pydantic_settings import BaseSettings
from typing import Optional
from pydantic import Field


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    """
    # Database settings
    database_url: str = Field(default="sqlite:///./todo_app.db", validation_alias="NEON_DB_URL")
    database_echo: bool = Field(default=False, validation_alias="DATABASE_ECHO")

    # Better Auth settings - using the same secret for JWT validation
    better_auth_secret: str = Field(default="your-super-secret-jwt-key-here-make-it-long-and-random-for-development", validation_alias="BETTER_AUTH_SECRET")
    better_auth_url: str = Field(default="http://localhost:3000", validation_alias="BETTER_AUTH_URL")

    # Application settings
    app_name: str = "Todo Backend API"
    app_version: str = "1.0.0"
    debug: bool = Field(default=False, validation_alias="DEBUG")

    model_config = {"env_file": ".env", "case_sensitive": True}


# Singleton settings instance
_settings: Optional[Settings] = None


def get_settings() -> Settings:
    """
    Get the application settings instance.

    Returns:
        Settings: The application settings
    """
    global _settings
    if _settings is None:
        _settings = Settings()

        # Use defaults if environment variables are not set
        if not _settings.database_url:
            _settings.database_url = "sqlite:///./todo_app.db"
        if not _settings.better_auth_secret:
            _settings.better_auth_secret = "your-super-secret-jwt-key-here-make-it-long-and-random-for-development"

    return _settings