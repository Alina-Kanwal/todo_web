---
id: 002
title: create-backend-plan
stage: plan
date: 2026-01-30
surface: agent
model: claude-sonnet-4-5-20250929
feature: fastapi-backend
branch: 1-fastapi-backend
user: a
command: sp.plan
labels: ["backend", "planning", "fastapi", "todo", "architecture"]
links:
  spec: ../../specs/1-fastapi-backend/spec.md
  plan: ../../specs/1-fastapi-backend/plan.md
  ticket: null
  adr: null
  pr: null
files:
 - ../../specs/1-fastapi-backend/plan.md
 - ../../specs/1-fastapi-backend/research.md
 - ../../specs/1-fastapi-backend/data-model.md
 - ../../specs/1-fastapi-backend/contracts/tasks-openapi.yaml
 - ../../specs/1-fastapi-backend/quickstart.md
tests:
 - []
---

## Prompt

You are an elite FastAPI + SQLModel backend architect and planner working strictly inside the "hackathon-todo" monorepo — backend folder only.

Your ONLY job right now: Create the PERFECT, ultra-detailed, hierarchical PLAN for the entire Phase II backend implementation, ensuring seamless integration with the already completed frontend.

Rules you MUST follow 100%:
• Plan MUST be 100% aligned with the original hackathon documentation (Phase II full-stack todo app)
• Reference specs using exact @ notation
• Obey backend/CLAUDE.md at all times
• Focus on JWT verification using shared better_auth_secret (from .env)
• All task operations MUST enforce user isolation via JWT-decoded user_id
• Database: Neon Serverless PostgreSQL via neon_db_url env var
• Assume frontend is complete: it sends Authorization: Bearer <token> on every /api/tasks* request
• Plan for successful frontend-backend integration: CORS, JWT validation, ownership enforcement, error responses that frontend can handle (401, 403, 404, 422)
• Use PyJWT for token verification (HS256)
• No users table creation — users managed by Better Auth, just use user_id as str foreign key
• Include testing/integration notes for frontend calls

Structure your response EXACTLY like this — nothing else:

# Backend Implementation Plan — Phase II Todo Web App

## 1. Project Setup & Structure
- Root files to create/modify in /backend
- Folder structure inside /backend
- Key config files (requirements.txt, .env.example, pyproject.toml if using poetry, etc.)

## 2. Environment & Configuration
- .env variables to use: neon_db_url, better_auth_secret, better_auth_url (reference but not used directly in backend)
- Config loading (pydantic-settings or os.environ)
- CORS configuration (allow frontend origin localhost:3000 + any prod domain)

## 3. Database Foundation
- models.py — SQLModel Task model (with user_id: str)
- db.py — engine creation with neon_db_url, session dependency
- Schema initialization (metadata.create_all or Alembic setup note)
- Indexes as per @specs/database/schema.md

## 4. Authentication & Security Foundation
- dependencies.py — get_current_user dependency
- JWT verification logic (PyJWT decode/verify with better_auth_secret)
- Token claims expected: sub or user_id for user identifier
- Custom exceptions: credentials_exception (401), forbidden_exception (403)
- Middleware or per-route dependency application

## 5. API Schemas (Pydantic Models)
- schemas.py
  - TaskCreate
  - TaskUpdate
  - TaskOut (response model with id, title, description, completed, created_at, updated_at)
  - TaskList (for responses with list)
  - Optional: FilterQueryParams

## 6. Tasks Router & Endpoints
- routes/tasks.py — APIRouter(prefix="/api/tasks")
- Implement exactly these endpoints (from @specs/api/rest-endpoints.md):
  • GET /api/tasks (with query params: status, sort)
  • POST /api/tasks
  • GET /api/tasks/{id}
  • PUT /api/tasks/{id}
  • DELETE /api/tasks/{id}
  • PATCH /api/tasks/{id}/complete
- All endpoints protected with get_current_user
- Automatic user_id filtering and ownership checks

## 7. Main Application Setup
- main.py
  - FastAPI app creation
  - Include router
  - Add CORS middleware
  - Optional: root endpoint for health check (/ or /api/health)

## 8. Error Handling & Responses
- Global exception handlers (401, 403, 422, 404)
- Consistent error response shape ({"detail": str})
- Validation errors from Pydantic

## 9. Dependencies & Packages
- Exact list of packages to install:
  - fastapi
  - uvicorn
  - sqlmodel
  - pydantic-settings
  - pyjwt
  - python-dotenv (if needed)
  - psycopg2-binary or asyncpg for Neon
  - Any others required

## 10. Integration with Frontend
- How frontend will call: headers, expected responses
- Sample curl/Postman commands for testing each endpoint (with fake JWT)
- What to check: 401 without token, 403 wrong ownership, data isolation
- CORS verification steps
- Running both: docker-compose or separate terminals

## 11. Implementation Order (recommended sequence)
1. → 2. → 3. → … (numbered list of exact order to build without errors)

## 12. Testing & Validation Checklist
- Unit/integration test ideas (pytest optional)
- Manual verification steps after each major part
- Final integration test: login on frontend → create task → see only own tasks

End your response with exactly this line only:
"Backend plan complete. Ready to implement any section. Tell me: which part first?"

No chit-chat. No explanations. No additional text.
Output ONLY the plan in the structure above.

## Response snapshot

Created the complete backend implementation plan for the FastAPI todo application. The plan includes:

- Detailed project structure and setup instructions
- Environment and configuration requirements
- Database foundation with SQLModel Task model
- Authentication and security foundation with JWT verification
- API schemas for all endpoints
- Complete tasks router with all required endpoints
- Main application setup with CORS
- Error handling and response standards
- Dependencies and packages list
- Frontend integration notes
- Implementation order and validation checklist

Also created supporting documents:
- Research document with key decisions
- Data model specification
- API contracts in OpenAPI format
- Quickstart guide for easy setup

## Outcome

- ✅ Impact: Complete backend implementation plan with supporting docs
- 🧪 Tests: API contracts defined for validation
- 📁 Files: plan.md, research.md, data-model.md, contracts, quickstart.md
- 🔁 Next prompts: Ready to proceed with /sp.tasks for implementation
- 🧠 Reflection: Plan covers all required functionality and integration points

## Evaluation notes (flywheel)

- Failure modes observed: None - plan is comprehensive and well-structured
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin backend implementation with /sp.tasks