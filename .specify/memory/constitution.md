<!-- Sync Impact Report:
     Version change: N/A -> 1.0.0
     Modified principles: None (new constitution)
     Added sections: All sections based on hackathon-todo project requirements
     Removed sections: None
     Templates requiring updates: N/A
     Follow-up TODOs: None
-->
# hackathon-todo Constitution

## Core Principles

### I. Spec-Driven Development (SDD) Compliance
All development must strictly follow the spec-driven process. Never write or suggest manual code outside the spec-driven process. Always implement by directly referencing specs with @ notation (e.g., @specs/features/task-crud.md).

### II. Monorepo Structure Adherence
Maintain strict adherence to the defined monorepo structure with separate frontend (Next.js App Router) and backend (FastAPI + SQLModel) applications. Respect the separation of concerns between frontend and backend codebases.

### III. Authentication-First Security (NON-NEGOTIABLE)
Authentication MUST use Better Auth (frontend) + JWT tokens verified on FastAPI backend with shared secret. All API endpoints are protected - return 401 if no valid Bearer token. Every task operation MUST filter & enforce by authenticated user_id from JWT.

### IV. Database Integrity & Ownership Enforcement
Every database operation must filter by authenticated user_id to enforce ownership. Backend never trusts user_id from URL parameters. Enforce ownership: return 403 if attempting to modify another user's task.

### V. Type-Safe API Client Pattern
Frontend API calls MUST go through a typed API client (@/lib/api.ts). Maintain consistent API contracts between frontend and backend using shared types where appropriate.

### VI. JWT Authentication Flow Compliance
Implement the exact JWT flow: 1) Better Auth issues JWT on login, 2) Frontend attaches Authorization: Bearer <token> on every API call, 3) FastAPI middleware verifies JWT signature using shared BETTER_AUTH_SECRET, 4) Extract user_id from token claims, 5) All DB queries filter WHERE user_id = authenticated_user_id.

## Technology Stack Requirements

### Frontend Technology Stack
Use Next.js App Router, Tailwind CSS for styling, server components by default, client components only when needed. Implement proper TypeScript typing throughout.

### Backend Technology Stack
Use FastAPI with SQLModel for ORM, Pydantic for request/response models. Connect to Neon Serverless PostgreSQL via DATABASE_URL environment variable. Implement proper error handling and validation.

## Development Workflow

### Implementation Process
Always reference core specs when implementing features: @specs/overview.md, @specs/features/task-crud.md, @specs/features/authentication.md, @specs/api/rest-endpoints.md, @specs/database/schema.md, @specs/ui/components.md, @specs/ui/pages.md.

### API Design Standards
Follow the agreed API style: Base is /api, endpoints use GET/POST/PUT/DELETE/PATCH /api/tasks (not /api/{user_id}/tasks). Use PATCH /api/tasks/{id}/complete to toggle completion. User filtering happens automatically via JWT.

## Governance

All development must comply with these constitutional principles. Changes to this constitution require explicit documentation and approval. All pull requests and reviews must verify compliance with these principles. Development must follow the established monorepo structure and technology stack requirements.

**Version**: 1.0.0 | **Ratified**: 2026-01-30 | **Last Amended**: 2026-01-30