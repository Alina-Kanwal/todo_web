# Research Document: FastAPI Todo Backend

## Decision: Database Connection Approach
- **Rationale**: Using SQLModel with async PostgreSQL driver (asyncpg) for better performance with Neon Serverless
- **Alternatives considered**:
  - Traditional SQLAlchemy with psycopg2 - synchronous, less efficient for async framework
  - Databases with async drivers - more complex setup
- **Chosen approach**: SQLModel with asyncpg for optimal async/await support

## Decision: JWT Token Validation Claims
- **Rationale**: Better Auth typically stores user ID in 'sub' claim of JWT token
- **Alternatives considered**:
  - Checking for 'user_id' field in token - not standard Better Auth practice
  - Using 'id' claim - not guaranteed to exist in Better Auth tokens
- **Chosen approach**: Extract user identity from 'sub' claim which is standard in JWT tokens

## Decision: CORS Configuration
- **Rationale**: Need to allow frontend origin for API communication
- **Alternatives considered**:
  - Restrictive CORS only allowing specific methods - might block legitimate requests
  - Wildcard (*) CORS - security risk in production
- **Chosen approach**: Allow localhost:3000 for development, configurable for production

## Decision: Error Response Format
- **Rationale**: Consistency with FastAPI/Pydantic standards
- **Alternatives considered**:
  - Custom error format - breaks consistency with framework
  - More verbose errors - potential security information leakage
- **Chosen approach**: Standard {"detail": "..."} format with HTTPException

## Decision: Dependency Injection Pattern
- **Rationale**: FastAPI's dependency injection system provides clean authentication validation
- **Alternatives considered**:
  - Decorator pattern - less flexible, harder to test
  - Manual validation in each endpoint - repetitive and error-prone
- **Chosen approach**: get_current_user dependency injected into protected endpoints