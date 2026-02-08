# Todo Web Application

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

## Tech Stack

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

## Project Structure

```
todo-app/
├── backend/                 # FastAPI backend
│   ├── auth/               # Authentication utilities
│   ├── config/             # Configuration settings
│   ├── database/           # Database configuration
│   ├── middleware/         # Middleware components
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── schemas/            # Pydantic schemas
│   ├── tests/              # Test files
│   ├── utils/              # Utility functions
│   ├── main.py             # Main application entry point
│   ├── requirements.txt    # Python dependencies
│   └── README.md           # Backend documentation
├── frontend/               # Next.js frontend
│   ├── app/                # Next.js App Router pages
│   ├── components/         # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions and clients
│   ├── public/             # Static assets
│   ├── styles/             # Global styles
│   ├── package.json        # Node.js dependencies
│   └── README.md           # Frontend documentation
├── specs/                  # Project specifications
│   └── todo-app-spec.md    # Todo application specification
├── .env.example            # Environment variables example
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend/
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Create a `.env` file with the following content:
```env
NEON_DB_URL=sqlite:///./todo_app.db
DATABASE_ECHO=true
BETTER_AUTH_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random-for-development
BETTER_AUTH_URL=http://localhost:3000
DEBUG=true
```

4. Start the backend server:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/
```

2. Install Node.js dependencies:
```bash
npm install
```

3. Create a `.env.local` file with the following content:
```env
NEXT_PUBLIC_BACKEND_API_URL=http://127.0.0.1:8000
```

4. Start the frontend development server:
```bash
npm run dev
```

## Running the Application

1. Start the backend server first (port 8000)
2. Then start the frontend server (port 3000)
3. Open your browser to http://localhost:3000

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

### Frontend
- Deployed on [Vercel](https://vercel.com/) with automatic deployments from GitHub
- Environment variables:
  - `NEXT_PUBLIC_BACKEND_API_URL`: Points to the deployed backend API

### Backend  
- Deployed on [Railway](https://railway.app/) or [Render](https://render.com/)
- Environment variables:
  - `NEON_DB_URL`: PostgreSQL database connection string
  - `BETTER_AUTH_SECRET`: JWT secret for authentication
  - `BETTER_AUTH_URL`: Frontend URL for auth redirects
  - `DEBUG`: Set to false for production

### Database
- [Neon](https://neon.tech/) Serverless PostgreSQL for production
- SQLite for local development

### MCP Integration
- Model Context Protocol server for AI integration
- Located in `mcp_server.py`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.