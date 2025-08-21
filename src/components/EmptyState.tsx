import { CheckCircle, Clock, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  filter: 'all' | 'active' | 'completed';
  totalTasks: number;
}

export const EmptyState = ({ filter, totalTasks }: EmptyStateProps) => {
  const getEmptyStateContent = () => {
    if (totalTasks === 0) {
      return {
        icon: <Sparkles className="w-12 h-12 text-primary" />,
        title: "Welcome to your Todo List!",
        description: "Add your first task above to get started organizing your day."
      };
    }

    switch (filter) {
      case 'active':
        return {
          icon: <CheckCircle className="w-12 h-12 text-success" />,
          title: "All caught up!",
          description: "You've completed all your tasks. Great job!"
        };
      case 'completed':
        return {
          icon: <Clock className="w-12 h-12 text-muted-foreground" />,
          title: "No completed tasks yet",
          description: "Complete some tasks to see them here."
        };
      default:
        return {
          icon: <Sparkles className="w-12 h-12 text-primary" />,
          title: "No tasks found",
          description: "Try changing your filter or add a new task."
        };
    }
  };

  const { icon, title, description } = getEmptyStateContent();

  return (
    <div className="text-center py-12 fade-in">
      <div className="flex justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-foreground">
        {title}
      </h3>
      <p className="text-muted-foreground max-w-md mx-auto">
        {description}
      </p>
    </div>
  );
};