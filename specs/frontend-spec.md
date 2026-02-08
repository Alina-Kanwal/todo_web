# Frontend Specification: hackathon-todo

## Overview
This specification defines the frontend implementation for the hackathon-todo application, a Next.js 16+ application using App Router with TypeScript and Tailwind CSS. The frontend implements task management with authentication using Better Auth and JWT tokens.

## Features

### Task CRUD Operations
- Display list of tasks filtered by authenticated user
- Create new tasks with title and optional description
- Update existing tasks
- Delete tasks
- Toggle task completion status

### Authentication System
- Login page with email/password
- Signup page with email/password
- Session management using Better Auth
- JWT token handling for API authentication
- Protected routes that redirect to login when unauthenticated
- User information display in navigation

## Technical Requirements

### Technology Stack
- Next.js 16+ with App Router
- TypeScript for type safety
- Tailwind CSS for styling (no inline styles)
- Server Components by default with 'use client' for interactivity
- Better Auth for authentication with JWT plugin

### API Integration
- Typed API client at '@/lib/api.ts' for all backend communication
- Automatic JWT token attachment to all protected API requests
- JWT token retrieval via authClient.token() or session hooks

### UI/UX Requirements
- Clean, modern, responsive design
- Mobile-first approach
- Loading states with Suspense and skeleton components
- Error handling with toast notifications
- Consistent component architecture in /components directory

## Architecture

### Component Structure
- Reusable components in /components (TaskCard, Button, Input, Modal, etc.)
- Page components in /app (dashboard, login, signup, tasks page, etc.)
- Layout components for consistent structure
- Server components for data fetching, client components for interactivity

### Authentication Flow
1. Better Auth configured in /lib/auth.ts
2. Handler mounted at /api/auth/[...all]
3. createAuthClient() with jwtClient plugin
4. Login/signup retrieves JWT via authClient.token()
5. API client automatically attaches Bearer token
6. Protected routes redirect to /login if no session
7. Current user name/email displayed in navbar

### API Endpoints Integration
- GET /api/tasks → retrieve user's tasks
- POST /api/tasks → create new task {title, description?}
- GET /api/tasks/{id} → retrieve specific task
- PUT /api/tasks/{id} → update task
- DELETE /api/tasks/{id} → delete task
- PATCH /api/tasks/{id}/complete → toggle completion status

## User Interface

### Pages
- Login page (/login) - authentication form
- Signup page (/signup) - registration form
- Dashboard (/) - task list with create form
- Task detail page (/tasks/[id]) - individual task view/edit

### Components
- Navbar with user info and logout
- Task list component with filtering
- Task card component for displaying individual tasks
- Form components for task creation/editing
- Loading skeletons for smooth UX

## Data Flow

### Authentication Flow
1. User visits login/signup page
2. Better Auth handles credentials
3. JWT token obtained upon successful authentication
4. Token stored and used for subsequent API calls
5. Session maintained across application

### Task Operations
1. User performs task operation (create/update/delete/complete)
2. Client-side validation occurs
3. API client attaches JWT token to request
4. Request sent to backend API
5. Response processed and UI updated

## Error Handling
- Network errors caught and displayed appropriately
- Authentication errors trigger redirect to login
- Validation errors shown inline on forms
- Toast notifications for user feedback

## Security Considerations
- JWT tokens securely stored and transmitted
- All API calls authenticated with Bearer tokens
- User data filtered by authenticated user ID
- Session management handled by Better Auth