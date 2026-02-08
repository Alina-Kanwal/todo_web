// lib/api.ts
import { authClient } from './auth';
import { toast } from './toast';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

class ApiClient {
  private getAuthToken(): string | null {
    // Get the JWT token from localStorage/sessionStorage
    // This would be stored after login/signup
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    }
    return null;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    // Get the JWT token from storage
    const token = this.getAuthToken();

    // For the backend API calls, we need to include the JWT token
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    try {
      // The backend FastAPI server should be running on a different port (e.g., 8000)
      // So we need to make requests to the backend API with proper authentication
      const BACKEND_API_BASE = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://127.0.0.1:8000';

      // Configure fetch with proper mode and credentials for CORS
      // If endpoint already starts with /api, don't add another /api prefix
      const apiUrl = endpoint.startsWith('/api') ? `${BACKEND_API_BASE}${endpoint}` : `${BACKEND_API_BASE}/api${endpoint}`;
      const response = await fetch(apiUrl, {
        ...options,
        headers,
        mode: 'cors', // Explicitly set CORS mode
        credentials: 'omit', // We're using JWT in headers, not cookies
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Redirect to login if unauthorized
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          throw new Error('Unauthorized');
        }
        const errorData = await response.text();
        throw new Error(`API request failed: ${response.status} - ${errorData}`);
      }

      // Check if response has content before trying to parse JSON
      const contentLength = response.headers.get('content-length');
      if (response.status === 204 || response.status === 205 || (contentLength && contentLength === '0')) {
        // No content to parse, return appropriate empty value
        return {} as T;
      }

      // Get the response text once to use for both content type and parsing
      const text = await response.text();
      
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        // Check if the text is empty before trying to parse JSON
        if (!text || text.trim() === '') {
          return {} as T;
        }
        try {
          return JSON.parse(text);
        } catch (parseError) {
          console.error('JSON Parse Error:', parseError, 'Text:', text);
          return {} as T;
        }
      } else {
        // For other cases, try to parse JSON or return empty
        if (text && text.trim() !== '') {
          try {
            return JSON.parse(text);
          } catch (parseError) {
            console.error('JSON Parse Error:', parseError, 'Text:', text);
            return {} as T;
          }
        } else {
          return {} as T;
        }
      }
    } catch (error) {
      console.error(`API request error for ${endpoint}:`, error);
      // Check if it's a CORS/network error vs a server error
      if ((error as Error).message.includes('Failed to fetch')) {
        toast.error('Network error: Could not connect to the server. Please make sure the backend is running on http://127.0.0.1:8000');
      } else {
        toast.error(`Failed to perform operation: ${(error as Error).message}`);
      }
      throw error;
    }
  }

  // Task API methods
  async getTasks(): Promise<Task[]> {
    return this.request<Task[]>('/tasks', {
      method: 'GET',
    });
  }

  async createTask(taskData: Omit<Task, 'id' | 'completed' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Task> {
    return this.request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async getTask(id: string): Promise<Task> {
    return this.request<Task>(`/tasks/${id}`, {
      method: 'GET',
    });
  }

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    return this.request<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id: string): Promise<void> {
    // Use the main request method to handle DELETE consistently
    await this.request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  async toggleTaskComplete(id: string): Promise<Task> {
    // The PATCH request should return the updated task, but let's make sure our request method handles it properly
    return this.request<Task>(`/tasks/${id}/complete`, {
      method: 'PATCH',
    });
  }
}

export const api = new ApiClient();

// SWR key generators
export const API_ENDPOINTS = {
  TASKS: '/api/tasks',
  TASK: (id: string) => `/api/tasks/${id}`,
};

// SWR mutation helpers for optimistic updates
export const mutateTasks = async (newTask?: Task, updatedTask?: Task, deletedTaskId?: string, updateData?: { id: string, data: Partial<Task> }) => {
  const { mutate } = await import('swr');

  // Mutate the tasks list
  await mutate(API_ENDPOINTS.TASKS, async (currentTasks: Task[] = []) => {
    if (newTask) {
      // Add new task to the list
      return [...currentTasks, newTask];
    } else if (updatedTask) {
      // Update existing task in the list with full task object
      return currentTasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      );
    } else if (updateData) {
      // Update existing task in the list with partial data
      return currentTasks.map(task =>
        task.id === updateData.id ? { ...task, ...updateData.data } : task
      );
    } else if (deletedTaskId) {
      // Remove deleted task from the list
      return currentTasks.filter(task => task.id !== deletedTaskId);
    }
    return currentTasks;
  }, false); // false to skip revalidation
};