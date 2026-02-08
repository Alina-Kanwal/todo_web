from datetime import datetime, timedelta
from typing import Optional
import jwt
from fastapi import HTTPException, status
from config.settings import get_settings
from models.user_model import User


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Create a JWT access token.

    Args:
        data: The data to encode in the token
        expires_delta: Optional expiration time delta

    Returns:
        str: The encoded JWT token
    """
    settings = get_settings()

    to_encode = data.copy()
    import time
    expires_delta_seconds = (expires_delta or timedelta(minutes=30)).total_seconds()
    expire_timestamp = time.time() + expires_delta_seconds
    to_encode.update({"exp": expire_timestamp})

    encoded_jwt = jwt.encode(to_encode, settings.better_auth_secret, algorithm="HS256")
    return encoded_jwt


def verify_token(token: str) -> dict:
    """
    Verify a JWT token and return the decoded payload.

    Args:
        token (str): The JWT token to verify

    Returns:
        dict: The decoded token payload

    Raises:
        HTTPException: If the token is invalid or expired
    """
    settings = get_settings()

    try:
        # Decode the token using the Better Auth secret
        payload = jwt.decode(
            token,
            settings.better_auth_secret,
            algorithms=["HS256"]
        )

        # Check if token is expired
        exp = payload.get("exp")
        if exp:
            import time
            current_time = time.time()
            if exp < current_time:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Token has expired"
                )

        return payload

    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired"
        )

    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials"
        )


def get_user_id_from_token(token: str) -> str:
    """
    Extract the user ID from a JWT token.

    Args:
        token (str): The JWT token

    Returns:
        str: The user ID from the token

    Raises:
        HTTPException: If the token is invalid or user ID is not found
    """
    payload = verify_token(token)

    # Better Auth typically stores user ID in the 'sub' claim
    user_id = payload.get("sub")

    if not user_id:
        # Alternative: check for 'user_id' or 'id' claims
        user_id = payload.get("user_id") or payload.get("id")

    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials - no user ID found"
        )

    return str(user_id)