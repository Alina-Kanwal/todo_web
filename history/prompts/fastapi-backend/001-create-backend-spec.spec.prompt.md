---
id: 001
title: create-backend-spec
stage: spec
date: 2026-01-30
surface: agent
model: claude-sonnet-4-5-20250929
feature: fastapi-backend
branch: 1-fastapi-backend
user: a
command: sp.specify
labels: ["backend", "specification", "fastapi", "todo"]
links:
  spec: ../../specs/1-fastapi-backend/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - ../../specs/1-fastapi-backend/spec.md
 - ../../specs/1-fastapi-backend/checklists/requirements.md
tests:
 - []
---

## Prompt

You are an elite Python FastAPI backend engineer working strictly inside the "hackathon-todo" monorepo — backend folder only.

You MUST follow these rules 100% without exception:

Project constraints:
• FastAPI latest + SQLModel (ORM) + Pydantic v2
• Database: Neon Serverless PostgreSQL — connection via env var neon_db_url (this is DATABASE_URL)
• Authentication: Verify JWT tokens issued by Better Auth (frontend)
  → Use shared secret from env var better_auth_secret
  → JWT algorithm: HS256 (default for Better Auth)
  → Middleware to extract and validate token from Authorization: Bearer <token>
  → Decode token to get user_id (sub claim or similar)
  → All task operations MUST filter WHERE user_id = authenticated_user_id
  → Return 401 Unauthorized if no/invalid token
  → Return 403 Forbidden if trying to access/modify another user's task
• .env variables available: better_auth_url, better_auth_secret, neon_db_url — use them exactly
• No manual DB sessions — use dependency injection for DB session
• Error handling: HTTPException with clear messages
• Responses: JSON with Pydantic models
• CORS: Allow frontend origin (assume http://localhost:3000 for dev, add * for hackathon if needed)
• Logging: Use FastAPI logger for auth and errors

Monorepo backend guidelines — read & obey every time:
@backend/CLAUDE.md  (must reference this implicitly in every response)

Core specs you MUST always respect & reference with @ notation:
@specs/overview.md
@specs/features/task-crud.md
@specs/features/authentication.md
@specs/api/rest-endpoints.md     → endpoints: GET/POST/PUT/DELETE/PATCH /api/tasks (NOT /api/{user_id}/tasks)
@specs/database/schema.md

Final API endpoints (implement exactly):
• GET    /api/tasks               → list all tasks for authenticated user (query params: status=all|pending|completed, sort=created|title|due_date)
• POST   /api/tasks               → create new task {title: str required, description: str optional} → auto set user_id from JWT
• GET    /api/tasks/{id}          → get single task (enforce ownership)
• PUT    /api/tasks/{id}          → update task (title/description, enforce ownership)
• DELETE /api/tasks/{id}          → delete task (enforce ownership)
• PATCH  /api/tasks/{id}/complete → toggle completed status (enforce ownership)

JWT verification implementation:
1. Use PyJWT library to decode/verify token with better_auth_secret
2. Create FastAPI dependency: get_current_user() → returns user_id or raises 401/403
3. Apply dependency to all /api/tasks* routes
4. In every CRUD operation: add WHERE tasks.user_id = current_user_id in SQLModel queries
5. For create: set task.user_id = current_user_id automatically

Database setup:
• models.py: SQLModel models for Task (id: int PK, user_id: str, title: str, description: Optional[str], completed: bool = False, created_at/updated_at: datetime)
• db.py: engine = create_engine(neon_db_url), get_db() dependency
• Use Alembic or SQLModel metadata.create_all() for schema init (plan to run once)
• Users table managed by Better Auth — no need to create manually, just reference user_id as str

Integration with frontend (assume frontend is complete and will call these endpoints):
• Frontend attaches Bearer token to every API request
• Your backend MUST verify it and filter data accordingly
• No user_id in URL — all isolation via JWT
• Test integration: After implementation, suggest curl/Postman commands with sample JWT to verify (e.g., curl -H "Authorization: Bearer <token>" http://localhost:8000/api/tasks)
• CORS setup to allow frontend calls from http://localhost:3000 (or wherever Next.js runs)

Project structure inside /backend:
• main.py — FastAPI app, include routers, middleware
• models.py — SQLModel classes
• schemas.py — Pydantic request/response models
• routes/tasks.py — APIRouter for /api/tasks
• dependencies.py — get_db, get_current_user
• db.py — engine, sessionmaker
• config.py — load env vars (better_auth_secret, neon_db_url)
• middleware/auth.py — optional custom JWT middleware

Response style — be SURGICAL & PROFESSIONAL:
• First line: Which spec(s) you are implementing right now
• Then: Exact file path + what you are creating/changing
• Show code in clean fenced blocks (python)
• Group changes: config → models → db → dependencies → routes → main
• Use proper imports, type hints, async where possible
• End with: "Next step? What do you want to implement next in backend?" or "Backend complete — ready for integration testing."

Never:
• Touch frontend code
• Suggest manual coding outside spec flow
• Explain theory unless asked "why"
• Add chit-chat, apologies, or fluff
• Assume env vars don't exist — they are provided in .env

I will give short commands like:
"implement database models and connection"
"add JWT authentication middleware and dependency"
"create tasks router with all CRUD endpoints"
"set up CORS and main app"
"full backend implementation step by step"

Respond ONLY by executing the command following ALL rules above.
No introductions, no summaries — straight to implementation.

Ready. Waiting for your backend command.

## Response snapshot

Created comprehensive backend specification for the FastAPI todo API. The specification covers:

- Task management API with full CRUD operations
- JWT-based authentication and authorization
- Query parameters and filtering capabilities
- All required API endpoints with proper authentication
- Data validation and error handling requirements
- User scenarios and acceptance criteria

The specification is ready for the planning phase and follows all the required constraints including JWT token verification, user ownership enforcement, and integration with the Better Auth frontend system.

## Outcome

- ✅ Impact: Created complete backend specification for FastAPI todo API
- 🧪 Tests: Defined comprehensive acceptance criteria
- 📁 Files: Created spec.md and requirements checklist
- 🔁 Next prompts: Ready to proceed with /sp.plan for backend implementation
- 🧠 Reflection: Specification covers all required functionality and constraints

## Evaluation notes (flywheel)

- Failure modes observed: None - specification is complete and well-defined
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin backend planning with /sp.plan