// components/LoadingSkeleton.tsx
interface LoadingSkeletonProps {
  type?: 'task' | 'card' | 'avatar' | 'text' | 'button';
  className?: string;
}

export default function LoadingSkeleton({ type = 'card', className = '' }: LoadingSkeletonProps) {
  const getBaseClasses = () => {
    switch (type) {
      case 'task':
        return 'h-16 w-full';
      case 'avatar':
        return 'h-10 w-10 rounded-full';
      case 'text':
        return 'h-4 w-full';
      case 'button':
        return 'h-10 w-24 rounded';
      case 'card':
      default:
        return 'h-24 w-full';
    }
  };

  return (
    <div
      className={`bg-gray-200 rounded animate-pulse ${getBaseClasses()} ${className}`}
      role="status"
      aria-label="Loading content"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}