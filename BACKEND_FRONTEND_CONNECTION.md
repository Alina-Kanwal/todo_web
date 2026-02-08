# Connecting Backend to Deployed Frontend

This document explains how to configure the backend to work with the deployed frontend.

## Overview

Once your frontend is deployed on Vercel, you need to ensure your backend accepts requests from the deployed frontend URL. This involves configuring CORS settings and potentially updating environment variables.

## Backend Configuration

### 1. Update CORS Settings

The backend already has permissive CORS settings for development, but for production you should update the allowed origins in `backend/main.py`:

```python
# In production, replace "*" with your actual frontend domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-frontend-domain.vercel.app",  # Replace with your actual Vercel domain
        "http://localhost:3000",  # For local development
        "http://127.0.0.1:3000",
        # Add other allowed origins as needed
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 2. Environment Variables

Update your backend environment variables:

- `BETTER_AUTH_URL`: Should point to your deployed frontend URL (e.g., https://your-frontend-domain.vercel.app)

### 3. Deploying the Backend

Choose one of these options to deploy your backend:

#### Option A: Railway (Recommended)
1. Create an account at https://railway.app
2. Install Railway CLI: `npm install -g @railway/cli`
3. Login: `railway login`
4. Link your project: `railway link`
5. Set environment variables in Railway dashboard
6. Deploy: `railway up`

#### Option B: Render
1. Create an account at https://render.com
2. Create a new Web Service
3. Connect to your GitHub repository
4. Set build command: `pip install -r requirements.txt`
5. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables

#### Option C: AWS, GCP, or DigitalOcean
Deploy using your preferred cloud provider with similar configurations.

### 4. Update Frontend Environment Variables

After deploying your backend, update the frontend's environment variable:

- `NEXT_PUBLIC_BACKEND_API_URL`: Set to your deployed backend URL (e.g., https://your-backend.onrender.com)

### 5. Testing the Connection

1. Access your deployed frontend
2. Verify that API calls to the backend are working
3. Test authentication flow
4. Test task creation, reading, updating, and deletion

## Production Considerations

### Security
- Use HTTPS for both frontend and backend
- Implement proper rate limiting
- Add input validation
- Regularly rotate secrets

### Performance
- Add caching mechanisms
- Optimize database queries
- Use CDN for static assets

### Monitoring
- Set up error tracking
- Monitor API response times
- Track user activity

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your backend allows requests from your frontend domain
2. **Authentication Failures**: Verify JWT secret is the same between frontend and backend
3. **API Connection Issues**: Check that the backend URL is correctly set in the frontend

### Debugging Tips

1. Check browser developer tools for network errors
2. Verify environment variables are set correctly
3. Test backend endpoints directly using tools like Postman
4. Check server logs for error messages

## Example Configuration

### Backend (Railway example)
Environment Variables:
```
NEON_DB_URL=your-postgres-connection-string
BETTER_AUTH_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
BETTER_AUTH_URL=https://your-frontend-domain.vercel.app
DEBUG=false
```

### Frontend (Vercel example)
Environment Variables:
```
NEXT_PUBLIC_BACKEND_API_URL=https://your-backend-domain.onrender.com
```

## Verification Checklist

- [ ] Frontend successfully connects to backend
- [ ] Authentication works end-to-end
- [ ] Task CRUD operations work
- [ ] CORS errors are resolved
- [ ] SSL certificates are valid
- [ ] Environment variables are correctly configured
- [ ] Error handling works properly