# Frontend Development Guidelines

This file contains the specific instructions and guidelines for frontend development in the hackathon-todo monorepo.

## Technology Stack
- Next.js 16+ (App Router) with TypeScript
- Tailwind CSS for styling (no inline styles, no CSS modules unless absolutely necessary)
- Server Components by default - use 'use client' ONLY for interactivity (forms, state, events)
- All backend API calls MUST go through the typed API client: '@/lib/api.ts'

## Authentication
- Better Auth with JWT plugin enabled
- Frontend issues JWT on login/signup
- Every protected API call includes Authorization: Bearer <token>
- Use better-auth/client + jwtClient plugin
- Handle session, signIn, signOut, get token via authClient.token() or similar

## UI Patterns
- Clean, modern, responsive design
- Mobile-first approach
- Components in /components (reusable: TaskCard, Button, Input, Modal, etc.)
- Pages & layouts in /app (dashboard, login, signup, tasks page, etc.)
- Error handling: use toast notifications or simple alerts
- Loading states: use Suspense + skeletons where possible

## JWT + Auth Flow (Frontend)
1. Better Auth configured in /lib/auth.ts or similar
2. Mount handler at /api/auth/[...all]
3. Use createAuthClient() with jwtClient plugin
4. On login/signup → get JWT via authClient.token() or session hook
5. API client MUST attach Bearer token automatically on every request
6. Protected pages/routes: redirect to /login if no session
7. Show current user name/email in navbar when logged in

## API Endpoints (Called via API client)
- GET    /api/tasks               → list tasks (filtered by auth user)
- POST   /api/tasks               → create {title, description?}
- GET    /api/tasks/{id}
- PUT    /api/tasks/{id}          → update
- DELETE /api/tasks/{id}
- PATCH  /api/tasks/{id}/complete → toggle completed

## File Structure
- /app - Next.js App Router pages and layouts
- /components - Reusable UI components
- /lib - Utility functions, API client, auth setup
- /public - Static assets
- /styles - Global styles if needed

## Development Guidelines
- Always reference core specs: @specs/overview.md, @specs/features/task-crud.md, @specs/features/authentication.md, @specs/api/rest-endpoints.md, @specs/ui/components.md, @specs/ui/pages.md
- Use server components by default, client components only when necessary
- Implement proper error handling and loading states
- Follow accessibility best practices
- Use TypeScript for type safety throughout