// app/login/page.tsx
'use client';

import { useState } from 'react';
import { simpleAuthClient } from '../../lib/simple-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from '../../lib/toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Attempting to login with email:', email);

      const response = await simpleAuthClient.signIn(
        email,
        password
      );

      console.log('Login response:', response);

      if (response?.error) {
        console.error('Login error:', response.error);
        toast.error(response.error.message || 'Login failed');
      } else {
        toast.success('Successfully logged in!');

        // Ensure token is stored before redirect
        // Wait a moment to ensure the token is properly stored, then redirect to dashboard
        await new Promise(resolve => setTimeout(resolve, 100)); // Brief pause
        
        // Check if token exists in storage
        let token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        console.log('Token after login (before redirect):', token ? 'FOUND' : 'MISSING');
        
        if (!token) {
          // Wait a bit more and check again
          await new Promise(resolve => setTimeout(resolve, 200));
          token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
          console.log('Token after login (after delay):', token ? 'FOUND' : 'MISSING');
        }
        
        // Use Next.js router for navigation to ensure proper state handling
        router.push('/dashboard');
      }
    } catch (err: any) {
      // Handle network errors or other unexpected errors
      console.error('Network error during login:', err);
      const errorMessage = err?.message || 'An unexpected error occurred during login';
      toast.error(errorMessage || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
                loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}