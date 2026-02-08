// components/ToggleCompleteButton.tsx
interface ToggleCompleteButtonProps {
  completed: boolean;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export default function ToggleCompleteButton({
  completed,
  onClick,
  disabled = false,
  className = ''
}: ToggleCompleteButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-200 ${
        completed
          ? 'bg-green-500 border-green-500'
          : 'border-gray-300 hover:border-indigo-400'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
    >
      {completed && (
        <span className="text-white text-xs flex items-center justify-center h-full">✓</span>
      )}
    </button>
  );
}