# Todo Application - Setup Instructions

## Backend Setup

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

Or use the start script:
```bash
./start.sh
```

## Frontend Setup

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

## Troubleshooting

- If you get CORS errors, make sure the backend server is running on http://127.0.0.1:8000
- Check that your `.env` files are properly configured
- Ensure the database URL in your backend `.env` file is accessible
- If you encounter database connection issues, try using SQLite as shown in the example above