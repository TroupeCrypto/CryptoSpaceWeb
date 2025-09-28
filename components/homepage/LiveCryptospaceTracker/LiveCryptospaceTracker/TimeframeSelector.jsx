import { Clock } from "lucide-react";
import { timeframes } from "./timeframeConfig";

export function TimeframeSelector({ selectedTimeframe, onTimeframeChange }) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-cyan-400" />
        <span className="text-cyan-400 text-sm font-semibold">
          Select Timeframe
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Object.entries(timeframes).map(([key, config]) => (
          <button
            key={key}
            onClick={() => onTimeframeChange(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedTimeframe === key
                ? key === "live"
                  ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg animate-pulse"
                  : "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                : "bg-black/30 text-gray-300 hover:bg-black/50 hover:text-white"
            }`}
          >
            {config.label}
            {key === "live" && (
              <span className="ml-1 w-1 h-1 bg-red-400 rounded-full inline-block animate-pulse"></span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
