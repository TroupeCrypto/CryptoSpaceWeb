export function TransactionFilter({ currentFilter, onFilterChange }) {
  const filters = ["all", "buy", "sell", "transfer"];

  return (
    <div className="flex gap-3 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-xl font-semibold transition-all capitalize ${
            currentFilter === filter
              ? "bg-cyan-500 text-white"
              : "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
