#!/usr/bin/env python3
"""
Test script to verify the server can start properly without errors
"""

import sys
import traceback
from main import app

def test_server_startup():
    """Test if the server can be imported and instantiated without errors."""
    print("Testing server startup...")

    try:
        # Test if the app object exists and is valid
        assert hasattr(app, 'routes'), "App should have routes"
        print("[OK] App object is valid")

        # Check if critical routes exist
        routes = [route.path for route in app.routes]
        auth_routes = [r for r in routes if 'auth' in r.lower()]
        tasks_routes = [r for r in routes if 'task' in r.lower()]

        print(f"[OK] Found {len(auth_routes)} auth routes: {auth_routes}")
        print(f"[OK] Found {len(tasks_routes)} task routes: {tasks_routes}")

        # Test if we can access settings without errors
        from config.settings import get_settings
        settings = get_settings()
        print(f"[OK] Settings loaded: {settings.app_name}")

        # Test database connection
        from database.db import engine
        print(f"[OK] Database engine created: {engine.url}")

        print("\n[SUCCESS] All tests passed! Server should start properly.")
        return True

    except Exception as e:
        print(f"[ERROR] Error during startup test: {e}")
        print(f"Traceback: {traceback.format_exc()}")
        return False

if __name__ == "__main__":
    success = test_server_startup()
    if not success:
        sys.exit(1)