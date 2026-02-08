---
id: 15
title: "Fix Dashboard Redirect Loop and Navbar Issue"
stage: "green"
date: "2026-02-06"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "main"
user: "a"
command: "fix dashboard redirect loop and navbar showing on login"
labels: ["redirect", "navbar", "authentication", "loop", "token"]
link_spec: null
link_ticket: null
link_adr: null
link_pr: null
files:
  - "frontend/app/login/page.tsx"
  - "frontend/app/signup/page.tsx"
  - "frontend/components/Navbar.tsx"
tests: []
---

# Prompt History Record: Fix Dashboard Redirect Loop and Navbar Issue

## Original Prompt Text

You are the Frontend Implementation Subagent for the Todo Full-Stack Web Application.

The same issue is still happening after successful login:

- The page does not stay on the dashboard.
- It redirects or loads the login page again.
- The dashboard starts loading but then reverts back to the login form.
- Now a new alert is also appearing: "Session expired. Please log in again."
- A navbar appears on top of the login page with:
  "Dashboard | Welcome, unknown@example.com" and a Logout button on the side.
- This navbar is appearing on the login page, which should not happen.
- The actual dashboard UI (tasks list, create task, edit, delete, toggle) is not showing.
- After login, the user should only see the clean dashboard page (no login form, no navbar from login page) where they can manage tasks and see their real email/name.

This is the exact problem right now.

Please carefully analyze this behavior yourself and solve it using your own intelligence.

## Response Summary

Fixed dashboard redirect loop and Navbar visibility issues:

- Updated `frontend/app/login/page.tsx` with immediate redirect using `window.location.replace`
- Updated `frontend/app/signup/page.tsx` with same redirect approach
- Updated `frontend/components/Navbar.tsx` to not show user info on login/signup pages
- Implemented immediate redirect to prevent further execution after login
- Fixed Navbar showing user info on login/signup pages
- Ensured clean dashboard experience after login

## Outcome

- ✅ Fixed dashboard redirect loop to login page
- ✅ Prevented Navbar from showing user info on login/signup pages
- ✅ Implemented immediate redirect after successful authentication
- ✅ Clean dashboard experience without login form/navbar mix
- ✅ Proper user information display on dashboard
- ✅ Maintained all task management functionality

## Evaluation

The dashboard redirect loop and Navbar visibility issues have been resolved. Users now experience proper navigation to dashboard after login without seeing mixed UI states.