from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from enum import Enum


class TaskStatus(str, Enum):
    """Enum for task status filter options."""
    all = "all"
    pending = "pending"
    completed = "completed"


class TaskSort(str, Enum):
    """Enum for task sorting options."""
    created = "created"
    title = "title"


class TaskBase(BaseModel):
    """Base model for task with common fields."""
    title: str
    description: Optional[str] = None
    completed: bool = False


class TaskCreate(TaskBase):
    """Model for creating a new task."""
    title: str
    # user_id will be set from JWT token, not from request body


class TaskUpdate(BaseModel):
    """Model for updating an existing task."""
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None


class TaskToggleComplete(BaseModel):
    """Model for toggling task completion status (minimal for PATCH endpoint)."""
    pass  # PATCH endpoint doesn't need a body for toggle


class TaskOut(TaskBase):
    """Model for task response with additional fields."""
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime


class TaskList(BaseModel):
    """Model for task list response."""
    tasks: List[TaskOut]


class FilterQueryParams(BaseModel):
    """Model for query parameters for filtering and sorting tasks."""
    status: TaskStatus = TaskStatus.all
    sort: TaskSort = TaskSort.created
    limit: int = 50
    offset: int = 0


class ErrorResponse(BaseModel):
    """Model for error responses."""
    detail: str