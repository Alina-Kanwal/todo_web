# Todo Web Application Specification

## Overview
A full-stack Todo Web Application built with Next.js frontend, FastAPI backend, Neon DB, and Better Auth with JWT authentication. The application allows users to create, manage, and track their tasks securely.

## Features

### Authentication
- User registration with email and password
- User login with email and password
- JWT-based authentication
- Secure session management
- User profile management

### Task Management
- Create new tasks with title and description
- View all tasks assigned to the user
- Update task details (title, description)
- Mark tasks as complete/incomplete
- Delete tasks
- Filter tasks by status (all, pending, completed)
- Sort tasks by creation date or title

### User Interface
- Responsive design for desktop and mobile
- Clean, intuitive user interface
- Dashboard showing all tasks
- Task creation form
- Task cards with action buttons
- Loading states and error handling
- Toast notifications for user feedback

## Technical Stack

### Frontend
- Next.js 14 with App Router
- React 18
- TypeScript
- Tailwind CSS for styling
- SWR for data fetching and caching
- Better Auth client for authentication
- Lucide React for icons

### Backend
- FastAPI
- Python 3.9+
- SQLModel for ORM
- PostgreSQL (Neon DB) or SQLite for local development
- JWT for authentication
- Pydantic for data validation
- Uvicorn for ASGI server

### Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Token expiration and refresh mechanism

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Task Endpoints
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion

## Database Schema

### Users Table
- id (UUID, Primary Key)
- email (String, Unique, Not Null)
- name (String)
- hashed_password (String, Not Null)
- is_active (Boolean, Default: True)
- created_at (DateTime, Default: Now)
- updated_at (DateTime, Default: Now)

### Tasks Table
- id (Integer, Primary Key, Auto Increment)
- title (String, Not Null)
- description (Text, Optional)
- completed (Boolean, Default: False)
- user_id (UUID, Foreign Key to Users)
- created_at (DateTime, Default: Now)
- updated_at (DateTime, Default: Now)

## Security Considerations
- Passwords are hashed using bcrypt
- JWT tokens are signed with a secret key
- Input validation using Pydantic models
- SQL injection prevention through ORM
- CORS configured for development and production
- Rate limiting (to be implemented)

## Environment Variables

### Backend
- `NEON_DB_URL` - Database connection string
- `DATABASE_ECHO` - Enable/disable SQL query logging
- `BETTER_AUTH_SECRET` - JWT secret key
- `BETTER_AUTH_URL` - Application URL for auth redirects
- `DEBUG` - Enable/disable debug mode

### Frontend
- `NEXT_PUBLIC_BACKEND_API_URL` - Backend API URL for frontend requests

## Deployment
- Frontend: Deployed on Vercel
- Backend: Self-hosted or deployed on a cloud platform
- Database: Neon DB (PostgreSQL) or SQLite for development

## Error Handling
- Proper HTTP status codes
- Consistent error response format
- Client-side error handling and user feedback
- Server-side logging for debugging

## Testing
- Unit tests for backend API endpoints
- Integration tests for authentication flows
- Frontend component tests
- End-to-end tests for critical user journeys