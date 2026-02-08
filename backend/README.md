# Todo Backend API

This is the backend API for the hackathon-todo application, built with FastAPI and SQLModel.

## Features

- Task management API with full CRUD operations
- JWT-based authentication using Better Auth
- User isolation - each user can only access their own tasks
- Filtering and sorting capabilities
- Comprehensive error handling

## Tech Stack

- FastAPI - Modern, fast web framework for building APIs with Python
- SQLModel - SQL databases with Python, combining SQLAlchemy and Pydantic
- Pydantic - Data validation and settings management
- PyJWT - JSON Web Token implementation in Python
- Neon Serverless PostgreSQL - Cloud-native PostgreSQL database

## Setup

1. Clone the repository
2. Navigate to the backend directory
3. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Copy the environment file:
   ```bash
   cp .env.example .env
   ```
6. Update the environment variables in `.env` with your actual values
7. Run the application:
   ```bash
   uvicorn main:app --reload
   ```

## API Endpoints

### Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Task Management
- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion status

## Environment Variables

- `NEON_DB_URL` - PostgreSQL connection string for Neon Serverless
- `BETTER_AUTH_SECRET` - Shared secret for verifying JWT tokens from Better Auth

## Development

The project follows these conventions:
- Use Pydantic models for request/response validation
- Use SQLModel for database models and queries
- Apply authentication dependencies to protected endpoints
- Handle errors gracefully with appropriate HTTP status codes