// __tests__/tasks.test.tsx
// Basic integration tests for the task management functionality

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SWRConfig } from 'swr';
import TaskCard from '../components/TaskCard';

// Mock the API module
jest.mock('../lib/api', () => ({
  api: {
    getTasks: jest.fn(),
    createTask: jest.fn(),
    updateTask: jest.fn(),
    deleteTask: jest.fn(),
    toggleTaskComplete: jest.fn(),
  },
}));

describe('TaskCard Component', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
    userId: 'user1',
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders task title and description', () => {
    render(
      <SWRConfig value={{ provider: () => new Map() }}>
        <TaskCard
          task={mockTask}
          onToggleComplete={mockOnToggleComplete}
          onDelete={mockOnDelete}
        />
      </SWRConfig>
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('shows completed state correctly', () => {
    const completedTask = { ...mockTask, completed: true };

    render(
      <SWRConfig value={{ provider: () => new Map() }}>
        <TaskCard
          task={completedTask}
          onToggleComplete={mockOnToggleComplete}
          onDelete={mockOnDelete}
        />
      </SWRConfig>
    );

    const taskElement = screen.getByText('Test Task');
    expect(taskElement).toHaveClass('line-through');
  });

  it('calls onToggleComplete when checkbox is clicked', async () => {
    render(
      <SWRConfig value={{ provider: () => new Map() }}>
        <TaskCard
          task={mockTask}
          onToggleComplete={mockOnToggleComplete}
          onDelete={mockOnDelete}
        />
      </SWRConfig>
    );

    const checkbox = screen.getByLabelText('Mark as complete');
    fireEvent.click(checkbox);

    await waitFor(() => {
      expect(mockOnToggleComplete).toHaveBeenCalledWith('1');
    });
  });

  it('calls onDelete when delete button is clicked', async () => {
    render(
      <SWRConfig value={{ provider: () => new Map() }}>
        <TaskCard
          task={mockTask}
          onToggleComplete={mockOnToggleComplete}
          onDelete={mockOnDelete}
        />
      </SWRConfig>
    );

    const deleteButton = screen.getByLabelText('Delete task');
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(mockOnDelete).toHaveBeenCalledWith('1');
    });
  });
});