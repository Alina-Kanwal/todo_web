from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException
from config.settings import get_settings
from routes import tasks
from routes import auth
from contextlib import asynccontextmanager
from sqlmodel import SQLModel
from database.db import engine
from utils import exceptions
from middleware.logging import LoggingMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event handler for the application.
    Runs startup and shutdown events.
    """
    try:
        # Startup: Initialize database tables
        print("Initializing database...")
        SQLModel.metadata.create_all(engine)
        print("Database initialized successfully.")
    except Exception as e:
        print(f"Database initialization error: {e}")
        # Don't let database errors crash the entire app startup
        pass

    yield

    # Shutdown: Cleanup operations (if any)
    print("Shutting down...")


# Create FastAPI app instance
settings = get_settings()
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    debug=True,  # Enable debug mode to see more detailed error messages
    lifespan=lifespan
)

# Add CORS middleware FIRST to ensure it wraps all other operations and handles errors properly
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",  # Additional common port for development
        "http://127.0.0.1:3001",
        "http://localhost:3002",  # Additional common port for development
        "http://127.0.0.1:3002",
        "http://localhost:3003",  # Previous frontend port
        "http://127.0.0.1:3003",
        "http://localhost:8000",  # Backend origin (in case frontend makes requests to same origin)
        "http://127.0.0.1:8000", # Backend origin for both IPs
        "http://localhost:8001",  # Additional backend ports
        "http://127.0.0.1:8001",
        "*",  # Allow all origins during development (remove in production)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Expose authorization header to allow frontend to access it if needed
    expose_headers=["Access-Control-Allow-Origin", "Authorization", "Content-Type"]
)

# Add logging middleware after CORS
app.add_middleware(LoggingMiddleware)

# Register custom exception handlers after CORS and logging
app.add_exception_handler(StarletteHTTPException, exceptions.http_exception_handler)
app.add_exception_handler(RequestValidationError, exceptions.validation_exception_handler)

# Include API routes
app.include_router(tasks.router, prefix="/api", tags=["tasks"])
app.include_router(auth.router, prefix="/api", tags=["auth"])

@app.get("/")
def root():
    """
    Root endpoint for health check.
    """
    return {"message": "Todo Backend API is running", "version": settings.app_version}

@app.get("/api/health")
def health_check():
    """
    Health check endpoint.
    """
    return {
        "status": "healthy",
        "app": settings.app_name,
        "version": settings.app_version
    }