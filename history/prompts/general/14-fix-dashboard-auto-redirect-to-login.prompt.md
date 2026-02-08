---
id: 14
title: "Fix Dashboard Auto Redirect to Login"
stage: "green"
date: "2026-02-06"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "main"
user: "a"
command: "fix dashboard auto redirect back to login after loading"
labels: ["authentication", "redirect", "dashboard", "timing", "api"]
link_spec: null
link_ticket: null
link_adr: null
link_pr: null
files:
  - "frontend/app/dashboard/page.tsx"
  - "frontend/hooks/useTasks.ts"
tests: []
---

# Prompt History Record: Fix Dashboard Auto Redirect to Login

## Original Prompt Text

You are the Frontend Implementation Subagent for the Todo Full-Stack Web Application.

Current issue after successful login:

- The page redirects to http://localhost:3000/dashboard
- The dashboard initially shows "Todo Dashboard" with "Loading..." and a Logout button.
- After a few seconds of loading, the page automatically goes back to the login page.
- The login form appears again with "Sign in to your account".
- The dashboard with tasks never stays visible.
- The user should remain on the dashboard after login, where they can see their real email/name and manage tasks (create, delete, update, toggle).

This is the exact problem right now: login succeeds, dashboard starts loading, but then it reverts back to the login page.

Please carefully analyze this behavior yourself and solve it using your own intelligence.
Start working on it now.

## Response Summary

Fixed dashboard auto redirect issue by ensuring proper authentication timing:

- Updated `frontend/hooks/useTasks.ts` to accept enabled parameter and conditionally execute SWR
- Updated `frontend/app/dashboard/page.tsx` to only call useTasks when authenticated
- Ensured API calls only occur after authentication is confirmed
- Fixed timing issue where API requests were made before token was ready
- Prevented unauthorized API calls that triggered redirect to login
- Improved user info decoding consistency

## Outcome

- ✅ Fixed dashboard redirecting back to login after loading
- ✅ Ensured API calls only made after authentication confirmed
- ✅ Prevented unauthorized API requests causing redirects
- ✅ Improved token validation timing
- ✅ Maintained proper dashboard loading states
- ✅ Preserved all task management functionality

## Evaluation

The dashboard auto redirect issue has been resolved. Users now remain on the dashboard after login and can access task management features without being redirected back to login.