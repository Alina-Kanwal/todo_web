from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List, Optional
from sqlmodel import Session, select
from database.db import get_session
from auth.dependencies import get_current_user
from models.task_model import Task, TaskCreate, TaskUpdate
from schemas.task_schemas import (
    TaskOut, TaskCreate as TaskCreateSchema,
    TaskUpdate as TaskUpdateSchema,
    TaskStatus, TaskSort, FilterQueryParams
)
from datetime import datetime


router = APIRouter()


@router.get("/tasks", response_model=List[TaskOut])
def get_tasks(
    status_filter: TaskStatus = Query(TaskStatus.all, description="Filter tasks by completion status"),
    sort: TaskSort = Query(TaskSort.created, description="Sort tasks by creation date or title"),
    limit: int = Query(50, ge=1, le=100, description="Limit number of tasks returned"),
    offset: int = Query(0, ge=0, description="Offset for pagination"),
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get all tasks for the authenticated user with optional filtering and sorting.

    Args:
        status_filter: Filter by completion status (all, pending, completed)
        sort: Sort by creation date or title
        limit: Maximum number of tasks to return
        offset: Number of tasks to skip
        current_user_id: ID of the authenticated user
        session: Database session

    Returns:
        List of tasks for the authenticated user
    """
    # Build the query with user_id filter
    query = select(Task).where(Task.user_id == current_user_id)

    # Apply status filter
    if status_filter == TaskStatus.pending:
        query = query.where(Task.completed == False)
    elif status_filter == TaskStatus.completed:
        query = query.where(Task.completed == True)

    # Apply sorting
    if sort == TaskSort.title:
        query = query.order_by(Task.title)
    else:  # default to created date
        query = query.order_by(Task.created_at.desc())

    # Apply pagination
    query = query.offset(offset).limit(limit)

    tasks = session.exec(query).all()
    return tasks


@router.post("/tasks", response_model=TaskOut, status_code=status.HTTP_201_CREATED)
def create_task(
    task_data: TaskCreateSchema,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user.

    Args:
        task_data: Task data from request body
        current_user_id: ID of the authenticated user
        session: Database session

    Returns:
        The created task
    """
    # Create a new Task instance with the authenticated user's ID
    task = Task(
        title=task_data.title,
        description=task_data.description,
        completed=False,  # New tasks are not completed by default
        user_id=current_user_id
    )

    session.add(task)
    session.commit()
    session.refresh(task)
    return task


@router.get("/tasks/{id}", response_model=TaskOut)
def get_task(
    id: int,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID with ownership validation.

    Args:
        id: Task ID
        current_user_id: ID of the authenticated user
        session: Database session

    Returns:
        The requested task
    """
    # Get the task by ID and verify ownership
    task = session.get(Task, id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Verify ownership
    if task.user_id != current_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied"
        )

    return task


@router.put("/tasks/{id}", response_model=TaskOut)
def update_task(
    id: int,
    task_update: TaskUpdateSchema,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update an existing task with ownership validation.

    Args:
        id: Task ID
        task_update: Updated task data
        current_user_id: ID of the authenticated user
        session: Database session

    Returns:
        The updated task
    """
    # Get the task by ID and verify ownership
    task = session.get(Task, id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Verify ownership
    if task.user_id != current_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied"
        )

    # Update task fields if provided in the request
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)

    # Update the timestamp
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)
    return task


@router.delete("/tasks/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    id: int,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a task with ownership validation.

    Args:
        id: Task ID
        current_user_id: ID of the authenticated user
        session: Database session
    """
    # Get the task by ID and verify ownership
    task = session.get(Task, id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Verify ownership
    if task.user_id != current_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied"
        )

    session.delete(task)
    session.commit()
    return


@router.patch("/tasks/{id}/complete", response_model=TaskOut)
def toggle_task_completion(
    id: int,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a task with ownership validation.

    Args:
        id: Task ID
        current_user_id: ID of the authenticated user
        session: Database session

    Returns:
        The updated task with toggled completion status
    """
    # Get the task by ID and verify ownership
    task = session.get(Task, id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Verify ownership
    if task.user_id != current_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied"
        )

    # Toggle the completion status
    task.completed = not task.completed
    task.updated_at = datetime.utcnow()

    session.add(task)
    session.commit()
    session.refresh(task)
    return task