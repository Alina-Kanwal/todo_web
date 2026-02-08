import bcrypt
from typing import Union

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain password against a hashed password.

    Args:
        plain_password: The plain text password to verify
        hashed_password: The hashed password to compare against

    Returns:
        bool: True if passwords match, False otherwise
    """
    # Convert the plain password to bytes
    password_bytes = plain_password.encode('utf-8')

    # Handle the bcrypt 72-byte limit by truncating if necessary
    if len(password_bytes) > 72:
        password_bytes = password_bytes[:72]

    try:
        return bcrypt.checkpw(password_bytes, hashed_password.encode('utf-8'))
    except Exception:
        return False


def hash_password(password: str) -> str:
    """
    Hash a plain text password using bcrypt with proper handling of the 72-byte limit.

    Args:
        password: The plain text password to hash

    Returns:
        str: The hashed password
    """
    # Handle bcrypt's 72-byte password length limitation
    password_bytes = password.encode('utf-8')

    # Truncate to 72 bytes if longer
    if len(password_bytes) > 72:
        password_bytes = password_bytes[:72]

    # Generate salt and hash the password
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password_bytes, salt)

    # Return the hashed password as a string
    return hashed.decode('utf-8')