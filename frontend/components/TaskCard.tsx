// components/TaskCard.tsx
import { Task } from '@/lib/api';
import { useState } from 'react';
import TaskForm from './TaskForm';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, data: Partial<Task>) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete, onUpdate }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = async (formData: { title: string; description?: string }) => {
    try {
      await onUpdate(task.id, formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="p-4 border rounded-md bg-white shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Edit Task</h3>
        <TaskForm
          initialData={{ title: task.title, description: task.description || '' }}
          onSubmit={handleUpdate}
          onCancel={handleCancel}
          submitLabel="Update Task"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-between p-4 border rounded-md ${task.completed ? 'bg-gray-50' : 'bg-white'} shadow-sm hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            task.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-indigo-400'
          }`}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed && (
            <span className="text-white text-xs">✓</span>
          )}
        </button>
        <div>
          <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setIsEditing(true)}
          className="text-blue-500 hover:text-blue-700 text-sm font-medium"
          aria-label="Edit task"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:text-red-700 text-sm font-medium"
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </div>
  );
}