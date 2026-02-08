from fastapi import Request, Response
from fastapi.responses import StreamingResponse
import time
import json
import logging
from typing import Callable, Awaitable


# Set up logger
logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO)


class LoggingMiddleware:
    """
    Middleware for logging requests and responses.
    """

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)

        request = Request(scope)
        start_time = time.time()

        # Capture response
        response_body = b""

        async def send_with_capture(message):
            if message["type"] == "http.response.body":
                nonlocal response_body
                response_body += message.get("body", b"")
            await send(message)

        # Process request
        await self.app(scope, receive, send_with_capture)

        # Calculate duration
        process_time = time.time() - start_time

        # Log the request
        logger.info(
            f"{request.method} {request.url.path} "
            f"- Status: {scope.get('status', 'unknown')} "
            f"- Process Time: {process_time:.3f}s "
            f"- User-Agent: {request.headers.get('user-agent', 'unknown')[:100]}"
        )


async def log_auth_errors(request: Request, call_next: Callable[[Request], Awaitable[Response]]) -> Response:
    """
    Middleware to specifically log authentication-related errors.

    Args:
        request: The incoming request
        call_next: Function to call the next middleware/route

    Returns:
        Response from the next middleware/route
    """
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time

    # Log authentication-related status codes
    if response.status_code in [401, 403]:
        logger.warning(
            f"Auth error: {request.method} {request.url.path} "
            f"- Status: {response.status_code} "
            f"- Process Time: {process_time:.3f}s"
        )

    return response