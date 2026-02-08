// hooks/useTasks.ts
import useSWR from 'swr';
import { api, Task, mutateTasks, API_ENDPOINTS } from '../lib/api';
import { toast } from '../lib/toast';

// Fetcher function for SWR
const fetcher = async (url: string) => {
  // Simply make the API request - let the API handle authentication
  // This avoids any client-side token parsing issues
  return api.request<Task[]>(url, { method: 'GET' });
};

export function useTasks(enabled: boolean = true) {
  const { data, error, isLoading, mutate } = useSWR<Task[]>(
    enabled ? API_ENDPOINTS.TASKS : null,
    fetcher,
    {
      onError: (err) => {
        console.error('Error fetching tasks:', err);
        if (err.message.includes('401') || err.message.includes('403') || err.message.includes('Unauthorized')) {
          // Don't show error toast for auth-related errors, as these should be handled by the page
          return;
        }
        toast.error('Failed to load tasks');
      },
      revalidateOnFocus: false, // Disable auto-revalidation on window focus
      revalidateOnReconnect: true, // Revalidate on network reconnect
      errorRetryCount: 1, // Limit retries to avoid infinite loops
    }
  );

  // Create task with optimistic update
  const createTask = async (taskData: Omit<Task, 'id' | 'completed' | 'createdAt' | 'updatedAt' | 'userId'>) => {
    const optimisticTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 'optimistic', // Will be replaced by server
    };

    try {
      // Optimistic update
      await mutateTasks(optimisticTask);

      // Actual API call
      const newTask = await api.createTask(taskData);

      // Update with server response
      await mutate(currentTasks =>
        currentTasks?.map(task =>
          task.id === optimisticTask.id ? newTask : task
        ), false
      );

      toast.success('Task created successfully');
      return newTask;
    } catch (error) {
      // Revert optimistic update on error
      await mutate(currentTasks =>
        currentTasks?.filter(task => task.id !== optimisticTask.id), false
      );

      if (error instanceof Error && (error.message.includes('401') || error.message.includes('403') || error.message.includes('Unauthorized'))) {
        // Don't show toast for auth errors
        throw error;
      }

      toast.error('Failed to create task');
      throw error;
    }
  };

  // Update task with optimistic update
  const updateTask = async (id: string, taskData: Partial<Task>) => {
    const currentTasks = data || [];

    // Find current task
    const currentTask = currentTasks.find(t => t.id === id);
    if (!currentTask) return;

    // Prepare optimistic update
    const optimisticUpdate = { id, data: { ...taskData, updatedAt: new Date().toISOString() } };

    try {
      // Optimistic update using partial data
      await mutateTasks(undefined, undefined, undefined, optimisticUpdate);

      // Actual API call
      const serverUpdatedTask = await api.updateTask(id, taskData);

      // Update with server response
      await mutate(currentTasks =>
        currentTasks?.map(task =>
          task.id === id ? serverUpdatedTask : task
        ), false
      );

      toast.success('Task updated successfully');
      return serverUpdatedTask;
    } catch (error) {
      // Revert optimistic update on error
      await mutate(currentTasks =>
        currentTasks?.map(task =>
          task.id === id ? currentTask : task
        ), false
      );

      if (error instanceof Error && (error.message.includes('401') || error.message.includes('403') || error.message.includes('Unauthorized'))) {
        // Don't show toast for auth errors
        throw error;
      }

      toast.error('Failed to update task');
      throw error;
    }
  };

  // Toggle task completion with optimistic update
  const toggleTaskCompletion = async (id: string) => {
    const currentTasks = data || [];

    // Find current task
    const currentTask = currentTasks.find(t => t.id === id);
    if (!currentTask) return;

    // Prepare optimistic update
    const updatedTask = {
      ...currentTask,
      completed: !currentTask.completed,
      updatedAt: new Date().toISOString()
    };

    try {
      // Optimistic update
      await mutateTasks(undefined, updatedTask);

      // Actual API call
      const serverUpdatedTask = await api.toggleTaskComplete(id);

      // Update with server response
      await mutate(currentTasks =>
        currentTasks?.map(task =>
          task.id === id ? serverUpdatedTask : task
        ), false
      );

      toast.success(`Task ${serverUpdatedTask.completed ? 'completed' : 'marked as pending'}`);
      return serverUpdatedTask;
    } catch (error) {
      // Revert optimistic update on error
      await mutate(currentTasks =>
        currentTasks?.map(task =>
          task.id === id ? currentTask : task
        ), false
      );

      if (error instanceof Error && (error.message.includes('401') || error.message.includes('403') || error.message.includes('Unauthorized'))) {
        // Don't show toast for auth errors
        throw error;
      }

      toast.error('Failed to update task');
      throw error;
    }
  };

  // Delete task with optimistic update
  const deleteTask = async (id: string) => {
    const currentTasks = data || [];

    // Find task to delete
    const taskToDelete = currentTasks.find(t => t.id === id);
    if (!taskToDelete) return;

    try {
      // Optimistic update - remove the task
      await mutateTasks(undefined, undefined, id);

      // Actual API call
      await api.deleteTask(id);

      toast.success('Task deleted successfully');
    } catch (error) {
      // Revert optimistic update on error - add the task back
      await mutate(currentTasks => {
        if (currentTasks) {
          // Add the task back to the list
          return [...currentTasks, taskToDelete];
        } else {
          return [taskToDelete];
        }
      }, false);

      if (error instanceof Error && (error.message.includes('401') || error.message.includes('403') || error.message.includes('Unauthorized'))) {
        // Don't show toast for auth errors
        throw error;
      }

      toast.error('Failed to delete task');
      throw error;
    }
  };

  return {
    tasks: data || [],
    isLoading,
    isError: !!error && !(error.message.includes('401') || error.message.includes('403') || error.message.includes('Unauthorized')),
    createTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask,
    mutate, // Direct mutate function if needed
  };
}