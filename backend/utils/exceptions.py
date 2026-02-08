from fastapi import HTTPException, status, Request
from fastapi.responses import JSONResponse


# Custom exception handlers
async def http_exception_handler(request: Request, exc: HTTPException):
    """
    Global handler for HTTP exceptions.

    Args:
        request: The incoming request
        exc: The HTTP exception

    Returns:
        JSONResponse with error details
    """
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


async def validation_exception_handler(request: Request, exc: Exception):
    """
    Global handler for validation exceptions.

    Args:
        request: The incoming request
        exc: The validation exception

    Returns:
        JSONResponse with error details
    """
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": "Validation error", "errors": str(exc)}
    )


async def general_exception_handler(request: Request, exc: Exception):
    """
    Global handler for general exceptions.

    Args:
        request: The incoming request
        exc: The general exception

    Returns:
        JSONResponse with error details
    """
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal server error"}
    )


# Custom exception classes
class TaskOwnershipException(HTTPException):
    """
    Exception raised when a user attempts to access a task they don't own.
    """
    def __init__(self, detail: str = "Access denied"):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=detail
        )


class InvalidCredentialsException(HTTPException):
    """
    Exception raised when credentials are invalid.
    """
    def __init__(self, detail: str = "Could not validate credentials"):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=detail
        )


class TaskNotFoundException(HTTPException):
    """
    Exception raised when a task is not found.
    """
    def __init__(self, detail: str = "Task not found"):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=detail
        )