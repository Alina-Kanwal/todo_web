# Hackathon Todo Frontend

A modern Next.js 14 todo application with authentication and task management features.

## Features

- **Authentication**: Secure login/signup with Better Auth and JWT tokens
- **Task Management**: Create, read, update, delete, and mark tasks as complete
- **Responsive UI**: Mobile-first design with Tailwind CSS
- **Optimistic Updates**: Smooth user experience with instant UI updates
- **Error Handling**: Comprehensive error handling with toast notifications
- **Protected Routes**: Authentication guards for protected pages

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Better Auth (with JWT)
- SWR for data fetching
- React Hooks

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Copy the environment file:
   ```bash
   cp .env.example .env.local
   ```
4. Update environment variables as needed
5. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `NEXT_PUBLIC_BASE_URL`: Base URL for the application
- `DATABASE_URL`: Database connection string (for auth)
- `BETTER_AUTH_JWT_SECRET`: JWT secret for token signing
- `BETTER_AUTH_SECRET`: Better Auth secret

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (protected)/       # Protected routes
│   │   └── dashboard/     # Dashboard page
│   │   └── tasks/         # Task detail pages
│   ├── api/               # API routes
│   │   └── auth/          # Authentication API routes
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   └── ...                # Other pages
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks
│   └── useTasks.ts        # Task management hook
├── lib/                   # Utility functions and clients
│   ├── api.ts             # API client
│   ├── auth.ts            # Auth client
│   └── better-auth.ts     # Auth server configuration
└── ...
```

## API Integration

The frontend communicates with the backend through the API client in `lib/api.ts`. The following endpoints are used:

- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/complete` - Toggle task completion

## Authentication Flow

1. User authenticates via login/signup forms
2. Better Auth handles credentials and creates session
3. JWT token is retrieved upon successful authentication
4. API client automatically attaches Authorization header to requests
5. Protected routes check for valid session before rendering

## Development

For development, the application uses SWR for data fetching with optimistic updates for a smooth user experience. Error handling is implemented throughout the application with toast notifications for user feedback.