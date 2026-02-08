# Backend Implementation Plan — Phase II Todo Web App

## 1. Project Setup & Structure
- Root files to create/modify in /backend
  - requirements.txt - Python dependencies
  - .env.example - Environment variable template
  - .gitignore - Python/development ignores
  - README.md - Backend documentation
- Folder structure inside /backend
  - /models - SQLModel definitions
  - /schemas - Pydantic request/response models
  - /routes - API route definitions
  - /database - Database connection and session
  - /auth - Authentication and JWT handling
  - /config - Configuration loading
  - /utils - Utility functions
- Key config files
  - requirements.txt with all needed packages
  - .env.example showing required environment variables
  - pyproject.toml if using Poetry (but pip/requirements.txt approach preferred)

## 2. Environment & Configuration
- .env variables to use: neon_db_url, better_auth_secret, better_auth_url (reference but not used directly in backend)
- Config loading using pydantic-settings with BaseSettings
- CORS configuration allowing frontend origin localhost:3000 and production domain
- Environment validation to ensure required variables exist at startup

## 3. Database Foundation
- models.py — SQLModel Task model with fields: id (int, PK), user_id (str), title (str), description (Optional[str]), completed (bool = False), created_at (datetime), updated_at (datetime)
- db.py — Engine creation with neon_db_url from environment, session dependency generator
- Schema initialization using SQLModel's metadata.create_all() approach
- Indexes on user_id and created_at for efficient querying per @specs/database/schema.md

## 4. Authentication & Security Foundation
- dependencies.py — get_current_user dependency function
- JWT verification logic using PyJWT to decode/verify with better_auth_secret from environment
- Token claims expected: sub field containing user identifier
- Custom exceptions: credentials_exception (401) and forbidden_exception (403)
- Per-route dependency application rather than global middleware for fine-grained control

## 5. API Schemas (Pydantic Models)
- schemas.py containing:
  - TaskCreate: title (required), description (optional)
  - TaskUpdate: title (optional), description (optional), completed (optional)
  - TaskToggleComplete: empty model or minimal for PATCH endpoint
  - TaskOut: id, user_id, title, description, completed, created_at, updated_at (response model)
  - TaskList: List[TaskOut] for collection responses
  - FilterQueryParams: status (all|pending|completed), sort (created|title), limit, offset

## 6. Tasks Router & Endpoints
- routes/tasks.py — APIRouter with prefix="/api/tasks"
- Implement exactly these endpoints (from @specs/api/rest-endpoints.md):
  • GET /api/tasks (with query params: status, sort, limit, offset) - return user's tasks only
  • POST /api/tasks - create task with user_id from JWT
  • GET /api/tasks/{id} - get specific task with ownership validation
  • PUT /api/tasks/{id} - update task with ownership validation
  • DELETE /api/tasks/{id} - delete task with ownership validation
  • PATCH /api/tasks/{id}/complete - toggle completion with ownership validation
- All endpoints protected with get_current_user dependency
- Automatic user_id filtering and ownership checks in each operation

## 7. Main Application Setup
- main.py with:
  - FastAPI app instantiation with proper title, description, version
  - Include tasks router
  - Add CORS middleware with allowed origins
  - Health check endpoint at /api/health for monitoring
  - Lifespan event handler for database connection lifecycle

## 8. Error Handling & Responses
- Global exception handlers for HTTPException, ValidationError, custom auth exceptions
- Consistent error response shape: {"detail": str, "code": optional_error_code}
- Validation errors from Pydantic automatically formatted consistently
- Custom HTTP 401, 403, 404, 422 responses for authentication/authorization issues

## 9. Dependencies & Packages
- Exact list of packages to install:
  - fastapi==0.104.1
  - uvicorn[standard]==0.24.0
  - sqlmodel==0.0.16
  - pydantic==2.5.0
  - pydantic-settings==2.1.0
  - pyjwt==2.8.0
  - python-dotenv==1.0.0
  - psycopg2-binary==2.9.9
  - python-multipart==0.0.6
  - typing-extensions==4.8.0

## 10. Integration with Frontend
- How frontend will call: Authorization header with Bearer token, JSON request/response bodies
- Sample curl/Postman commands for testing each endpoint with example JWT
- Verification steps: ensure 401 without token, 403 for wrong ownership, proper data isolation
- CORS verification: test requests from frontend origin work properly
- Running both: backend on port 8000, frontend on port 3000 (standard Next.js)

## 11. Implementation Order (recommended sequence)
1. → 2. → 3. → 4. → 5. → 6. → 7. → 8. (Sequential implementation ensuring each builds on the previous)

## 12. Testing & Validation Checklist
- Unit tests for JWT verification logic
- Integration tests for each endpoint with mocked authentication
- Manual verification: create user, login, create tasks, verify isolation
- End-to-end test: login on frontend → create task → verify only own tasks visible