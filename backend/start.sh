#!/bin/bash
echo 'Starting Todo Backend API...'
echo 'Make sure to run this from the backend directory:'
echo 'cd backend && ./start.sh'
uvicorn main:app --host 0.0.0.0 --port 8000 --reload --log-level info
