"""
Basic tests for the tasks API endpoints.
These tests would normally be run with pytest.
"""

import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool
from unittest.mock import patch
from datetime import datetime

from main import app
from database.db import get_session
from models.task_model import Task


# Setup a test database
@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool
    )
    SQLModel.metadata.create_all(bind=engine)
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture(session: Session):
    def get_session_override():
        return session

    app.dependency_overrides[get_session] = get_session_override
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()


def test_create_task(client: TestClient):
    """Test creating a task with mock authentication."""

    # Mock the JWT verification to return a test user ID
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.post(
            "/api/tasks",
            json={"title": "Test Task", "description": "Test Description"},
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 201
        data = response.json()
        assert data["title"] == "Test Task"
        assert data["description"] == "Test Description"
        assert data["user_id"] == "test_user_123"
        assert data["completed"] is False


def test_get_tasks(client: TestClient, session: Session):
    """Test getting tasks with mock authentication."""

    # Add a test task to the database
    task = Task(
        title="Test Task",
        description="Test Description",
        completed=False,
        user_id="test_user_123"
    )
    session.add(task)
    session.commit()
    session.refresh(task)

    # Mock the JWT verification
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.get(
            "/api/tasks",
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 200
        data = response.json()
        assert len(data) >= 1
        # Find our test task in the response
        test_task = next((t for t in data if t["id"] == task.id), None)
        assert test_task is not None
        assert test_task["title"] == "Test Task"


def test_get_task_by_id(client: TestClient, session: Session):
    """Test getting a specific task by ID with mock authentication."""

    # Add a test task to the database
    task = Task(
        title="Test Task",
        description="Test Description",
        completed=False,
        user_id="test_user_123"
    )
    session.add(task)
    session.commit()
    session.refresh(task)

    # Mock the JWT verification
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.get(
            f"/api/tasks/{task.id}",
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 200
        data = response.json()
        assert data["title"] == "Test Task"
        assert data["id"] == task.id


def test_update_task(client: TestClient, session: Session):
    """Test updating a task with mock authentication."""

    # Add a test task to the database
    task = Task(
        title="Original Task",
        description="Original Description",
        completed=False,
        user_id="test_user_123"
    )
    session.add(task)
    session.commit()
    session.refresh(task)

    # Mock the JWT verification
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.put(
            f"/api/tasks/{task.id}",
            json={
                "title": "Updated Task",
                "description": "Updated Description",
                "completed": True
            },
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 200
        data = response.json()
        assert data["title"] == "Updated Task"
        assert data["description"] == "Updated Description"
        assert data["completed"] is True


def test_toggle_task_completion(client: TestClient, session: Session):
    """Test toggling task completion with mock authentication."""

    # Add a test task to the database
    task = Task(
        title="Test Task",
        description="Test Description",
        completed=False,
        user_id="test_user_123"
    )
    session.add(task)
    session.commit()
    session.refresh(task)

    # Mock the JWT verification
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.patch(
            f"/api/tasks/{task.id}/complete",
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 200
        data = response.json()
        assert data["completed"] is True  # Should be toggled from False to True


def test_delete_task(client: TestClient, session: Session):
    """Test deleting a task with mock authentication."""

    # Add a test task to the database
    task = Task(
        title="Test Task to Delete",
        description="Test Description",
        completed=False,
        user_id="test_user_123"
    )
    session.add(task)
    session.commit()
    session.refresh(task)

    # Mock the JWT verification
    with patch("auth.jwt_utils.get_user_id_from_token", return_value="test_user_123"):
        response = client.delete(
            f"/api/tasks/{task.id}",
            headers={"Authorization": "Bearer fake_token"}
        )

        assert response.status_code == 204

        # Verify the task was deleted
        response = client.get(
            f"/api/tasks/{task.id}",
            headers={"Authorization": "Bearer fake_token"}
        )
        assert response.status_code == 404


def test_authentication_required(client: TestClient):
    """Test that authentication is required for all endpoints."""

    # Try to access endpoints without authentication
    endpoints_to_test = [
        ("GET", "/api/tasks"),
        ("POST", "/api/tasks", {"title": "Test"}),
        ("GET", "/api/tasks/1"),
        ("PUT", "/api/tasks/1", {"title": "Updated"}),
        ("DELETE", "/api/tasks/1"),
        ("PATCH", "/api/tasks/1/complete")
    ]

    for test_case in endpoints_to_test:
        method = test_case[0]
        url = test_case[1]
        json_data = test_case[2] if len(test_case) > 2 else None

        if method == "GET" or method == "DELETE":
            response = client.request(method, url)
        else:
            response = client.request(method, url, json=json_data)

        # Should return 401 for unauthorized access
        assert response.status_code in [401, 422], f"Endpoint {url} should require authentication"