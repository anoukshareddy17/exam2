interface FilterTabsProps {
  currentFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const FilterTabs = ({ currentFilter, onFilterChange, taskCounts }: FilterTabsProps) => {
  const filters = [
    { key: 'all' as const, label: 'All', count: taskCounts.all },
    { key: 'active' as const, label: 'Active', count: taskCounts.active },
    { key: 'completed' as const, label: 'Completed', count: taskCounts.completed },
  ];

  return (
    <div className="flex justify-center mb-6 fade-in">
      <div className="flex bg-muted rounded-full p-1">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`filter-tab ${
              currentFilter === filter.key ? 'filter-tab-active' : 'filter-tab-inactive'
            }`}
          >
            {filter.label}
            {filter.count > 0 && (
              <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                currentFilter === filter.key 
                  ? 'bg-white/20 text-primary-foreground' 
                  : 'bg-muted-foreground/10 text-muted-foreground'
              }`}>
                {filter.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};