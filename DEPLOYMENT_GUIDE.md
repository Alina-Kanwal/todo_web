# Todo Web Application - Complete Deployment Guide

## Overview

This guide provides step-by-step instructions to deploy the complete Todo Web Application with Next.js frontend, FastAPI backend, Neon DB, Better Auth with JWT, and MCP integration.

## Architecture

- **Frontend**: Next.js 14 application hosted on Vercel
- **Backend**: FastAPI application hosted on Railway/Render
- **Database**: Neon PostgreSQL (or SQLite for development)
- **Authentication**: JWT-based with custom auth system
- **AI Integration**: MCP (Model Context Protocol) server

## Prerequisites

- GitHub account
- Vercel account (for frontend hosting)
- Railway/Render account (for backend hosting)
- Neon account (for PostgreSQL database)

## Step 1: Set Up GitHub Repository

1. Create a new repository on GitHub
2. Push the complete project code:
   ```bash
   git clone https://github.com/your-username/your-repository-name.git
   cd your-repository-name
   # Add the project files
   git add .
   git commit -m "Initial commit: Complete Todo Web Application"
   git push origin main
   ```

## Step 2: Deploy Backend to Railway/Render

### Option A: Railway Deployment

1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

2. Login to Railway:
   ```bash
   railway login
   ```

3. Create a new project:
   ```bash
   railway init
   ```

4. Link to your project:
   ```bash
   railway link
   ```

5. Set environment variables in the Railway dashboard:
   - `NEON_DB_URL`: Your Neon PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: A strong random secret for JWT
   - `BETTER_AUTH_URL`: Your frontend URL (e.g., https://your-frontend.vercel.app)
   - `DEBUG`: false for production

6. Deploy:
   ```bash
   railway up
   ```

### Option B: Render Deployment

1. Create a new Web Service on Render
2. Connect to your GitHub repository
3. Set runtime to Python
4. Set build command: `pip install -r requirements.txt`
5. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables as listed above

## Step 3: Deploy Frontend to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

4. Deploy:
   ```bash
   vercel --prod
   ```

5. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_BACKEND_API_URL`: Your deployed backend URL (e.g., https://your-backend.onrender.com)

## Step 4: Configure CORS and Security

1. Update CORS settings in `backend/main.py` to include your Vercel frontend URL
2. Ensure JWT secret is consistent between auth systems
3. Test authentication flow between frontend and backend

## Step 5: Set Up MCP Server (Optional)

1. The MCP server is included in `mcp_server.py`
2. Deploy separately if needed for AI integration
3. Configure endpoints to connect to your deployed backend

## Step 6: Verification

1. Visit your deployed frontend URL
2. Test user registration and login
3. Create, read, update, and delete tasks
4. Verify all functionality works end-to-end
5. Check browser console for any errors

## Environment Variables Summary

### Backend (Railway/Render)
```
NEON_DB_URL=your_postgres_connection_string
BETTER_AUTH_SECRET=your_very_long_random_secret_for_jwt
BETTER_AUTH_URL=https://your-frontend-domain.vercel.app
DEBUG=false
```

### Frontend (Vercel)
```
NEXT_PUBLIC_BACKEND_API_URL=https://your-backend-domain.onrender.com
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Verify allowed origins in backend CORS configuration
2. **Authentication Failures**: Check that JWT secrets match between systems
3. **Database Connection**: Ensure your database connection string is correct
4. **API Calls Failing**: Verify backend URL is correctly set in frontend

### Debugging Steps

1. Check browser network tab for failed requests
2. Review server logs on Railway/Render
3. Verify all environment variables are set correctly
4. Test backend endpoints directly with a tool like Postman

## Maintenance

- Regularly update dependencies
- Monitor application performance
- Backup database regularly
- Rotate secrets periodically
- Monitor for security vulnerabilities

## Scaling Recommendations

- Add Redis for session caching
- Implement database read replicas for high traffic
- Use CDN for static assets
- Add monitoring and alerting
- Set up automated backups

## Conclusion

Your Todo Web Application is now deployed and ready for use. The application features a modern Next.js frontend, robust FastAPI backend, secure authentication, and full task management capabilities.