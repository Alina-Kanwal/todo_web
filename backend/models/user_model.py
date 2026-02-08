from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional
import uuid


class UserBase(SQLModel):
    email: str = Field(unique=True, nullable=False)
    name: Optional[str] = Field(default=None)


class User(UserBase, table=True):
    """
    User model for the application.
    """
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    hashed_password: str = Field(nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = Field(default=True)

    # Add any additional fields as needed


class UserCreate(UserBase):
    """
    Model for creating a new user.
    """
    password: str


class UserUpdate(SQLModel):
    """
    Model for updating user information.
    """
    name: Optional[str] = None
    email: Optional[str] = None


class UserOut(UserBase):
    """
    Model for returning user information (excluding sensitive data).
    """
    id: str
    created_at: datetime
    updated_at: datetime
    is_active: bool