from fastapi import Depends, HTTPException, status, Request
from typing import Dict, Any
from .jwt_utils import get_user_id_from_token


def get_current_user(request: Request) -> str:
    """
    Dependency to get the current user ID from the JWT token in the request.

    Args:
        request (Request): The incoming request

    Returns:
        str: The user ID of the authenticated user

    Raises:
        HTTPException: If the token is missing, invalid, or expired
    """
    # Get the authorization header
    auth_header = request.headers.get("Authorization")

    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated"
        )

    # Extract the token from the header
    token = auth_header[len("Bearer "):]

    # Get the user ID from the token
    user_id = get_user_id_from_token(token)

    return user_id


def verify_task_ownership(user_id: str = Depends(get_current_user)) -> str:
    """
    Dependency to verify that a user owns a specific task.
    This is a generic dependency that can be combined with task retrieval.

    Args:
        user_id (str): The authenticated user's ID (from JWT)

    Returns:
        str: The user ID for further use in the endpoint
    """
    # This dependency simply verifies the user is authenticated
    # The actual ownership check will happen in the route handlers
    return user_id