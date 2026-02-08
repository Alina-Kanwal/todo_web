'use client';

import { useState, useEffect } from 'react';
import { Task } from '../../lib/api';
import { useRouter } from 'next/navigation';
import TaskCard from '../../components/TaskCard';
import TaskForm from '../../components/TaskForm';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import Alert from '../../components/Alert';
import { useTasks } from '../../hooks/useTasks';
import { toast } from '../../lib/toast';
import { mutate } from 'swr';

export default function DashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'update'>('all');
  const router = useRouter();

  // Check authentication status on component mount
  useEffect(() => {
    const checkAuthWithRetries = async () => {
      let attempts = 0;
      const maxAttempts = 20; // Increased attempts to allow more time for token to be available
      const retryDelay = 150; // Slightly longer delay between attempts

      // Small delay before starting to check, to allow for any async operations from signup to complete
      await new Promise(resolve => setTimeout(resolve, 100));

      while (attempts < maxAttempts) {
        // Check if user is authenticated by checking for JWT token
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');

        if (token) {
          console.log('Token found after', attempts, 'attempts:', token.substring(0, 20) + '...');

          // Decode token to check expiration
          try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            // Properly pad the base64 string
            const padding = '='.repeat((4 - base64.length % 4) % 4);
            const paddedBase64 = base64 + padding;

            const jsonPayload = atob(paddedBase64);
            const decodedToken = JSON.parse(jsonPayload);

            // Check if token is expired (exp is in seconds, Date.now() is in milliseconds)
            // Add a small grace period (5 seconds) to account for clock differences
            const currentTimeSeconds = Math.floor(Date.now() / 1000);
            const gracePeriod = 5; // 5 seconds grace period

            if (decodedToken.exp < (currentTimeSeconds - gracePeriod)) {
              // Token expired (with grace period), remove it and redirect to login
              localStorage.removeItem('authToken');
              sessionStorage.removeItem('authToken');
              toast.error('Session expired. Please log in again.');
              router.push('/login');
              return;
            }

            // Authentication is valid
            setIsAuthenticated(true);

            // Reset SWR cache to ensure fresh data with new authentication
            mutate('/api/tasks'); // Use the same key as API_ENDPOINTS.TASKS

            setAuthChecked(true);
            return; // Success, exit the function
          } catch (error) {
            console.error('Error decoding token:', error);
            // If there's an error decoding, remove token and redirect
            localStorage.removeItem('authToken');
            sessionStorage.removeItem('authToken');
            router.push('/login');
            return;
          }
        }

        // Token not found, increment attempts and wait before retrying
        attempts++;
        console.log('Token not found on attempt', attempts, ', retrying...');
        await new Promise(resolve => setTimeout(resolve, retryDelay));
      }

      // If we've exhausted all attempts, redirect to login
      console.log('Max attempts reached, no token found, redirecting to login');
      router.push('/login');
    };

    // Start the authentication check with retries
    checkAuthWithRetries();
  }, [router]);

  // Only load tasks after authentication is confirmed
  const { tasks, isLoading: tasksLoading, isError, createTask, updateTask, toggleTaskCompletion, deleteTask } = useTasks(isAuthenticated);

  // Combine auth check and task loading states
  const isLoading = !authChecked || (isAuthenticated && tasksLoading);

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    if (filter === 'update') return !task.completed; // Show only non-completed tasks for update
    return true; // 'all' shows all tasks
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Todo Dashboard</h1>
                <p className="text-sm text-gray-500">Loading...</p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={async () => {
                    // Clear auth token and redirect to login
                    localStorage.removeItem('authToken');
                    sessionStorage.removeItem('authToken');
                    router.push('/login');
                  }}
                  className="ml-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/4"></div>
              <div className="space-y-2">
                {[1, 2, 3].map(i => (
                  <LoadingSkeleton key={i} type="task" />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Todo Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome back, {(() => {
                // Try to get user info from token using same approach as auth check
                try {
                  const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
                  if (token) {
                    const base64Url = token.split('.')[1];
                    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                    // Properly pad the base64 string
                    const padding = '='.repeat((4 - base64.length % 4) % 4);
                    const paddedBase64 = base64 + padding;

                    const jsonPayload = atob(paddedBase64);
                    const decodedToken = JSON.parse(jsonPayload);
                    return decodedToken.name || decodedToken.email || decodedToken.sub?.split('@')[0] || 'User';
                  }
                } catch (e) {
                  // Ignore errors
                }
                return 'User';
              })()}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={async () => {
                  // Clear auth token and redirect to login
                  localStorage.removeItem('authToken');
                  sessionStorage.removeItem('authToken');
                  router.push('/login');
                }}
                className="ml-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h2 className="text-lg font-medium text-gray-700">
                Welcome back!
              </h2>
              <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 text-sm"
              >
                {showCreateForm ? 'Cancel' : 'Add Task'}
              </button>

              <div className="flex space-x-1 bg-gray-100 p-1 rounded-md">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm ${
                    filter === 'all'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm ${
                    filter === 'completed'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Completed
                </button>
                <button
                  onClick={() => setFilter('update')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm ${
                    filter === 'update'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Update Task
                </button>
              </div>
            </div>
          </div>

          {isError && (
            <Alert
              message="Failed to load tasks"
              type="error"
              className="mb-4"
              onClose={() => setError(null)}
            />
          )}

          {showCreateForm && (
            <div className="mb-6 p-4 bg-gray-50 rounded-md border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-3">Create New Task</h2>
              <TaskForm
                onSubmit={async (taskData) => {
                  try {
                    await createTask(taskData);
                    setShowCreateForm(false);
                  } catch (err) {
                    setError('Failed to create task');
                  }
                }}
                onCancel={() => setShowCreateForm(false)}
                submitLabel="Create Task"
              />
            </div>
          )}

          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {filter === 'completed'
                    ? "You haven't completed any tasks yet."
                    : filter === 'pending'
                    ? "You have no pending tasks."
                    : "Get started by creating a new task."}
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Create your first task
                  </button>
                </div>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleTaskCompletion}
                  onDelete={deleteTask}
                  onUpdate={updateTask}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}