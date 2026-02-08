// Placeholder auth file to satisfy any imports
// We're using simple-auth system instead

console.log("Using simple auth system instead of Better Auth");

export const auth = {
  handler: () => {
    // Placeholder for API route
    return {
      GET: async () => {
        return new Response(JSON.stringify({ error: "Simple auth system - use backend API" }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      },
      POST: async () => {
        return new Response(JSON.stringify({ error: "Simple auth system - use backend API" }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    };
  }
};

// Import the client-side auth client (placeholder)
export { authClient } from './auth-client';