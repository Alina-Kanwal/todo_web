// Simple auth implementation that works with backend API
class SimpleAuthClient {
  private getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    }
    return null;
  }

  private setAuthToken(token: string, rememberMe: boolean = true): void {
    if (typeof window !== 'undefined') {
      if (rememberMe) {
        localStorage.setItem('authToken', token);
      } else {
        sessionStorage.setItem('authToken', token);
      }
    }
  }

  private clearAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
    }
  }

  async signUp(email: string, password: string, name?: string, redirectTo?: string) {
    try {
      const BACKEND_API_BASE = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${BACKEND_API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
        mode: 'cors', // Explicitly set CORS mode
        credentials: 'omit', // We're using JWT in headers, not cookies
      });

      // Get response text first to handle both success and error cases
      const responseText = await response.text();
      
      if (!response.ok) {
        let errorResult;
        try {
          errorResult = JSON.parse(responseText);
        } catch (parseError) {
          // If response is not JSON, create a generic error
          errorResult = { detail: `HTTP ${response.status}` };
        }
        return { error: { message: errorResult.detail || `Signup failed with status ${response.status}` } };
      }

      let result;
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        // If the successful response is not JSON, handle gracefully
        console.error('Non-JSON response received on signup:', responseText);
        return { error: { message: 'Invalid response format from server' } };
      }

      // Store the token from the backend response
      if (result.access_token) {
        console.log('About to store token after signup:', result.access_token.substring(0, 20) + '...');
        this.setAuthToken(result.access_token);
        
        // Ensure the token is properly stored before continuing
        await new Promise(resolve => setTimeout(resolve, 50));
        
        console.log('Token stored after signup. Checking if it exists:',
          (localStorage.getItem('authToken') || sessionStorage.getItem('authToken')) ? 'YES' : 'NO');
      }

      // Redirect if needed
      if (redirectTo && typeof window !== 'undefined') {
        window.location.href = redirectTo;
      }

      return { user: result.user || { email } };
    } catch (error) {
      console.error('Signup error:', error);
      // Check if it's a CORS/network error
      if ((error as Error).message.includes('Failed to fetch')) {
        return { error: { message: 'Network error: Could not connect to the server. Please make sure the backend is running on http://127.0.0.1:8000 and CORS is properly configured.' } };
      }
      return { error: { message: (error as Error).message || 'Network error during signup - please ensure backend server is running on http://127.0.0.1:8000' } };
    }
  }

  async signIn(email: string, password: string, redirectTo?: string) {
    try {
      const BACKEND_API_BASE = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${BACKEND_API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        mode: 'cors', // Explicitly set CORS mode
        credentials: 'omit', // We're using JWT in headers, not cookies
      });

      // Get response text first to handle both success and error cases
      const responseText = await response.text();
      
      if (!response.ok) {
        let errorResult;
        try {
          errorResult = JSON.parse(responseText);
        } catch (parseError) {
          // If response is not JSON, create a generic error
          errorResult = { detail: `HTTP ${response.status}` };
        }
        return { error: { message: errorResult.detail || `Login failed with status ${response.status}` } };
      }

      let result;
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        // If the successful response is not JSON, handle gracefully
        console.error('Non-JSON response received on login:', responseText);
        return { error: { message: 'Invalid response format from server' } };
      }

      // Store the token from the backend response
      if (result.access_token) {
        this.setAuthToken(result.access_token);
        console.log('Token stored after login:', result.access_token.substring(0, 20) + '...');
        
        // Ensure the token is properly stored before continuing
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      // Redirect if needed
      if (redirectTo && typeof window !== 'undefined') {
        window.location.href = redirectTo;
      }

      return { user: result.user || { email } };
    } catch (error) {
      console.error('Login error:', error);
      // Check if it's a CORS/network error
      if ((error as Error).message.includes('Failed to fetch')) {
        return { error: { message: 'Network error: Could not connect to the server. Please make sure the backend is running on http://127.0.0.1:8000 and CORS is properly configured.' } };
      }
      return { error: { message: (error as Error).message || 'Network error during login - please ensure backend server is running on http://127.0.0.1:8000' } };
    }
  }

  async signOut() {
    this.clearAuthToken();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  async getCurrentUser() {
    const token = this.getAuthToken();

    if (!token) {
      return null;
    }

    try {
      // We could call a /me endpoint here if available
      // For now, we'll just return basic info based on the token's validity
      // In a real implementation, you'd decode the JWT or call a user endpoint
      return { user: { email: 'unknown@example.com' } }; // Placeholder
    } catch (error) {
      return null;
    }
  }
}

export const simpleAuthClient = new SimpleAuthClient();