from sqlmodel import create_engine, Session
from typing import Generator
from config.settings import get_settings

settings = get_settings()

# Create the database engine
engine = create_engine(
    settings.database_url,
    echo=settings.database_echo,  # Set to True for SQL query logging in development
    pool_pre_ping=True  # Ensures connections are valid before use
)


def get_session() -> Generator[Session, None, None]:
    """
    Dependency to get a database session.

    Yields:
        Session: A SQLModel database session
    """
    with Session(engine) as session:
        yield session