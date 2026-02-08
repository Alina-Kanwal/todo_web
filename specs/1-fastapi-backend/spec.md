# Backend Specification: FastAPI Todo API

## Overview
This specification defines the backend API for the hackathon-todo application. The backend is a FastAPI application that provides task management capabilities with JWT-based authentication. The API will handle all task-related operations and enforce user ownership through JWT token validation.

## Features

### Task Management API
- Create new tasks with title and optional description
- Retrieve all tasks for the authenticated user
- Retrieve a specific task with ownership enforcement
- Update existing tasks with ownership enforcement
- Delete tasks with ownership enforcement
- Toggle task completion status with ownership enforcement

### Authentication & Authorization
- Verify JWT tokens issued by Better Auth frontend
- Extract user_id from JWT payload for ownership enforcement
- Return 401 Unauthorized for invalid/missing tokens
- Return 403 Forbidden when attempting to access another user's tasks

### Query Parameters & Filtering
- Filter tasks by completion status (all, pending, completed)
- Sort tasks by various criteria (created date, title)
- Pagination support for large datasets

## Functional Requirements

### API Endpoints
- **GET /api/tasks** - Retrieve all tasks for authenticated user with optional filtering and sorting
- **POST /api/tasks** - Create a new task with title (required) and description (optional)
- **GET /api/tasks/{id}** - Retrieve a specific task with ownership validation
- **PUT /api/tasks/{id}** - Update a task with ownership validation
- **DELETE /api/tasks/{id}** - Delete a task with ownership validation
- **PATCH /api/tasks/{id}/complete** - Toggle task completion status with ownership validation

### Authentication Requirements
- All API endpoints require a valid JWT token in Authorization header (Bearer token)
- Token must be verified using the shared Better Auth secret
- User identity must be extracted from JWT payload for ownership checks
- All task operations must filter by authenticated user's ID

### Data Validation
- Task title is required and must be a non-empty string
- Task description is optional with maximum length validation
- Task ID must be a valid identifier format
- All inputs must be sanitized to prevent injection attacks

### Error Handling
- Return appropriate HTTP status codes (401, 403, 404, 422, 500)
- Provide meaningful error messages in JSON format
- Log authentication failures and system errors
- Graceful handling of database connection issues

### Response Format
- All responses in JSON format
- Consistent structure for success and error responses
- Proper pagination metadata when applicable
- ISO 8601 formatted timestamps

## User Scenarios & Testing

### Scenario 1: User Creates a New Task
- User authenticates and receives JWT token
- User sends POST request to /api/tasks with valid title
- System validates token and creates task with user's ID
- System returns created task with 201 status

### Scenario 2: User Views Their Tasks
- User sends GET request to /api/tasks with valid JWT
- System validates token and retrieves user's tasks only
- System returns list of tasks filtered by user ID

### Scenario 3: User Attempts to Access Another User's Task
- User sends GET request to /api/tasks/{other_user_task_id} with valid JWT
- System validates token and checks task ownership
- System returns 403 Forbidden error

### Scenario 4: User Updates Their Task
- User sends PUT request to /api/tasks/{id} with updated data
- System validates token and ownership
- System updates the task and returns updated task data

### Scenario 5: User Toggles Task Completion
- User sends PATCH request to /api/tasks/{id}/complete
- System validates token and ownership
- System toggles completion status and returns updated task

## Success Criteria

### Performance
- API responds to 95% of requests within 500ms
- Supports 100 concurrent users performing task operations
- Handles up to 10,000 tasks per user efficiently

### Reliability
- 99.9% uptime during business hours
- Zero data loss during normal operations
- Proper error recovery mechanisms in place

### Security
- 100% of API requests properly validated for authentication
- 100% enforcement of user ownership on all operations
- No unauthorized access to other users' data

### Usability
- All API endpoints return consistent, documented responses
- Error messages are clear and actionable
- All functionality accessible through documented endpoints

## Key Entities

### Task Entity
- **id**: Unique identifier for the task
- **user_id**: Identifier of the user who owns the task
- **title**: Required text content of the task
- **description**: Optional additional details about the task
- **completed**: Boolean indicating completion status
- **created_at**: Timestamp when task was created
- **updated_at**: Timestamp when task was last modified

### User Identity
- **user_id**: Unique identifier extracted from JWT token
- **token_validation**: Process to verify JWT authenticity
- **ownership_enforcement**: Mechanism to ensure users only access their own data

## Constraints & Assumptions

### Technical Constraints
- Database is Neon Serverless PostgreSQL accessed via environment variable
- Authentication is handled by Better Auth frontend with shared JWT secret
- All user identity management is handled by Better Auth (no custom user table needed)
- Frontend handles attaching Authorization header to all API requests

### Assumptions
- Better Auth JWT tokens use HS256 algorithm
- Better Auth provides user_id in JWT payload (likely in 'sub' claim)
- Frontend will consistently send Bearer tokens in Authorization header
- CORS configuration allows requests from frontend origin (localhost:3000)
- Environment variables (better_auth_secret, neon_db_url) will be properly configured

### Security Assumptions
- JWT secret is properly secured and not exposed
- Database connection uses SSL when deployed
- No direct user ID manipulation in URL parameters - all from JWT
- Authentication is required for all task operations

## Dependencies

### External Dependencies
- Better Auth service for JWT token issuance
- Neon Serverless PostgreSQL database
- Frontend application that sends authenticated requests

### Internal Dependencies
- FastAPI framework for API routing
- SQLModel for database modeling and ORM
- PyJWT for token verification
- Pydantic for request/response validation

## Acceptance Criteria

### Core Functionality
- [ ] Users can create tasks that are properly associated with their account
- [ ] Users can retrieve only their own tasks
- [ ] Users can update only their own tasks
- [ ] Users can delete only their own tasks
- [ ] Users can toggle completion status only for their own tasks
- [ ] Unauthenticated requests are rejected with 401
- [ ] Requests for other users' tasks are rejected with 403

### Error Handling
- [ ] Invalid JWT tokens are properly rejected
- [ ] Expired JWT tokens return appropriate error
- [ ] Malformed requests return 422 validation errors
- [ ] Non-existent task IDs return 404 errors
- [ ] Database errors are handled gracefully

### API Compliance
- [ ] All endpoints follow RESTful conventions
- [ ] Response formats are consistent across endpoints
- [ ] Query parameters work as specified
- [ ] HTTP status codes are correct for all scenarios