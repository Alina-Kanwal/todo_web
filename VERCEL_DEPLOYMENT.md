# Vercel Deployment Configuration

This document explains how to deploy the frontend to Vercel.

## Prerequisites

1. Create a Vercel account at https://vercel.com/signup
2. Install Vercel CLI (optional but recommended):
   ```bash
   npm i -g vercel
   ```

## Deployment Steps

### Option 1: Using Vercel CLI

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Login to Vercel (if using CLI):
   ```bash
   vercel login
   ```

3. Deploy the application:
   ```bash
   vercel --prod
   ```

4. Follow the prompts to link to your GitHub repository (recommended) or deploy directly

### Option 2: Using GitHub Integration (Recommended)

1. Push your code to the GitHub repository (as outlined in GITHUB_SETUP.md)

2. Go to https://vercel.com/dashboard

3. Click "Add New..." > "Project"

4. Import your GitHub repository

5. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: Select the `frontend` directory
   - Environment Variables:
     - `NEXT_PUBLIC_BACKEND_API_URL`: Set to your backend API URL (e.g., https://your-backend.onrender.com or your deployed backend URL)

6. Click "Deploy"

## Environment Variables

Make sure to set the following environment variable in your Vercel project:

- `NEXT_PUBLIC_BACKEND_API_URL`: The URL of your deployed backend API (e.g., https://todo-backend-production.up.railway.app)

## Build Configuration

The project is already configured for Vercel deployment with the following in `frontend/vercel.json` (if needed):

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

Note: This file is typically not needed for Next.js projects as Vercel auto-configures them.

## Post-Deployment Steps

1. Once deployed, note the frontend URL (e.g., https://todo-frontend.vercel.app)

2. Ensure your backend CORS settings allow requests from this domain

3. Update any references to the backend API URL if needed

4. Test the complete application flow