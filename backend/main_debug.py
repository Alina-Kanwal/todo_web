from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.middleware.base import BaseHTTPMiddleware
from config.settings import get_settings
from routes import tasks
from routes import auth
from contextlib import asynccontextmanager
from sqlmodel import SQLModel
from database.db import engine
from utils import exceptions
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class CORSMiddlewareWithLogging(BaseHTTPMiddleware):
    """Custom CORS middleware with logging to debug issues."""
    async def dispatch(self, request: Request, call_next):
        logger.info(f"Incoming request: {request.method} {request.url}")

        response = await call_next(request)

        # Always add CORS headers
        response.headers["Access-Control-Allow-Origin"] = "*"
        response.headers["Access-Control-Allow-Credentials"] = "true"
        response.headers["Access-Control-Allow-Headers"] = "*, Authorization, Content-Type"
        response.headers["Access-Control-Allow-Methods"] = "*"
        response.headers["Access-Control-Expose-Headers"] = "Access-Control-Allow-Origin, Authorization, Content-Type"

        logger.info(f"Response headers: {dict(response.headers)}")
        return response

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan event handler for the application."""
    try:
        logger.info("Initializing database...")
        SQLModel.metadata.create_all(engine)
        logger.info("Database initialized successfully.")
    except Exception as e:
        logger.error(f"Database initialization error: {e}")
        # Don't let database errors crash the entire app startup
        pass

    yield

    logger.info("Shutting down...")

# Create FastAPI app instance with debug mode
settings = get_settings()
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    debug=True,  # Enable debug mode for better error reporting
    lifespan=lifespan
)

# Add custom CORS middleware FIRST (before all others)
app.add_middleware(CORSMiddlewareWithLogging)

# Add other middleware
from middleware.logging import LoggingMiddleware
app.add_middleware(LoggingMiddleware)

# Register exception handlers
app.add_exception_handler(StarletteHTTPException, exceptions.http_exception_handler)
app.add_exception_handler(RequestValidationError, exceptions.validation_exception_handler)

# Add standard CORS middleware as backup
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "http://localhost:8001",
        "http://127.0.0.1:8001",
        "*",  # Allow all origins during development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Expose authorization header to allow frontend to access it if needed
    expose_headers=["Access-Control-Allow-Origin", "Authorization", "Content-Type"]
)

# Include API routes
app.include_router(tasks.router, prefix="/api", tags=["tasks"])
app.include_router(auth.router, prefix="/api", tags=["auth"])

@app.get("/")
def root():
    """Root endpoint for health check."""
    return {"message": "Todo Backend API is running", "version": settings.app_version}

@app.get("/api/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "app": settings.app_name,
        "version": settings.app_version
    }

@app.middleware("http")
async def db_session_middleware(request: Request, call_next):
    """Middleware to handle database sessions."""
    try:
        response = await call_next(request)
        return response
    except Exception as e:
        logger.error(f"Request error: {e}")
        # Make sure CORS headers are still applied even on errors
        from fastapi.responses import JSONResponse
        return JSONResponse(
            status_code=500,
            content={"detail": f"Internal server error: {str(e)}"},
            headers={
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Credentials": "true",
                "Access-Control-Allow-Headers": "*, Authorization, Content-Type",
                "Access-Control-Allow-Methods": "*",
                "Access-Control-Expose-Headers": "Access-Control-Allow-Origin, Authorization, Content-Type"
            }
        )