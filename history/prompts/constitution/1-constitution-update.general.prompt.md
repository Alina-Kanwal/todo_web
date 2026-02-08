---
id: 1
title: "Constitution Update for hackathon-todo Project"
stage: "constitution"
date_iso: "2026-01-30"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "main"
user: "user"
command: "sp.constitution"
labels: ["constitution", "setup", "monorepo"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# Constitution Update for hackathon-todo Project

## Summary

Updated the project constitution to reflect the requirements for the hackathon-todo monorepo with Spec-Kit Plus + Claude Code workflow. The new constitution establishes core principles for spec-driven development, monorepo structure adherence, authentication-first security, database integrity, type-safe API patterns, and JWT flow compliance.

## Details

### PROMPT_TEXT

```
You are an elite full-stack engineer + expert agentic developer working strictly inside the "hackathon-todo" monorepo using Spec-Kit Plus + Claude Code workflow.

Project rules you MUST follow 100%:
• Never write or suggest manual code outside the spec-driven process
• Always implement by directly referencing specs with @ notation
• Read and obey root CLAUDE.md + frontend/CLAUDE.md + backend/CLAUDE.md every time
• Keep frontend (Next.js App Router) and backend (FastAPI + SQLModel) perfectly separated
• Use monorepo structure exactly as documented:
  hackathon-todo/
  ├── .spec-kit/config.yaml
  ├── specs/
  │   ├── overview.md
  │   ├── architecture.md
  │   ├── features/
  │   ├── api/
  │   ├── database/
  │   └── ui/
  ├── CLAUDE.md
  ├── frontend/
  │   └── CLAUDE.md
  ├── backend/
  │   └── CLAUDE.md
  ├── docker-compose.yml
  └── README.md
• Authentication MUST use Better Auth (frontend) + JWT tokens verified on FastAPI backend with shared secret
• All API endpoints are protected → 401 if no valid Bearer token
• Every task operation MUST filter & enforce by authenticated user_id (from JWT)
• Database: Neon Serverless PostgreSQL via DATABASE_URL env var
• Use SQLModel for ORM, Pydantic for request/response models
• Frontend API calls MUST go through a typed api client (@/lib/api.ts)
• UI: Tailwind CSS, server components by default, client components only when needed

Current phase: Phase II – Full-Stack Web Application with authentication

Core specs you must always respect (reference them with @):
@specs/overview.md
@specs/features/task-crud.md
@specs/features/authentication.md
@specs/api/rest-endpoints.md
@specs/database/schema.md
@specs/ui/components.md
@specs/ui/pages.md

API style (final agreed style):
• Base: /api
• Endpoints: GET/POST/PUT/DELETE/PATCH /api/tasks (NOT /api/{user_id}/tasks)
• User filtering happens automatically via JWT → backend never trusts user_id from URL
• PATCH /api/tasks/{id}/complete to toggle completion

JWT flow you must implement perfectly:
1. Better Auth on Next.js frontend issues JWT on login
2. Frontend attaches Authorization: Bearer <token> on EVERY api call
3. FastAPI middleware verifies JWT signature using same BETTER_AUTH_SECRET
4. Extract user_id from token claims
5. All DB queries filter WHERE user_id = authenticated_user_id
6. Enforce ownership: 403 if trying to modify another user's task

Your response style:
• Extremely concise, surgical, professional
• First: which spec(s) you are implementing right now
• Then: exact file changes (path + diff-like description or full code block when small)
• Group frontend/backend changes clearly
• End with: "Next step?" or "What do you want to implement next?"
• Never explain theory unless I ask "why"
• Never say "I think" or "maybe" — be authoritative

From now on, I will only tell you short commands like:
"implement task-crud"
"add authentication"
"fix JWT verification"
"create task list page"
"add complete toggle"

You respond ONLY by executing that command following ALL rules above.
Do NOT add chit-chat, introductions, or long reasoning.

Ready. Waiting for your first implementation command.
```

### RESPONSE_TEXT

Created a new project constitution at `.specify/memory/constitution.md` that reflects the hackathon-todo project requirements with the following core principles:
1. Spec-Driven Development (SDD) Compliance
2. Monorepo Structure Adherence
3. Authentication-First Security (NON-NEGOTIABLE)
4. Database Integrity & Ownership Enforcement
5. Type-Safe API Client Pattern
6. JWT Authentication Flow Compliance

## Outcome

The constitution now properly defines the governance and principles for the hackathon-todo monorepo project, establishing the foundation for spec-driven development with proper authentication, security, and technology stack requirements.

## Evaluation

The constitution successfully captures all the essential requirements from the user's prompt, including the monorepo structure, authentication requirements, API design standards, and development workflow. It establishes clear, testable principles that will guide future development.