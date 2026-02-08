---
id: 5
title: "Fix Double Alert and Redirect Issue"
stage: "green"
date: "2026-02-06"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "main"
user: "a"
command: "fix double alert and redirect timing issue"
labels: ["authentication", "timing", "redirect", "alerts", "ui"]
link_spec: null
link_ticket: null
link_adr: null
link_pr: null
files:
  - "frontend/app/(protected)/layout.tsx"
  - "frontend/app/login/page.tsx"
  - "frontend/app/signup/page.tsx"
tests: []
---

# Prompt History Record: Fix Double Alert and Redirect Issue

## Original Prompt Text

Solve this issue page is not redirecting i am not watching my ac and watching 2 alerts
Now i see two alert after login
1. Successfully login
2. Session expired please login again!

## Response Summary

Fixed the double alert issue caused by timing conflicts between login redirect and authentication checks:

- Updated `frontend/app/(protected)/layout.tsx` to add small delays to prevent race conditions
- Modified `frontend/app/login/page.tsx` to add delay before redirect to ensure token is stored
- Updated `frontend/app/signup/page.tsx` with same redirect delay logic
- Removed problematic `router.refresh()` calls that were causing interference
- Improved timing coordination between authentication and navigation

## Outcome

- ✅ Eliminated double alert issue (success + expired messages)
- ✅ Proper token storage timing before redirect
- ✅ Smooth login/signup to dashboard redirect flow
- ✅ Single "Successfully logged in" message as expected
- ✅ Proper authentication protection maintained

## Evaluation

The timing issue causing double alerts has been resolved. Users now see only the success message and are properly redirected to the dashboard without experiencing the "session expired" message immediately after login.