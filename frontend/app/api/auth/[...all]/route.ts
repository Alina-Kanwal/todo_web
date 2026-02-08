// Simple API route that returns a basic response to prevent crashes
// Since we're using backend authentication, this route doesn't need to do much

export async function GET(request) {
  // Return a simple response to prevent crashes
  return new Response(
    JSON.stringify({
      error: "Auth handled by backend API",
      message: "Use backend API at http://localhost:8000/api/auth for authentication"
    }),
    {
      status: 200, // Return 200 to avoid errors, but indicate auth is elsewhere
      headers: { 'Content-Type': 'application/json' }
    }
  );
}

export async function POST(request) {
  // Return a simple response to prevent crashes
  return new Response(
    JSON.stringify({
      error: "Auth handled by backend API",
      message: "Use backend API at http://localhost:8000/api/auth for authentication"
    }),
    {
      status: 200, // Return 200 to avoid errors, but indicate auth is elsewhere
      headers: { 'Content-Type': 'application/json' }
    }
  );
}