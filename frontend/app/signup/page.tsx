// app/signup/page.tsx
'use client';

import { useState } from 'react';
import { simpleAuthClient } from '../../lib/simple-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from '../../lib/toast';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      console.log('Attempting to signup with email:', email);

      // Use simple auth client to call backend API
      const response = await simpleAuthClient.signUp(
        email,
        password,
        email.split('@')[0] // Use part of email as name
      );

      console.log('Signup response:', response);

      if (response?.error) {
        console.error('Signup error:', response.error);
        toast.error(response.error.message || 'Signup failed');
      } else {
        toast.success('Account created successfully! Welcome!');

        // Wait for the token to be available in storage
        const waitForToken = async (): Promise<boolean> => {
          let attempts = 0;
          const maxAttempts = 20; // 20 * 50ms = 1 second max wait time
          
          while (attempts < maxAttempts) {
            const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
            if (token) {
              console.log('Token is available after', attempts, 'attempts');
              return true;
            }
            
            await new Promise(resolve => setTimeout(resolve, 50));
            attempts++;
          }
          
          console.log('Token not found after', maxAttempts, 'attempts');
          return false;
        };

        // Wait for token to be available before redirecting
        const tokenAvailable = await waitForToken();
        
        if (!tokenAvailable) {
          console.warn('Token was not available after signup, redirecting anyway');
        }

        // Use Next.js router for navigation to ensure proper state handling
        router.push('/dashboard');
      }
    } catch (err: any) {
      // Handle network errors or other unexpected errors
      console.error('Network error during signup:', err);
      const errorMessage = err?.message || 'An unexpected error occurred during signup';
      toast.error(errorMessage || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSignup}>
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
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Confirm Password"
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
              {loading ? 'Creating account...' : 'Sign up'}
            </button>
          </div>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}