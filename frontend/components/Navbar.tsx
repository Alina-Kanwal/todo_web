// components/Navbar.tsx
'use client';

import { useEffect, useState } from 'react';
import { simpleAuthClient } from '../lib/simple-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check current path to determine if we're on login/signup pages
  const [currentPath, setCurrentPath] = useState(typeof window !== 'undefined' ? window.location.pathname : '');

  useEffect(() => {
    // Update current path on mount and when route changes
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);

      // Listen for route changes if needed (for SPAs)
      const handleRouteChange = () => {
        setCurrentPath(window.location.pathname);
      };

      // Since we can't easily listen to Next.js router changes from a component like this,
      // we'll primarily rely on the initial check
    }

    const checkSession = async () => {
      setIsLoading(true);
      try {
        const session = await simpleAuthClient.getCurrentUser();
        if (session?.user) {
          setUser({ email: session.user.email });
        } else {
          setUser(null);
        }
      } catch (error) {
        // Silently handle errors when backend is not available
        // This can happen during development when backend is not running
        console.warn('Could not fetch user session:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleLogout = async () => {
    try {
      await simpleAuthClient.signOut();
      setUser(null);
      router.push('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, redirect to login
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href={user ? '/dashboard' : '/'}>
              <h1 className="text-xl font-semibold text-gray-900">Hackathon Todo</h1>
            </Link>
          </div>
          <div className="flex items-center">
            {user && typeof window !== 'undefined' && !['/login', '/signup'].includes(window.location.pathname) ? (
              <>
                <Link
                  href="/dashboard"
                  className="mr-4 text-gray-700 hover:text-gray-900 hidden sm:block"
                >
                  Dashboard
                </Link>
                <span className="mr-4 text-gray-700 hidden sm:block">|</span>
                <span className="mr-4 text-gray-700 hidden sm:block">Welcome, {user.email}</span>
                <button
                  onClick={handleLogout}
                  className="ml-4 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              !isLoading && (
                <div className="flex space-x-4">
                  <Link
                    href="/login"
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                  >
                    Sign Up
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}