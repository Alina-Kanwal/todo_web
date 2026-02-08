from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.responses import JSONResponse
from typing import Optional
from pydantic import BaseModel, Field
from sqlmodel import Session, select
from auth.token_utils import create_access_token
from auth.jwt_utils import verify_token, get_user_id_from_token
from utils.password_utils import verify_password, hash_password
from models.user_model import User, UserCreate, UserOut
from database.db import get_session
from config.settings import get_settings
from datetime import timedelta
import uuid

router = APIRouter()

# Request models for auth
class SignUpRequest(BaseModel):
    email: str
    password: str = Field(min_length=1, max_length=72)  # bcrypt limit
    name: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str = Field(min_length=1, max_length=72)  # bcrypt limit

class LogoutRequest(BaseModel):
    refresh_token: str

@router.post("/auth/signup", response_model=UserOut)
def signup(signup_data: SignUpRequest, session: Session = Depends(get_session)):
    """
    Sign-up endpoint that creates a new user account.
    """
    # Check if user already exists
    existing_user = session.exec(select(User).where(User.email == signup_data.email)).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="User with this email already exists"
        )

    # Hash the password
    hashed_password = hash_password(signup_data.password)

    # Create new user
    user = User(
        id=str(uuid.uuid4()),
        email=signup_data.email,
        name=signup_data.name,
        hashed_password=hashed_password
    )

    session.add(user)
    session.commit()
    session.refresh(user)

    # Create access token
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user.id, "email": user.email},
        expires_delta=access_token_expires
    )

    return {
        **UserOut.from_orm(user).dict(),
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.post("/auth/login")
def login(login_data: LoginRequest, session: Session = Depends(get_session)):
    """
    Login endpoint that authenticates a user and returns a JWT token.
    """
    # Find user by email
    user = session.exec(select(User).where(User.email == login_data.email)).first()

    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account is deactivated"
        )

    # Create access token
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user.id, "email": user.email},
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name
        }
    }


@router.post("/auth/logout")
def logout():
    """
    Logout endpoint that handles user logout.
    """
    # In a real implementation, this might invalidate tokens or clear sessions
    # For now, it simply confirms the logout
    return {
        "message": "Successfully logged out"
    }


# Additional auth-related endpoints
@router.get("/auth/me", response_model=UserOut)
def get_current_user(request: Request, session: Session = Depends(get_session)):
    """
    Get current authenticated user information.
    Requires valid authentication token.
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

    try:
        # Verify the token and get user info
        user_payload = verify_token(token)

        user_id = user_payload.get("sub") or user_payload.get("user_id") or user_payload.get("id")

        # Fetch user from database
        user = session.get(User, user_id)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        return UserOut.from_orm(user)

    except HTTPException:
        # Re-raise HTTP exceptions as-is
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid or expired token: {str(e)}"
        )


# Generic auth endpoint that can handle different auth actions
@router.post("/auth")
def auth_endpoint(request: Request):
    """
    Generic authentication endpoint that can handle sign-up, login, and logout requests.
    """
    # This endpoint would typically forward requests to Better Auth service
    # For now, it returns information about the auth system
    return {
        "message": "Authentication service operational",
        "info": "This backend manages user accounts and authentication",
        "endpoints": {
            "signup": "/api/auth/signup (POST)",
            "login": "/api/auth/login (POST)",
            "logout": "/api/auth/logout (POST)",
            "me": "/api/auth/me (GET) - requires auth token"
        }
    }