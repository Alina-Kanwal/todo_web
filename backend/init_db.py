#!/usr/bin/env python3
"""
Database initialization script for the Todo application.
This script ensures that the database tables are created properly.
"""

import os
import sys
from sqlmodel import SQLModel
from database.db import engine
from models.task_model import Task
from models.user_model import User

def init_db():
    """Initialize the database with required tables."""
    print("Initializing database tables...")

    try:
        # Create all tables
        SQLModel.metadata.create_all(engine)
        print("✓ Database tables created successfully!")

        # Check if we can connect to the database
        from sqlmodel import Session
        with Session(engine) as session:
            print("✓ Database connection successful!")

    except Exception as e:
        print(f"✗ Error initializing database: {e}")
        return False

    return True

if __name__ == "__main__":
    success = init_db()
    if not success:
        sys.exit(1)