# Quickstart Guide: FastAPI Todo Backend

## Prerequisites
- Python 3.9+
- pip package manager
- Access to Neon Serverless PostgreSQL database
- Better Auth secret key for JWT verification

## Setup Instructions

### 1. Clone and Navigate
```bash
cd backend
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables
Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and set:
- `NEON_DB_URL`: Your Neon Serverless PostgreSQL connection string
- `BETTER_AUTH_SECRET`: The shared secret from your Better Auth configuration

### 5. Run the Application
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Testing

### With Authentication Token
Once you have a JWT token from Better Auth, test endpoints:

```bash
# Get tasks
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     http://localhost:8000/api/tasks

# Create a task
curl -X POST \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title":"Test task","description":"Test description"}' \
     http://localhost:8000/api/tasks
```

## Integration with Frontend
The backend is designed to work seamlessly with the frontend:
- Frontend sends JWT tokens in Authorization header
- All endpoints enforce user ownership via JWT
- Consistent JSON responses that frontend can handle
- Proper error codes (401, 403, 404, 422) for frontend error handling

## Common Issues
- **401 errors**: Verify JWT token is valid and not expired
- **403 errors**: Check that you're accessing your own tasks only
- **Database errors**: Ensure NEON_DB_URL is correctly configured
- **CORS errors**: Verify frontend origin is allowed in CORS middleware