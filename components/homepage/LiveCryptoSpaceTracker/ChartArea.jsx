import { Target, ChevronDown, ChevronUp } from "lucide-react";
import { SelectedPointInfo } from "./SelectedPointInfo";
import { ChartSVG } from "./ChartSVG";
import { getPriceLabels } from "./chartUtils";
import { timeframes } from "./timeframeConfig";
import { useState } from "react";

export function ChartArea({
  selectedTimeframe,
  chartPriceRange,
  chartPoints,
  selectedPoint,
  setSelectedPoint,
  handleChartClick,
  onTimeframeChange,
}) {
  const [isMinimized, setIsMinimized] = useState(true);
  const priceLabels = getPriceLabels(chartPriceRange);
  const currentTimeframe = timeframes[selectedTimeframe];

  return (
    <div className="bg-black/50 rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-white font-semibold">
              {selectedTimeframe === "live"
                ? "Live Price Chart (Real-time by the second)"
                : `Live Price Chart (${currentTimeframe.label} intervals)`}
            </h3>
          </div>

          {/* Timeframe Selector - only show when expanded */}
          {!isMinimized && (
            <div className="flex flex-wrap gap-2">
              {Object.entries(timeframes).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => onTimeframeChange(key)}
                  className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-all ${
                    selectedTimeframe === key
                      ? "bg-cyan-500 text-white"
                      : "bg-gray-700/50 text-gray-300 hover:bg-gray-600/50"
                  }`}
                >
                  {config.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Real-time indicator and controls - only show when expanded */}
        {!isMinimized && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-green-400 bg-black/60 px-3 py-1 rounded-lg">
              <div className="w-2 h-2 rounded-full animate-pulse bg-green-400"></div>
              Real-time
            </div>

            {selectedPoint && (
              <button
                onClick={() => setSelectedPoint(null)}
                className="flex items-center gap-2 text-orange-400 hover:text-orange-300 text-sm bg-black/30 px-3 py-1 rounded-lg transition-colors"
              >
                <Target className="w-4 h-4" />
                Clear Selection
              </button>
            )}
          </div>
        )}
      </div>

      {/* Selected point info - only show when expanded */}
      {!isMinimized && (
        <SelectedPointInfo
          point={selectedPoint}
          selectedTimeframe={selectedTimeframe}
        />
      )}

      <div className="h-64 relative overflow-hidden">
        {/* Y-axis Price Labels */}
        <div className="absolute left-0 top-0 bottom-0 w-20 flex flex-col justify-between py-2 text-xs text-gray-400">
          {priceLabels.map((label, index) => (
            <div key={index} className="text-right pr-2 font-mono">
              ${label.formatted}
            </div>
          ))}
        </div>

        {/* Chart SVG with click handler */}
        <div className="ml-20 h-full relative">
          <ChartSVG
            points={chartPoints}
            selectedPoint={selectedPoint}
            onChartClick={handleChartClick}
            priceLabels={priceLabels}
          />

          {/* Time labels - only show when expanded */}
          {!isMinimized && (
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
              {currentTimeframe.timeLabels.map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="text-center mt-4 text-xs text-gray-400">
        💡 Click anywhere on the chart to view price and time data at that point
      </div>

      {/* Expand/Collapse button */}
      <div className="text-center mt-3">
        <button
          onClick={() => setIsMinimized(!isMinimized)}
          className="flex items-center gap-2 mx-auto px-4 py-2 bg-purple-600/50 hover:bg-purple-600/70 text-white rounded-lg transition-colors text-sm"
        >
          {isMinimized ? (
            <>
              <ChevronDown className="w-4 h-4" />
              Expand Chart Controls
            </>
          ) : (
            <>
              <ChevronUp className="w-4 h-4" />
              Minimize Chart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
